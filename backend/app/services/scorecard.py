"""
College Scorecard API client.

Docs: https://collegescorecard.ed.gov/data/documentation/
Base: https://api.data.gov/ed/collegescorecard/v1/schools
"""
import os
from typing import Any, Optional

import httpx

BASE_URL = "https://api.data.gov/ed/collegescorecard/v1/schools"

FIELDS = ",".join([
    "id",
    "school.name",
    "school.city",
    "school.state",
    "school.ownership",
    "latest.admissions.admission_rate.overall",
    "latest.cost.attendance.academic_year",
    "latest.student.size",
])

# Maps the API's numeric ownership code to a human-readable type
OWNERSHIP_MAP = {
    1: "public",
    2: "private nonprofit",
    3: "private for-profit",
}


def _get_api_key() -> str:
    key = os.getenv("SCORECARD_API_KEY", "")
    if not key or key == "your_api_key_here":
        raise RuntimeError(
            "SCORECARD_API_KEY is not set. "
            "Get a free key at https://api.data.gov/signup and add it to .env"
        )
    return key


def _map_result(result: dict[str, Any]) -> dict[str, Any]:
    """Map a raw Scorecard API result to a dict matching the College model."""
    city = result.get("school.city") or ""
    state = result.get("school.state") or ""
    location = f"{city}, {state}".strip(", ") or None

    ownership = result.get("school.ownership")

    return {
        "scorecard_id": str(result["id"]),
        "name": result.get("school.name"),
        "location": location,
        "type": OWNERSHIP_MAP.get(ownership),
        "enrollment": result.get("latest.student.size"),
        "acceptance_rate": result.get("latest.admissions.admission_rate.overall"),
        "avg_cost": result.get("latest.cost.attendance.academic_year"),
    }


def search_colleges(name: str, per_page: int = 10) -> list[dict[str, Any]]:
    """
    Search for colleges by name via the College Scorecard API.

    Returns a list of dicts compatible with CollegeCreate.
    """
    params = {
        "api_key": _get_api_key(),
        "school.name": name,
        "fields": FIELDS,
        "per_page": per_page,
        "_sort": "school.name",
    }
    response = httpx.get(BASE_URL, params=params, timeout=10)
    response.raise_for_status()
    results = response.json().get("results", [])
    return [_map_result(r) for r in results]


def fetch_college_by_id(unit_id: int) -> Optional[dict[str, Any]]:
    """
    Fetch a single college by its Scorecard unit ID.

    Returns a dict compatible with CollegeCreate, or None if not found.
    """
    params = {
        "api_key": _get_api_key(),
        "id": unit_id,
        "fields": FIELDS,
    }
    response = httpx.get(BASE_URL, params=params, timeout=10)
    response.raise_for_status()
    results = response.json().get("results", [])
    return _map_result(results[0]) if results else None
