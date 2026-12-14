"""Capture reference trajectories for the mission viewer from public ephemerides.

Run from the repository root with `python -m scripts.snapshot-mission-orbits`.
Each archive retains UTC sample times and unrotated ecliptic J2000 vectors.
"""
from __future__ import annotations

import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

import requests

from services.mission_ephemeris import MISSIONS, _vectors


REFERENCE = datetime(2026, 12, 6, tzinfo=timezone.utc)
OUTPUT = Path("my-app/public/data/mission-orbits")
RANGES = {
    "voyager1": ("1977-09-06", "24 d"),
    "voyager2": ("1977-08-21", "24 d"),
    "newhorizons": ("2006-01-20", "12 d"),
    "parker": ("2018-08-13", "2 d"),
    "hayabusa2": ("2014-12-05", "5 d"),
    "europaclipper": ("2024-10-15", "1 d"),
    "bepicolombo": ("2026-11-21", "1 h"),
    "soho": (200, "8 h"),
    "lro": (1, "4 m"),
}
SUN = {"soho", "jwst", "roman", "euclid"}
OMM = {"hubble": 20580, "fermi": 33053, "sdo": 36395}
ENCOUNTERS = {
    "voyager1-jupiter": ("voyager1", "1979-03-05", "599", "jupiter"),
    "voyager1-saturn": ("voyager1", "1980-11-12", "699", "saturn"),
    "voyager2-jupiter": ("voyager2", "1979-07-09", "599", "jupiter"),
    "voyager2-saturn": ("voyager2", "1981-08-25", "699", "saturn"),
    "voyager2-uranus": ("voyager2", "1986-01-24", "799", "uranus"),
    "voyager2-neptune": ("voyager2", "1989-08-25", "899", "neptune"),
    "newhorizons-jupiter": ("newhorizons", "2007-02-28", "599", "jupiter"),
    "newhorizons-pluto": ("newhorizons", "2015-07-14", "999", "pluto"),
    "parker-venus": ("parker", "2024-11-06", "299", "venus"),
    "parker-corona": ("parker", "2024-12-24", "10", "sun"),
    "europaclipper-mars": ("europaclipper", "2025-03-01", "499", "mars"),
    "europaclipper-earth": ("europaclipper", "2026-12-03", "399", "earth"),
}


def start_time(value: str | int) -> datetime:
    if isinstance(value, int):
        return REFERENCE - timedelta(days=value)
    return datetime.fromisoformat(value).replace(tzinfo=timezone.utc)


def write(name: str, value: dict) -> None:
    (OUTPUT / f"{name}.json").write_text(json.dumps(value, separators=(",", ":")) + "\n", encoding="utf-8")


def sample_rows(states):
    return [
        [state["time"], *[round(v, 2) for v in state["position"]], *[round(v, 5) for v in state["velocity"]]]
        for state in states
    ]


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    if sys.argv[1:] == ["--spitzer"]:
        stop = start_time("2020-01-30")
        start = stop - timedelta(days=6000)
        states = _vectors("-79", "10", start, stop, "10 d")
        earth = _vectors("399", "10", start, stop, "10 d")
        if [point["time"] for point in states] != [point["time"] for point in earth]:
            raise ValueError("Earth reference does not align with Spitzer samples")
        write("spitzer", {"center": "sun", "rows": sample_rows(states),
                          "earth": [[round(value, 2) for value in point["position"]] for point in earth]})
        print("spitzer", len(states), flush=True)
        return
    if sys.argv[1:] == ["--encounters"]:
        for name, (mission, date, center_id, center_name) in ENCOUNTERS.items():
            start = start_time(date)
            states = _vectors(MISSIONS[mission]["target"], center_id, start - timedelta(hours=12),
                              start + timedelta(hours=36), "15 m")
            closest = min(states, key=lambda point: sum(axis ** 2 for axis in point["position"]))["time"]
            write(name, {"center": center_name, "closest": closest, "rows": sample_rows(states)})
            print(name, len(states), flush=True)
        config = MISSIONS["bepicolombo"]
        states = _vectors(config["target"], config["center"], start_time("2026-11-21"), REFERENCE, "1 h")
        write("bepicolombo", {"center": "mercury", "rows": sample_rows(states)})
        return
    for name, config in MISSIONS.items():
        interval, step = RANGES.get(name, (config.get("start") or config.get("days"), config["step"]))
        start = start_time(interval)
        try:
            states = _vectors(config["target"], config["center"], start, REFERENCE, step)
            if len(states) < 2:
                raise ValueError("No trajectory interval")
            value = {"center": config["center_name"], "rows": sample_rows(states)}
            if name in SUN:
                sun = _vectors("10", config["center"], start, REFERENCE, step)
                if [item["time"] for item in sun] != [item["time"] for item in states]:
                    raise ValueError("Solar reference does not align with spacecraft times")
                value["sun"] = [[round(v, 2) for v in item["position"]] for item in sun]
            write(name, value)
            print(name, len(states), flush=True)
        except (ValueError, requests.RequestException) as exc:
            print(name, exc, flush=True)
    for name, norad in OMM.items():
        response = requests.get("https://celestrak.org/NORAD/elements/gp.php",
                                params={"CATNR": norad, "FORMAT": "JSON"}, timeout=(5, 15))
        response.raise_for_status()
        omm = response.json()[0]
        if int(omm["NORAD_CAT_ID"]) != norad:
            raise ValueError(f"Unexpected CelesTrak object for {name}")
        write(name, {"omm": omm})
        print(name, omm["EPOCH"], flush=True)


if __name__ == "__main__":
    main()
