# L2 — Validation et réflexion

## Critères de fin

| Critère | Preuve |
| --- | --- |
| Build complet | `dbt build --profiles-dir .` depuis `dbt/maa` a validé 13 modèles et 37 tests. |
| Grain de `fct_sinistres` | 11 883 lignes et 11 883 identifiants distincts. |
| Quarantaine `sinistres_rejets` | 117 lignes, chacune avec un motif de rejet. |
| Graphe de dépendances | Le manifeste dbt contient les liaisons de Bronze vers Silver, puis les faits, la quarantaine et les features. Le rendu visuel reste à confirmer dans le navigateur. |

Les preuves ont été produites sur une copie de la base historique au commit `c3704b5`. Les fichiers dbt sont identiques au commit local `91cac51`. La sortie `dbt-build.txt` et la documentation autonome `dbt-docs.html` sont conservées dans le dossier local `validation-l2` du projet Codex MMA.

## A — KISS et CTE

Le choix KISS a été d’éviter une CTE intermédiaire dédiée au classement des événements. Dans `stg_sinistres`, `ROW_NUMBER()` classe les événements de chaque sinistre du plus récent au plus ancien et `QUALIFY` garde directement celui de rang 1. Le calcul du rang et son filtre se lisent dans le même bloc. Les deux CTE gardées ont chacune un rôle distinct. `evenements` parse le JSON et `sinistres_types` prépare les colonnes typées. [Staging des sinistres](../../../dbt/maa/models/staging/stg_sinistres.sql#L1)

Git montre que `QUALIFY` est présent dès le premier commit du staging, `2a7b71a`. La simplification porte sur la CTE de classement que ce choix a permis d’éviter. [Clause de déduplication](../../../dbt/maa/models/staging/stg_sinistres.sql#L52)

## B — Fan-out et test

Une jointure renvoie une ligne par correspondance. Si la clé d’un contrat apparaît deux fois dans `dim_contrat`, chaque sinistre associé à ce contrat ressort deux fois dans `fct_sinistres`. C’est le fan-out. [Jointures de la table de faits](../../../dbt/maa/models/marts/fct_sinistres.sql#L20)

Le test `unique` sur `fct_sinistres.id_sinistre` détecte les doublons d’identifiant. Le test `repartition_sinistres_gold` vérifie aussi que chaque ligne Silver se retrouve une seule fois dans les faits ou dans la quarantaine, avec sa provenance et son motif. Il utilise `EXCEPT ALL` dans les deux sens, ce qui décèle aussi une ligne perdue et un doublon qui se compensent dans le total. [Tests Gold](../../../dbt/maa/models/marts/_marts.yml#L4) · [Test de répartition](../../../dbt/maa/tests/repartition_sinistres_gold.sql)

Pour vérifier le test, nous avons dupliqué sur une copie de la base la clé d’un contrat rattaché à trois sinistres. La jointure a ajouté trois lignes dans les faits et le test a échoué avec les trois occurrences en trop.
