"""Read-only access to UKSSDC light curves and named PDS4 collections."""
from __future__ import annotations

import json
import math
import re
import time
from functools import lru_cache
from pathlib import Path
from urllib.parse import quote, urljoin, urlsplit

import requests

PDS = "https://pds.nasa.gov/api/search/1/products"
XRT = "https://www.swift.ac.uk/xrt_curves/"
START_TIME = "pds:Time_Coordinates.pds:start_date_time"
HARVEST_TIME = "ops:Harvest_Info.ops:harvest_date_time"
PAGE_SIZE = 12
COLLECTIONS = {
    "hayabusa2": {
        "onc": "urn:jaxa:darts:hyb2_onc:data_calibrated",
        "onc-raw": "urn:jaxa:darts:hyb2_onc:data_raw",
        "nirs3": "urn:jaxa:darts:hyb2_nirs3:data_calibrated",
    },
    "bepicolombo": {
        "mcam": "urn:esa:psa:bc_mtm_mcam:data_raw",
        "mcam-preview": "urn:esa:psa:bc_mtm_mcam:browse",
    },
    "magellan": {
        "radar": "urn:nasa:pds:magellan_midr:data",
        "radar-preview": "urn:nasa:pds:magellan_midr:browse",
        "topography": "urn:nasa:pds:magellan_gravity:topo",
        "gravity": "urn:nasa:pds:magellan_gravity:gravity",
    },
    "messenger": {
        "mdis": "urn:nasa:pds:messenger_mdis_4001:bdr_rdr",
        "mla": "urn:nasa:pds:mess_mla_raw:data_edr",
    },
}
FEATURED_BURSTS = {"090423": "00350184", "050509B": "00118749", "221009A": "01126853"}
CURVE_SNAPSHOTS = Path(__file__).resolve().parents[1] / "my-app" / "public" / "swift" / "data"
MISSION_START = {
    "hayabusa2": "2014-12-03", "bepicolombo": "2018-10-20",
    "magellan": "1989-05-04", "messenger": "2004-08-03",
}


def _read(url: str, params: dict | None = None, accept: str = "text/plain") -> str:
    with requests.get(url, params=params, headers={"Accept": accept}, timeout=(4, 9), stream=True) as response:
        response.raise_for_status()
        body = bytearray()
        for chunk in response.iter_content(65536):
            body.extend(chunk)
            if len(body) > 4_000_000:
                raise ValueError("Archive response exceeded the expected size")
    return body.decode("utf-8-sig")


@lru_cache(maxsize=2)
def _burst_index(_day: int) -> dict[str, str]:
    return dict(re.findall(r"^GRB (\d{6}[A-Z]?)\s+(\d{8})\s*$", _read(XRT + "grb.list"), re.M))


def parse_light_curve(body: str) -> list[dict]:
    """Read the UKSSDC basic QDP series, including asymmetric 1σ errors."""
    points = []
    mode = "XRT"
    for line in body.splitlines():
        # QDP comments introduce WT/PC data or upper limits before each block.
        row = line.strip()
        if row.startswith("!"):
            marker = row.upper()
            if "UPPER" in marker and "LIMIT" in marker:
                mode = "upper limit"
            elif re.search(r"\b(?:WT|PC)\b", marker):
                mode = re.search(r"\b(?:WT|PC)\b", marker)[0]
            continue
        fields = row.split()
        if len(fields) != 6:
            continue
        try:
            seconds, _, _, rate, upper, lower = map(float, fields)
        except ValueError:
            continue
        if mode != "upper limit" and all(map(math.isfinite, (seconds, rate, upper, lower))) and seconds > 0 and rate > 0:
            points.append({"seconds": seconds, "rate": rate, "upper": abs(upper), "lower": abs(lower), "mode": mode})
    return sorted(points, key=lambda point: point["seconds"])


