---
title: L1.5 · Prouver l’acceptation et le rejeu
---
## Objectif et concept
Démontrer que le brut arrive sans perte, puis que relire la même source ne crée aucune ligne. L’**idempotence** signifie ici que retraiter la même identité technique laisse le résultat inchangé.

Entrées : scripts, sources, tests et destination identifiée. Traitement : comparer compteurs, contenus et identités avant/après. Sortie : preuves agrégées attachées à une PR, avec date, commit, commande, code retour et limites.
Fichiers : [tests du consommateur](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/tests/test_ingestion_consumer.py) et [du batch](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/tests/test_ingestion_referentiels.py).

## Tests automatisés
Les résultats chiffrés ci-dessous proviennent de la première intervention ; aucun test n’a été exécuté pendant la relance d’extension du manuel.

Depuis la racine, PowerShell :
```powershell
.\.venv\Scripts\python.exe -m pytest tests/test_ingestion_consumer.py tests/test_ingestion_referentiels.py -q
```
Linux/macOS : remplacer l’exécutable par `.venv/bin/python`.

**2 décembre 2026 : 14 cas passent en 71,59 s** sur la base `56d009a`. Le fichier historique complet est comparé localement à Bronze par un test ; aucun payload n’est exposé au service IA.

| Couverture | Preuve | Limite |
| --- | --- | --- |
| JSONL complet | 12 080 lignes ; 12 000 contenus distincts ; relecture et dates inchangées | Mode fichier, pas broker réel. |
| Écriture et commit | Rollback sans commit Kafka ; panne après écriture sans doublon | Kafka simulé. |
| Commit partiel | La partition refusée peut être relue sans doubler | Pas une panne réseau réelle. |
| SIGINT / SIGTERM | Lot reçu fini et ressources fermées | Signaux exercés par les tests. |
| Perte d’attribution | Réattribution, expiration et arrêt suivent leur délai propre | Horloge et consommateur simulés. |
| CSV | Valeurs, rejeu, snapshots, rollback et refus de schéma | CSV construits pour ces tests. |

## Contrôle fichier manuel
Dans une base initialement absente et distincte de Kafka, exécuter deux fois :
```powershell
.\.venv\Scripts\python.exe ingestion/consumer_to_lake.py --from-file data/raw/sinistres_events.jsonl --database warehouse/file-check.duckdb
```
Attendu : total 12 080, puis zéro ajout. Si cette base existait déjà, le premier compteur d’ajouts ne prouve pas une ingestion neuve.

## Contrôle Kafka, quand le moteur sera disponible
Après première publication établie, exécuter le consommateur sur la base Kafka. Vérifier :
```powershell
docker compose exec -T kafka /opt/kafka/bin/kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group maa-bronze-v1
```
Attendre un retard (`LAG`) nul par partition. Relancer le consommateur normal : zéro nouveau message si rien n’a été publié depuis. Puis forcer `--from-beginning` : les messages retenus sont relus, zéro ligne ajoutée, dates conservées.

Requêtes à exécuter localement dans DuckDB :
```sql
SELECT count(*) AS evenements FROM bronze.sinistres_events;
SELECT source, count(*) AS evenements FROM bronze.sinistres_events GROUP BY source;
SELECT count(*) AS cles_dupliquees FROM (
  SELECT source, "partition", "offset"
  FROM bronze.sinistres_events
  GROUP BY source, "partition", "offset" HAVING count(*) > 1
);
```
Attendu pour la seule source Kafka historique : 12 080 événements, zéro clé dupliquée. Commande Python copiable sans client SQL :
```powershell
.\.venv\Scripts\python.exe -c "import duckdb; c=duckdb.connect('warehouse/maa.duckdb',read_only=True); print(c.execute('SELECT source, count(*) FROM bronze.sinistres_events GROUP BY source').fetchall()); c.close()"
```
Une clé primaire ne prouve pas l’absence de pertes. Comparer aussi les payloads et leurs multiplicités au fichier source dans un contrôle local, sans afficher les lignes.

## État, limites et suite
Responsabilités proposées, titulaires à nommer : ingénierie data R pour exécuter les contrôles, relecteur distinct A pour leur validation, conformité et propriétaire métier C, autres consommateurs I. Une réussite déclarée par l’assistant reste soumise à cette relecture.

**Vérifié** pour les tests ; **non exécuté aujourd’hui** pour Kafka réel. [docs/piste-ia-consommateur.md](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/docs/piste-ia-consommateur.md) rapporte première lecture, reprise et rejeu sur broker temporaire, avec dates inchangées. Ce résultat historique n’a pas été reproduit durant cette session.

Le fichier local `docs/validation-l1.md`, déjà présent et non suivi avant l’audit, rapporte d’autres contrôles du 20 novembre. Il est préservé ; son contenu n’est pas une preuve produite aujourd’hui.

Ne pas relancer le producteur : il crée de nouvelles identités. En cas d’écart, suivre le [dépannage](depannage.md). Pour clôturer le lot, compléter la [checklist](../synthese.md).
