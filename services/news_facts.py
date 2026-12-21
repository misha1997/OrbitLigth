"""Deterministic date and number checks for bilingual news drafts."""

from dataclasses import dataclass
from decimal import Decimal
import re


_MONTH_NAMES = (
    "january jan січень січня січні", "february feb лютий лютого лютому",
    "march mar березень березня березні", "april apr квітень квітня квітні",
    "may травень травня травні", "june jun червень червня червні",
    "july jul липень липня липні", "august aug серпень серпня серпні",
    "september sept sep вересень вересня вересні", "october oct жовтень жовтня жовтні",
    "november nov листопад листопада листопаді", "december dec грудень грудня грудні",
)
_MONTHS = {name: i for i, names in enumerate(_MONTH_NAMES, 1) for name in names.split()}
_MONTH = "|".join(sorted(_MONTHS, key=len, reverse=True))
_DAY = r"(?:0?[1-9]|[12][0-9]|3[01])"
_YEAR = r"[12][0-9]{3}"
_DATE = re.compile(
    rf"(?<!\w)(?:(?P<iso_year>{_YEAR})-(?P<iso_month>0?[1-9]|1[0-2])-(?P<iso_day>{_DAY})"
    rf"|(?P<dot_day>{_DAY})\.(?P<dot_month>0?[1-9]|1[0-2])\.(?P<dot_year>{_YEAR})"
    rf"|(?P<day_first>{_DAY})(?:st|nd|rd|th)?[ \t]+(?P<month_second>{_MONTH})"
    rf"(?:\.?(?:,?[ \t]+)(?P<year_last>{_YEAR}))?"
    rf"|(?P<month_first>{_MONTH})\.?[ \t]+(?:(?P<day_second>{_DAY})(?:st|nd|rd|th)?"
    rf"(?:,?[ \t]+(?P<year_second>{_YEAR}))?|(?P<year_only>{_YEAR})))(?!\w)",
    re.IGNORECASE,
)
_NUMBER = re.compile(
    r"(?:(?<![\w])[+\-−])?"
    r"(?:[0-9]{1,3}(?:[ ,\u00a0\u202f][0-9]{3})+(?![0-9])(?:[.,][0-9]+)?|[0-9]+(?:[.,][0-9]+)?)"
    r"(?:[eE][+\-]?[0-9]{1,3}(?![0-9]))?"
)
_NON_FACT_TEXT = re.compile(r"\[(?:IMG|VIDEO):\d+\]|https?://\S+", re.IGNORECASE)
_CYRILLIC = re.compile(r"[а-яіїєґ]", re.IGNORECASE)
_WORD_NUMBER_GROUPS = (
    (0, "zero нуль"),
    (1, "one один одна одне одного одній одним"),
    (2, "two два дві двох двом двома"),
    (3, "three три трьох трьом трьома"),
    (4, "four чотири чотирьох чотирьом чотирма"),
    (5, "five п'ять п’ять п'яти п’яти п'ятьма п’ятьма"),
    (6, "six шість шести шістьох"),
    (7, "seven сім семи сімох"),
    (8, "eight вісім восьми вісьмох"),
    (9, "nine дев'ять дев’ять дев'яти дев’яти"),
    (10, "ten десять десяти десятьох"),
    (11, "eleven одинадцять одинадцяти"),
    (12, "twelve дванадцять дванадцяти"),
)
_WORD_NUMBERS = {word: Decimal(value) for value, words in _WORD_NUMBER_GROUPS for word in words.split()}
_WORD_NUMBER_RE = re.compile(
    r"(?<!\w)(" + "|".join(sorted((re.escape(w) for w in _WORD_NUMBERS), key=len, reverse=True)) + r")(?!\w)",
    re.IGNORECASE,
)


@dataclass(frozen=True)
class NewsDate:
    year: int | None
    month: int
    day: int | None

    def covers(self, other: "NewsDate") -> bool:
        return (self.month == other.month and (other.year is None or self.year == other.year)
                and (other.day is None or self.day == other.day))

    def label(self) -> str:
        day = f"-{self.day:02}" if self.day is not None else ""
        return f"{self.year or 'YYYY'}-{self.month:02}{day}"


@dataclass(frozen=True)
class FactValues:
    numbers: frozenset[Decimal]
    dates: frozenset[NewsDate]
    word_numbers: frozenset[Decimal] = frozenset()

    def _covers_date(self, day: NewsDate) -> bool:
        if any(date.covers(day) for date in self.dates):
            return True
        if day.year is not None and Decimal(day.year) in self.numbers:
            return NewsDate(None, day.month, day.day) in self.dates
        return False

    def missing_from(self, other: "FactValues") -> list[str]:
        accepted_numbers = other.numbers | other.word_numbers
        missing_numbers = [str(value) for value in sorted(self.numbers - accepted_numbers)]
        missing_dates = sorted(day.label() for day in self.dates if not other._covers_date(day))
        return missing_numbers + missing_dates


def _calendar_date(match):
    year = next((match[name] for name in ('iso_year', 'dot_year', 'year_last', 'year_second', 'year_only') if match[name]), None)
    day = next((match[name] for name in ('iso_day', 'dot_day', 'day_first', 'day_second') if match[name]), None)
    month_number = match['iso_month'] or match['dot_month']
    month = int(month_number) if month_number else _MONTHS[(match['month_first'] or match['month_second']).casefold()]
    return NewsDate(int(year) if year else None, month, int(day) if day else None)


def _decimal(value, decimal_comma):
    value = re.sub(r"[ \u00a0\u202f]", "", value).replace("−", "-")
    if "," in value:
        if "." in value:
            value = value.replace(".", "").replace(",", ".") if value.rindex(",") > value.rindex(".") else value.replace(",", "")
        elif decimal_comma and value.count(",") == 1:
            value = value.replace(",", ".")
        elif re.fullmatch(r"[+\-]?[1-9][0-9]{0,2}(?:,[0-9]{3})+(?:[eE][+\-]?[0-9]+)?", value):
            value = value.replace(",", "")
        else:
            whole, fraction = value.rsplit(",", 1)
            value = whole.replace(",", "") + "." + fraction
    return Decimal(value)


def fact_values(text: str) -> FactValues:
    text = _NON_FACT_TEXT.sub(" ", text)
    dates = frozenset(_calendar_date(match) for match in _DATE.finditer(text))
    # Keep date numerals in the same inventory as standalone quantities. A
    # year mentioned in a fact can also appear as part of a full date.
    text = _DATE.sub(" ", text)
    numbers = {_decimal(match[0], bool(_CYRILLIC.search(line)))
               for line in text.splitlines() for match in _NUMBER.finditer(line)}
    numbers.update(Decimal(value) for date in dates for value in (date.day, date.year) if value is not None)
    word_numbers = frozenset(_WORD_NUMBERS[match[1].casefold()] for match in _WORD_NUMBER_RE.finditer(text))
    return FactValues(frozenset(numbers), dates, word_numbers)
