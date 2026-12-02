---
title: L1.3 · Écrire dans Bronze puis confirmer
---
## Objectif et concept
Rendre chaque événement durable avant d’annoncer à Kafka qu’il a été traité. Un **offset** est une position dans une partition. Le **groupe de consommateurs** conserve ses positions de reprise.

Code : [ingestion/consumer_to_lake.py](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/ingestion/consumer_to_lake.py). Entrées : messages ou lignes JSONL. Traitements : lots, transaction DuckDB, confirmation explicite pour Kafka. Sortie : `bronze.sinistres_events`, dans `warehouse/maa.duckdb` par défaut.

## Schéma réel commun aux deux modes
| Colonne | Type | Origine |
| --- | --- | --- |
| payload | VARCHAR non nul | Texte brut UTF-8, sans nettoyage métier. |
| partition | INTEGER non nul | Partition Kafka ; 0 en mode fichier. |
| offset | BIGINT non nul | Position Kafka ; ligne à partir de zéro en mode fichier. |
| ingested_at | TIMESTAMPTZ non nul | Horodatage d’insertion DuckDB. |
| source | VARCHAR non nul | kafka: suivi du topic, ou file: suivi du SHA-256 du fichier. |

Clé primaire : `(source, partition, offset)`. `ON CONFLICT DO NOTHING` laisse les lignes reçues et leurs dates inchangées. Deux positions au même contenu sont conservées : aucune déduplication métier ici.

Le mode fichier conserve le texte lu, avec les fins de ligne telles que décodées par Python ; il ne constitue pas une archive binaire. L’empreinte porte sur les octets. Ne pas modifier le fichier pendant sa lecture : calcul de l’empreinte et ingestion sont deux passes distinctes.

## Ordre critique
```mermaid
sequenceDiagram
 participant K as Kafka
 participant C as Consommateur
 participant D as DuckDB Bronze
 K->>C: Lot de messages
 C->>D: BEGIN et INSERT
 D-->>C: COMMIT durable
 C->>K: Commit synchrone des prochains offsets
 Note over C,K: Panne avant ce commit : nouvelle livraison possible
```
`enable.auto.commit=False` et `enable.auto.offset.store=False` désactivent la validation automatique. Le prochain offset confirmé est le maximum reçu par partition plus un. Un refus de commit sur une partition est signalé, même si d’autres partitions ont accepté.

## Réaliser sur Kafka déjà alimenté
```powershell
.\.venv\Scripts\python.exe ingestion/consumer_to_lake.py --database warehouse/maa.duckdb
```
Défauts : `--group maa-bronze-v1`, `--bootstrap localhost:19092`, `--batch-size 500`, `--idle-timeout 5`. Le groupe stable reprend ses positions. `auto.offset.reset=earliest` s’applique sans position valide ; il ne force pas chaque lancement à revenir au début.

Après attribution, cinq secondes sans messages arrêtent la lecture. `--idle-timeout 0` écoute en continu. Sans attribution pendant trente secondes, le script échoue ; le délai repart à chaque nouvelle perte d’attribution. Ctrl+C ou SIGTERM demande de finir le lot reçu, puis ferme Kafka et DuckDB.

## Sans Kafka, dans une base distincte
Choisir un fichier de base initialement absent. Exécuter deux fois :
```powershell
.\.venv\Scripts\python.exe ingestion/consumer_to_lake.py --from-file data/raw/sinistres_events.jsonl --database warehouse/file-check.duckdb
```
Attendu : 12 080 ajouts, puis zéro. Même schéma, mais identité de source différente de Kafka. Un fichier modifié reçoit une nouvelle empreinte et sera intégralement ajouté comme nouvelle source.

## Vérifier, état et risques
Responsabilités proposées, titulaires à nommer : ingénierie data R, relecteur technique A, propriétaire métier et conformité C, consommateurs I. La validation doit distinguer simulations et exécution sur broker.

**Vérifié** le 2 décembre par les tests : fichier complet, rejeu, dates conservées, rollback, panne après écriture, commit partiel, signaux et perte d’attribution simulée. La consommation réelle sur broker n’a pas été refaite.

Pour rejouer Kafka sans republier :
```powershell
.\.venv\Scripts\python.exe ingestion/consumer_to_lake.py --from-beginning --database warehouse/maa.duckdb
```
Cette commande confirme les positions du groupe après lecture ; éviter les exécutions concurrentes pendant la vérification. Si la base a disparu mais que les offsets existent, une reprise normale ne reconstruit pas les anciennes lignes : le rejeu explicite est nécessaire, sous réserve de rétention Kafka.

Une recréation du topic peut réutiliser les mêmes positions avec d’autres messages. La source actuelle n’identifie ni cluster ni génération de topic : ne pas réutiliser cette identité pour un autre historique. Un lot atomique n’est pas une ingestion complète atomique : une panne tardive laisse les lots précédents durables.

Suite : [quatre référentiels](batch.md), puis [preuve d’acceptation](validation.md).
