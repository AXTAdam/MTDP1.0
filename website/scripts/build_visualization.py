import argparse
import json
from collections import Counter
from itertools import product
from pathlib import Path

from build_browse import PUBLIC, read_sheet


def labels(value):
    if value is None:
        return set()
    return {
        label for part in str(value).split(";")
        if (label := part.strip()) and label.upper() not in {"N/R", "N/A", "NA", "NAN"}
    }


def distribution(records, field):
    counts = Counter()
    publications = 0
    for record in records:
        categories = record[field]
        if categories:
            publications += 1
            counts.update(categories)
    return {
        "publications": publications,
        "assignments": sum(counts.values()),
        "categories": [
            {"name": name, "value": count}
            for name, count in sorted(counts.items(), key=lambda item: (-item[1], item[0]))
        ],
    }


def cooccurrences(records, source, target):
    links = Counter()
    nodes = {source: Counter(), target: Counter()}
    publications = 0
    for record in records:
        left, right = record[source], record[target]
        if left and right:
            publications += 1
            nodes[source].update(left)
            nodes[target].update(right)
            links.update(product(left, right))
    return {
        "publications": publications,
        "nodes": [
            {"group": group, "label": name, "publications": count}
            for group, counts in nodes.items() for name, count in sorted(counts.items())
        ],
        "links": [
            {"source": f"{source}/{a}", "target": f"{target}/{b}", "value": count}
            for (a, b), count in sorted(links.items())
        ],
    }


def build(directory):
    articles = read_sheet(directory / "MTDP1.0.xlsx")
    records = [
        {
            "disease": labels(row["Disease_primary category"]),
            "intervention": labels(row["Intervention_Type"]),
            "combination": labels(row["Combination Therapy Type"])
            if str(row["Is Combination Therapy"]).strip() == "1" else set(),
        }
        for row in articles.values()
    ]
    data = {
        "distributions": {key: distribution(records, key) for key in ("disease", "intervention", "combination")},
        "flows": {
            "diseaseIntervention": cooccurrences(records, "disease", "intervention"),
            "diseaseCombination": cooccurrences(records, "disease", "combination"),
            "interventionCombination": cooccurrences(records, "intervention", "combination"),
        },
    }
    output = json.dumps(data, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
    (PUBLIC / "visualization.json").write_bytes(output.encode("utf-8"))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("directory", type=Path)
    build(parser.parse_args().directory)
