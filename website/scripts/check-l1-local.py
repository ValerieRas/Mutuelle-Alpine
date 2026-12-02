"""Contrôle documentaire local des sources et du batch, sans exposer de valeurs.

Depuis la racine : .venv/Scripts/python.exe website/scripts/check-l1-local.py
Les bases sont temporaires. Aucun accès Kafka, aucune écriture dans data/raw.
"""
import csv
import importlib.util
import tempfile
from pathlib import Path

import duckdb

ROOT = Path(__file__).resolve().parents[2]


def main():
    spec = importlib.util.spec_from_file_location('maa_batch', ROOT / 'ingestion/load_referentiels.py')
    batch = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(batch)
    expected = dict(zip(batch.DATASETS, (4000, 4909, 120, 2841)))
    counts = {}
    with tempfile.TemporaryDirectory(prefix='maa-docs-') as temporary:
        with duckdb.connect(str(Path(temporary) / 'batch.duckdb')) as connection:
            first = batch.load_referentiels(connection, ROOT / 'data/raw')
            for name in batch.DATASETS:
                with (ROOT / 'data/raw' / f'{name}.csv').open(encoding='utf-8-sig', newline='') as stream:
                    reader = csv.reader(stream)
                    columns = next(reader)
                    raw = [tuple(row) for row in reader]
                fields = ', '.join(batch.identifier(column) for column in columns)
                stored = connection.execute(
                    f'SELECT {fields} FROM bronze.{batch.identifier(name)} ORDER BY _row_number'
                ).fetchall()
                if stored != raw or len(raw) != expected[name]:
                    raise ValueError('Comparaison locale des valeurs ou du volume non conforme')
                counts[name] = len(raw)
            before = connection.execute('SELECT * FROM bronze.ingestion_batches ORDER BY dataset').fetchall()
            replay = batch.load_referentiels(connection, ROOT / 'data/raw')
            if any(row['added'] != expected[row['dataset']] for row in first):
                raise ValueError('Volume initial non conforme')
            if any(row['added'] != 0 for row in replay):
                raise ValueError('Rejeu non idempotent')
            if connection.execute('SELECT * FROM bronze.ingestion_batches ORDER BY dataset').fetchall() != before:
                raise ValueError('Métadonnées de batch modifiées au rejeu')
    for filename, expected_count in [('sinistres_events.jsonl', 12080), ('sinistres_events_2026_01.jsonl', 800)]:
        with (ROOT / 'data/raw' / filename).open(encoding='utf-8') as stream:
            count = sum(1 for _ in stream)
        if count != expected_count:
            raise ValueError('Volume JSONL non conforme')
        counts[filename] = count
    print('Volumes sources :', counts)
    print('Comparaison batch/source : OK ; rejeu : zéro ajout ; suivi des versions inchangé.')
    print('Bases temporaires uniquement. Kafka non testé. Lot L8 compté sans ingestion.')


if __name__ == '__main__':
    try:
        main()
    except Exception as error:
        print(f'Échec du contrôle local ({type(error).__name__}) ; examiner localement sans partager les données.')
        raise SystemExit(1)
