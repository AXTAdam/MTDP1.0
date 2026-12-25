import argparse
import json
import re
from pathlib import Path
from urllib.parse import urlparse

from openpyxl import load_workbook


PUBLIC = Path(__file__).resolve().parents[1] / "public" / "data"
TABLES = {
    "Display_disease_0108.json": (1, {
        "primarycategory": "Disease_primary category",
        "disease": "Disease_subcategory",
        "stage": "Stage / Garde of Diseases",
    }),
    "Display_population.json": (2, {
        "country": "Country",
        "age": "Age",
        "gender": "Gender",
    }),
    "Display_Study_0111.json": (4, {
        "studydesign": "StudyDesign",
        "samplesize": "Sample_Size",
        "experimentalsize": "Experimental_Size",
        "controlsize": "Control_Size",
        "goals": "Goal/Effect on_sort",
        "goaldetail": "Goal/Effect_Detail",
        "effectivenessevidence": "Effectiveness_evidence",
    }),
    "Display_MBI_0114_tag.json": (5, {
        "interventiontype": "Intervention_Type",
        "interventionsetting": "Intervention_Setting",
        "device": "Intervention Device",
        "combinedwith": "Is Combination Therapy",
        "combinationtype": "Combination Therapy Type",
        "combinationdetail": "Combination Therapy Detail",
        "theoreticalsupport": "Theoretical Support",
    }),
    "Display_MTT_0113_tag.json": (6, {
        "techniquename": "Technique Name",
        "type": "Technique Type",
        "description": "Technique Description",
    }),
    "Display_SC_0113_tag.json": (7, {
        "duration": "Duration",
        "frequency": "Frequency",
        "totalinterventiontime": "Study Period",
        "timingofintervention": "Intervention _Node",
        "theme": "Intervention _Theme",
        "providerplatform": "Provider/Platform",
        "intensity": "Intensity",
    }),
}
TAG_FIELDS = {
    "primarycategory", "disease", "stage", "goals", "interventiontype",
    "interventionsetting", "combinationtype", "type", "theme",
}


def read_sheet(path):
    book = load_workbook(path, read_only=True, data_only=True)
    try:
        rows = iter(book.active.values)
        headers = next(rows)
        records = {}
        for values in rows:
            if all(value is None for value in values):
                continue
            record = dict(zip(headers, values))
            pmid = str(record["PMID"])
            if not pmid.isdigit() or pmid in records:
                raise ValueError(f"{path.name}: PMID {pmid!r}")
            records[pmid] = record
        return records
    finally:
        book.close()


def table_path(directory, number):
    path, = directory.glob(f"{number}-*.xlsx")
    return path


def arms(value):
    text = "" if value is None else str(value).strip()
    parts = re.split(r"(?<=\))\.\s+", text)
    if len(parts) == 1:
        return {"": text}
    result = {}
    for part in parts:
        match = re.fullmatch(r"(.+) \(([^()]+)\)", part)
        if not match or match[2] in result:
            raise ValueError(f"Invalid group labels: {text}")
        result[match[2]] = match[1]
    return result


def labels(value):
    return {
        name for part in str(value or "").split(";")
        if (name := part.strip()) and not re.fullmatch(r"(?:N/R|N/A|NA|NAN)(?: \(.+\))?", name, re.I)
    }


def combination_types(row):
    flags = arms(row["Is Combination Therapy"])
    groups = arms(row["Combination Therapy Type"])
    if groups.keys() != flags.keys():
        raise ValueError(f"Unmatched groups: {row['PMID']}")
    return {name for group, flag in flags.items() if flag == "1" for name in labels(groups[group])}


def display_value(key, value):
    if key in TAG_FIELDS:
        if value is None:
            return []
        if len(arms(value)) > 1:
            return [str(value)]
        return [part.strip() for part in str(value).split(";") if part.strip()]
    if key == "combinedwith" and str(value) in {"0", "1"}:
        return int(value)
    return value


def build(directory):
    master = read_sheet(directory / "MTDP1.0.xlsx")
    output = {}
    for name, (number, fields) in TABLES.items():
        records = read_sheet(table_path(directory, number))
        if number <= 5 and records.keys() != master.keys():
            raise ValueError(f"Table {number}: PMID coverage")
        rows = []
        for pmid, record in records.items():
            row = {"pmid": pmid}
            for key, column in fields.items():
                if record[column] != master[pmid][column]:
                    raise ValueError(f"Table {number}: {pmid}, {column}")
                row[key] = display_value(key, record[column])
            rows.append(row)
        output[name] = rows

    references = read_sheet(table_path(directory, 3))
    if references.keys() != master.keys():
        raise ValueError("Table 3: PMID coverage")
    name = "Display_reference.json"
    original = json.loads((PUBLIC / name).read_text(encoding="utf-8"))
    kept = []
    seen = set()
    for row in original:
        pmid = urlparse(row["pubmed"]).path.strip("/")
        if pmid not in master:
            continue
        if (pmid in seen or row["title"] != references[pmid]["Title"]
                or row["title"] != master[pmid]["Title"]):
            raise ValueError(f"Reference: {pmid}, {row['title']}")
        kept.append(row)
        seen.add(pmid)
    if seen != master.keys():
        raise ValueError(f"Missing references: {sorted(master.keys() - seen)}")
    output[name] = kept
    for name, rows in output.items():
        content = json.dumps(rows, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
        path = PUBLIC / name
        if not path.exists() or path.read_bytes() != content.encode("utf-8"):
            path.write_bytes(content.encode("utf-8"))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("directory", type=Path)
    build(parser.parse_args().directory)
