"""Validate the local planning backlog only; never contacts GitHub."""
import json
import re
from pathlib import Path
file = Path(__file__).resolve().parents[1] / "docs" / "backlog.json"
issues = json.loads(file.read_text(encoding="utf-8"))
assert isinstance(issues, list) and issues
ids = [i["id"] for i in issues]
assert len(ids) == len(set(ids)), "duplicate roadmap ID"
for i in issues:
    assert re.fullmatch(r"M\d{2}-\d{2}[a-z]?", i["id"]), i
    assert i["milestone"] == i["id"][:3]
    assert i["title"].startswith(f'[{i["id"]}]')
    assert i["priority"] in ("P0","P1")
    assert len(i["acceptance"]) >= 2 and all(isinstance(a,str) and a.strip() for a in i["acceptance"]), i["id"]
    assert i["state"] in ("open","approved-planning")
print(f"Validated {len(issues)} unique backlog items. No live GitHub changes.")