@lru_cache(maxsize=64)
def _swift_curve(event: str, _day: int) -> dict:
    target = FEATURED_BURSTS.get(event) or _burst_index(_day).get(event)
    if target is None:
        return {"items": []}
    source = f"{XRT}{target}/"
    snapshot = CURVE_SNAPSHOTS / f"{event}.qdp" if event in FEATURED_BURSTS else None
    try:
        if snapshot and snapshot.is_file():
            points = parse_light_curve(snapshot.read_text(encoding="utf-8"))
        else:
            points = parse_light_curve(_read(source + "curve.qdp"))
    except requests.HTTPError as error:
        if error.response is None or error.response.status_code != 404:
            raise
        points = []
    return {
        "event": f"GRB {event}", "target_id": target, "points": points,
        "source": source, "download": source + f"lcfiles_{target}.zip",
        "qdp": source + "curve.qdp",
        "spectrum": f"https://www.swift.ac.uk/xrt_spectra/{target}/",
        "observation": f"https://swift.gsfc.nasa.gov/archive/grb_table/fullview/{event}/",
    }


def swift_curve(event: str) -> dict:
    return _swift_curve(event, int(time.time() // 86400))


def _property(product: dict, key: str) -> str:
    values = product.get("properties", {}).get(key, [])
    return str(values[0]) if isinstance(values, list) and values else ""


def _archive_url(value: str) -> str:
    if not value:
        return ""
    url = urljoin("https://pds.nasa.gov/", value)
    parts = urlsplit(url)
    if parts.scheme == "http":
        url = "https" + url[4:]
        parts = urlsplit(url)
    return url if parts.scheme == "https" and parts.hostname and not parts.username and not parts.password else ""


def _product_summary(product: dict, mission: str) -> dict:
    identifier = product["id"]
    file_refs = product.get("properties", {}).get("ops:Data_File_Info.ops:file_ref", [])
    file_urls = [url for ref in file_refs[:8] if (url := _archive_url(ref))]
    start = product.get("start_date_time") or ""
    return {
        "id": identifier,
        "title": product.get("title") or identifier,
        "start": start if MISSION_START[mission] <= start < "2100" else None,
        "level": _property(product, "pds:Primary_Result_Summary.pds:processing_level"),
        "targets": [target.get("title") or target.get("id") for target in product.get("targets", [])],
        "record": f"{PDS}/{quote(identifier, safe=':._-')}",
        "label": _archive_url(product.get("metadata", {}).get("label_url", "")),
        "files": file_urls,
        "preview": next((url for url in file_urls if urlsplit(url).path.lower().endswith((".jpg", ".jpeg", ".png", ".webp"))), ""),
    }


@lru_cache(maxsize=128)
def _pds_products(mission: str, collection: str, product: str, date: str, after: str, _hour: int) -> dict:
    params: dict[str, str | int] = {"limit": PAGE_SIZE, "sort": HARVEST_TIME}
    filters = []
    if product:
        identifier = product if product.startswith(collection + ":") else f"{collection}:{product}"
        field = "lidvid" if "::" in identifier else "lid"
        filters.append(f'{field} eq "{identifier}"')
    if date:
        filters.extend((f'{START_TIME} ge "{date}T00:00:00Z"', f'{START_TIME} le "{date}T23:59:59.999Z"'))
    if filters:
        params["q"] = f"({' and '.join(filters)})"
    if after:
        params["search-after"] = after
    url = f"{PDS}/{quote(collection, safe=':._-')}/members"
    try:
        payload = json.loads(_read(url, params, "application/json"))
    except requests.HTTPError as error:
        if error.response is not None and error.response.status_code == 404:
            return {"items": [], "next": "", "collection": collection}
        raise
    rows = payload.get("data")
    if not isinstance(rows, list):
        raise ValueError("Unexpected PDS archive response")
    cursor = _property(rows[-1], HARVEST_TIME) if len(rows) == PAGE_SIZE else ""
    return {
        "collection": collection, "items": [_product_summary(row, mission) for row in rows],
        "total": payload.get("summary", {}).get("hits"),
        "next": cursor if cursor != after else "",
    }


def pds_products(mission: str, dataset: str, product: str, date: str, after: str) -> dict:
    return _pds_products(mission, COLLECTIONS[mission][dataset], product, date, after, int(time.time() // 3600))
