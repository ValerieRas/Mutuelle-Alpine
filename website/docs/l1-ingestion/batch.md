---
title: L1.4 · Charger les référentiels par lots
---
## Objectif et concept
Donner un contexte aux événements en conservant chaque version des exports. Un **batch** traite un ensemble à un moment donné ; un **snapshot** est une photographie complète de la source.

Code : [ingestion/load_referentiels.py](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/ingestion/load_referentiels.py). Entrées : `assures.csv`, `contrats.csv`, `prestataires.csv`, `enquetes.csv`. Traitement : lecture CSV, empreinte SHA-256, contrôle de structure et transaction commune. Sorties : `bronze.assures`, `bronze.contrats`, `bronze.prestataires`, `bronze.enquetes`, `bronze.ingestion_batches`.

## Ce qui est conservé
Toutes les colonnes CSV restent en `VARCHAR` : zéros initiaux, montants textuels, champs vides, répétitions et texte multiligne restent disponibles. Le parseur conserve les valeurs des champs, pas la présentation binaire du CSV.

| Métadonnée | Rôle |
| --- | --- |
| _batch_id | Empreinte SHA-256 des octets. |
| _row_number | Position de la ligne logique, à partir de 1. |
| _source_file | Chemin absolu sur le poste ; peut révéler un nom d’utilisateur. |
| _ingested_at | Horodatage d’insertion. |

La clé `(_batch_id, _row_number)` conserve les doublons de contenu. `bronze.ingestion_batches` trace dataset, empreinte, source, date et nombre de lignes, même pour un CSV ne contenant que son en-tête.

## Réaliser
```powershell
.\.venv\Scripts\python.exe ingestion/load_referentiels.py --data-dir data/raw --database warehouse/maa.duckdb
```
Dans une base neuve : 4 000, 4 909, 120 et 2 841 ajouts respectivement. Réexécuter sur des CSV inchangés : zéro ajout partout.

Une empreinte déjà chargée pour ce référentiel est ignorée. Une nouvelle empreinte ajoute tout le snapshot sans remplacer l’ancien. Les quatre imports partagent une transaction : une erreur sur le dernier fichier annule le lot courant.

## Vérifier
À exécuter dans une connexion DuckDB locale :
```sql
SELECT dataset, count(*) AS versions, sum(row_count) AS lignes
FROM bronze.ingestion_batches
GROUP BY dataset ORDER BY dataset;
```
Comparer compteurs avant/après et empreintes localement, sans publier les champs individuels. Avec plusieurs snapshots, les totaux peuvent dépasser un export : les futures jointures devront sélectionner une version cohérente.

## État, erreurs et suite
Responsabilités proposées, titulaires à nommer : ingénierie data R, relecteur technique A pour les compteurs et le rejeu, propriétaire métier C pour la fraîcheur, conformité C pour les accès, consommateurs I.

**Vérifié** par quatre tests le 2 décembre : valeurs, rejeu, versions, rollback et refus d’un changement de schéma. Les autres contrôles figurent dans la [synthèse](../synthese.md).

En-tête vide, colonne réservée, noms ambigus ou nombre de champs incohérent provoquent un refus. Un changement de schéma nécessite une migration explicite : ne pas supprimer une table pour contourner ce contrôle.

La cadence quotidienne est une **hypothèse métier** ; aucun ordonnanceur quotidien n’est implémenté dans ce script. Le [CDC et Debezium](../concepts/modes-ingestion.md) sont étudiés, pas déployés ici. Suite : [tests et acceptation](validation.md).
