import argparse
import json
from pathlib import Path

from build_browse import PUBLIC, arms, combination_types, labels, read_sheet


INDEXES = {
    "country": "Country",
    "disease": "Disease_subcategory",
    "conventional_therapy": "Combination Therapy Type",
    "duration": "Duration",
    "frequency": "Frequency",
    "intensity": "Intensity",
    "intervention_type": "Intervention_Type",
    "provider": "Provider/Platform",
    "setting": "Intervention_Setting",
    "strategy": "Music_ selection strategy",
    "tech_type": "Technique Type",
    "theme": "Intervention _Theme",
    "timing": "Intervention _Node",
    "total_duration": "Study Period",
}


def build(directory):
    records = read_sheet(directory / "MTDP1.0.xlsx")
    indexes = {key: {} for key in INDEXES}
    for pmid, row in records.items():
        row["PMID"] = pmid
        flag = str(row["Is Combination Therapy"])
        if flag in {"0", "1"}:
            row["Is Combination Therapy"] = int(flag)
        for key, field in INDEXES.items():
            if key == "conventional_therapy":
                names = combination_types(row)
            else:
                names = {label for part in arms(row[field]).values() for label in labels(part)}
            for name in sorted(names):
                indexes[key].setdefault(name, []).append(pmid)
    for key, data in {**indexes, "merged_data": list(records.values())}.items():
        text = json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
        (PUBLIC / "dt" / (key + ".json")).write_bytes(text.encode("utf-8"))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("directory", type=Path)
    build(parser.parse_args().directory)
