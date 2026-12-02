"""Emit the small, synthetic MAA lineage used by the L3 demonstration.

Only dataset names and schema metadata are sent to Marquez. No row or personal
data is read by this script. The payload uses the OpenLineage HTTP contract so
the demonstration does not depend on a particular Python client version.
"""

from __future__ import annotations

import os
import json
import sys
import urllib.request
import uuid
from datetime import datetime, timezone


def main() -> int:
    url = os.getenv("OPENLINEAGE_URL", "http://localhost:5002")
    namespace = os.getenv("OPENLINEAGE_NAMESPACE", "maa")
    endpoint = url.rstrip("/") + "/api/v1/lineage"
    job_name = "maa-l3-lineage-demo"
    run_id = os.getenv("OPENLINEAGE_RUN_ID", str(uuid.uuid4()))
    datasets = [
        ("bronze.sinistres_events", ["id_sinistre", "payload", "ingested_at"]),
        ("silver.stg_sinistres", ["id_sinistre", "montant", "motif_rejet"]),
        ("gold.fct_sinistres", ["id_sinistre", "id_contrat", "date_survenance"]),
        ("ml.ml_features_sinistres_score", ["montant", "type_sinistre", "label"]),
    ]
    def dataset(name, fields):
        return {
            "namespace": namespace,
            "name": name,
            "facets": {"schema": {"_producer": "maa-l3", "_schemaURL": "", "fields": [
                {"name": field, "type": "string"} for field in fields
            ]}},
        }

    payload = {
        "eventType": "COMPLETE",
        "eventTime": datetime.now(timezone.utc).isoformat(),
        "run": {"runId": run_id},
        "job": {"namespace": namespace, "name": job_name},
        "inputs": [dataset(name, fields) for name, fields in datasets[:-1]],
        "outputs": [dataset(*datasets[-1])],
        "producer": "maa-l3-lineage",
        "schemaURL": "https://openlineage.io/spec/1-0-5/OpenLineage.json",
    }
    request = urllib.request.Request(
        endpoint,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=15) as response:
        if response.status >= 300:
            print(f"Marquez returned HTTP {response.status}", file=sys.stderr)
            return 1
    print(f"lineage emitted to {endpoint}: {job_name} ({run_id})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
