# Suivi d’équipe — Reprise du L2 dbt

**Séance à distance du 2 décembre 2026.** Valérie reprend les parties déjà réalisées et prépare les fiches explicatives. Sabrina avance sur le L2 dbt. Cette fiche rassemble les preuves de la journée pour la démonstration du 14 janvier 2027.

Le déroulé de la journée et le rendu attendu figurent dans le [journal de bord du 2 décembre](../journal/2026-12-02.md).

Le point de départ du 20 novembre est [`56d009a`](https://github.com/ValerieRas/Mutuelle-Alpine/commit/56d009aa8593582e4b12b2b08ddc87ea2b242606). Le L2 a été intégré par la [PR #7](https://github.com/ValerieRas/Mutuelle-Alpine/pull/7), au commit [`11bc971`](https://github.com/ValerieRas/Mutuelle-Alpine/commit/11bc971545fdb0c8698b69fa1719692a1bb77d51). La vérification de fin de journée repart de [`df56613`](https://github.com/ValerieRas/Mutuelle-Alpine/commit/df56613dce641096b5b16a3bf29d23b14968393f), la tête de `main` au moment de la vérification, avec le correctif dbt de la branche `feature/journal-l2-02-12`.

## Ce qui a été fait

| Étape | Ce qu’il faut comprendre |
| --- | --- |
| Bronze | Les six fichiers du kit sont présents. La base historique contient **12 080 événements Kafka**, chacun avec une clé technique `(source, partition, offset)` distincte. Il y a **12 000 payloads distincts** et 80 répétitions de contenu. Un rejeu du consommateur à la même position ajoute zéro ligne lors de la [validation du L1](../exercises/l1/validation-l1.md). |
| Sources dbt | [_sources.yml](../../dbt/maa/models/staging/_sources.yml) indique le responsable métier (`owner`), le référent opérationnel (`steward`) et la sensibilité de chaque source. Le registre d’ingestion permet de choisir le dernier export de chaque référentiel. |
| Silver | `stg_sinistres` lit le JSON, convertit le montant en `DECIMAL(18,2)` après normalisation de la virgule, normalise `COLLISION` en `collision` et garde la dernière version par `id_sinistre`. On obtient **12 000 lignes pour 12 000 identifiants**. Un doublon métier est ramené à une version. Un sinistre retenu qui échoue à une règle conserve un `motif_rejet`. Les quatre référentiels lisent chacun le dernier export chargé. |
| Gold | `fct_sinistres` contient **11 883 sinistres valides**, une ligne par dossier. Les dimensions décrivent l’assuré, le contrat, le prestataire et les dates. Les **117 rejets** gardent leur motif et la provenance Bronze dans `sinistres_rejets`. Les clés assuré et contrat sont pseudonymisées. |
| ML | `ml_features_sinistres` regroupe les variables de déclaration et le résultat d’enquête quand il est connu. `1` signifie fraude confirmée, `0` sinistre légitime et `NULL` conclusion inconnue. Les **9 067 dossiers sans enquête** restent à `NULL`. Les champs `_audit_age`, `_audit_zone` et `_audit_sexe` servent à l’audit. La vue `ml_features_sinistres_score` expose les dix variables explicatives. |
| Tests | La table de faits compte **11 883 lignes pour 11 883 identifiants**. Les tests d’unicité, de relations et de répartition Silver/Gold valident le grain. Lors du développement du L2, une duplication volontaire d’un contrat sur une copie de la base a produit trois occurrences en trop, détectées par le test de répartition. [Réflexion KISS et fan-out](../exercises/l2/validation-and-reflection.md) |

### Schéma en étoile

```mermaid
flowchart LR
    F["gold.fct_sinistres · 1 ligne par sinistre valide"]
    F ---|id_assure_pseudo| A[dim_assure]
    F ---|id_contrat_pseudo| C[dim_contrat]
    F ---|id_prestataire| P[dim_prestataire]
    F ---|date_survenance et date_declaration| D[dim_date]
```

Silver alimente `gold.fct_sinistres` pour les dossiers valides et `gold.sinistres_rejets` pour les dossiers écartés. Parmi les **25** rejets `montant_negatif`, un montant de **−297,59 €** déclenche la règle `montant_declare < 0`. Les autres motifs totalisent 60 déclarations avant la survenance, 20 contrats manquants et 12 types de sinistre inconnus.

## Reproduire sur son poste

**Prérequis.** Prévoir un clone du dépôt, Python 3.11 et les fichiers fournis dans `data/raw/`.

**Commandes et résultats attendus.** Une fois le dépôt récupéré, préparer Python et le Bronze depuis sa racine. Exécuter le build et la génération de la documentation depuis `dbt/maa/`.

### 1. Récupérer le dépôt et préparer Python

Sur un clone existant, vérifiez l’état de votre travail avant de changer de branche.

```sh
git status --short --branch
git fetch origin
git switch main
git pull --ff-only origin main
```

Si vous voulez tester dans un dossier séparé ou que vous partez d’un poste sans clone, lancez à la place ces commandes depuis le dossier parent.

```sh
git clone https://github.com/ValerieRas/Mutuelle-Alpine.git Mutuelle-Alpine-l2
cd Mutuelle-Alpine-l2
```

Pendant la revue, exécutez les contrôles sur la branche de cette livraison. Après fusion, utilisez `main`.

Depuis la racine du dépôt, activez votre environnement Python 3.11 s’il existe déjà. Sinon, sur macOS ou Linux, créez-le avec ces commandes. Le fichier `requirements.txt` est à la racine. [Prérequis du dépôt](../INSTALL.md)

```sh
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

Sous PowerShell, utilisez `py -3.11 -m venv .venv` puis `.\.venv\Scripts\Activate.ps1` et la même commande `pip`. Vérifiez ensuite que `python --version` affiche Python 3.11 et que `dbt --version` trouve l’adaptateur DuckDB.

### 2. Vérifier la base Bronze

Le projet lit `warehouse/maa.duckdb`. Si vous avez déjà la base Bronze chargée avec les quatre CSV et l’historique, passez directement au build. Pour un clone neuf ou une base vide, exécutez depuis la racine les deux commandes de chargement en mode fichier.

```sh
python ingestion/load_referentiels.py
python ingestion/consumer_to_lake.py --from-file data/raw/sinistres_events.jsonl
```

Le consommateur doit afficher **12 080 événements** après cette première ingestion. Le mode fichier fonctionne sans service Kafka. Utilisez un seul mode d’ingestion par base pour cet historique. Le fichier `sinistres_events_2026_01.jsonl` reste réservé à la séance du **4 février 2027**. [Fichiers du kit](../../data/raw/LISEZ-MOI.md)

### 3. Lancer dbt et vérifier les chiffres

```sh
cd dbt/maa
dbt build --profiles-dir .
dbt docs generate --profiles-dir . --static
cd ../..
```

Le build doit se terminer par `PASS=50 WARN=0 ERROR=0 SKIP=0`. Ouvrez ensuite `dbt/maa/target/static_index.html` dans un navigateur. Sur la page **Overview**, le bouton bleu en bas à droite affiche **View Lineage Graph** au survol. [Sortie complète du build du 2 décembre](../exercises/l2/dbt-build-2026-12-02.txt)

Depuis la racine, ces requêtes affichent des comptages qui peuvent être partagés pendant la démo.

```sh
python -c "import duckdb
db = duckdb.connect('warehouse/maa.duckdb', read_only=True)
for table in ('bronze.sinistres_events', 'silver.stg_sinistres', 'gold.fct_sinistres', 'gold.sinistres_rejets'):
    total = db.execute('select count(*) from ' + table).fetchone()[0]
    print(table, total)
print('Labels', db.execute('select label, count(*) from ml.ml_features_sinistres group by label').fetchall())
print('Motifs de rejet', db.execute('select motif_rejet, count(*) from gold.sinistres_rejets group by motif_rejet').fetchall())
db.close()"
```

**Vérifications.** La boucle doit afficher **12 080**, **12 000**, **11 883** et **117**, dans cet ordre. Pour le label, les comptages attendus sont **346** fraudes confirmées, **2 470** dossiers légitimes et **9 067** inconnus.

Sur la base de vérification, les requêtes suivantes donnent respectivement **9 067 dossiers sans enquête, dont 0 avec un label**, et **10 colonnes de score, dont 0 attribut réservé**. Les 14 tests d’ingestion ont aussi réussi, dont celui qui rejoue le JSONL en mode fichier sur une base de test séparée.

```sql
select count(*) as sans_enquete, count(f.label) as avec_label
from ml.ml_features_sinistres as f
left join silver.stg_enquetes as e using (id_sinistre)
where e.id_sinistre is null;

select count(*) as colonnes_score,
       count(*) filter (where starts_with(column_name, '_audit_')
                        or column_name in ('label', 'id_sinistre', 'date_declaration')) as attributs_reserves
from information_schema.columns
where table_schema = 'ml' and table_name = 'ml_features_sinistres_score';
```

**Blocages.** Sur `df56613`, la commande `dbt build --profiles-dir .` s’est arrêtée dans `fct_sinistres` sur `Parser Error: syntax error at or near "offset"` avec `PASS=31 ERROR=1 SKIP=18`. Silver, les quatre dimensions et la quarantaine étaient validés. Avec dbt-duckdb 1.10.1, le SQL de création respecte `quote: true`, puis la liste des colonnes de l’`INSERT` omet les guillemets. La macro de la livraison reprend la liste de colonnes de dbt qui applique ce paramètre. Le build complet avec le contrat actif passe après cette correction. [Macro du projet](../../dbt/maa/macros/get_column_names.sql) · [Correctif de l’adaptateur dans la version 1.11.1](https://github.com/duckdb/dbt-duckdb/releases/tag/1.11.1)

Sur une copie de vérification, remplacer temporairement `montant_declare` par `montant_renomme` dans la projection SQL fait échouer `dbt run --profiles-dir . --select fct_sinistres` avec `This model has an enforced contract that failed.` Le changement volontaire est resté dans cette copie.

## Où reprendre

Pour la démo du **14 janvier 2027**, utilisez le schéma et les preuves de cette fiche.

| Temps | À montrer |
| --- | --- |
| 0:00–1:00 | Le grain de la table de faits, les quatre dimensions et les deux rôles de `dim_date`. |
| 1:00–3:00 | La sortie du build, les quatre comptages Bronze/Silver/Gold et les contrôles des labels et du score. |
| 3:00–5:00 | Le rejet `montant_negatif`, la différence entre un rejeu et un rejet, puis l’erreur `offset` et sa correction. |

### Carte pour la séance suivante

| Sources et transformations | Consommateurs |
| --- | --- |
| Déclarations Kafka ou JSONL historique, quatre exports CSV et registre de chargement → Bronze → Silver | L’équipe data suit la provenance et vérifie les rejets. |
| Silver validé → faits et dimensions Gold | Les analystes de l’indemnisation utilisent les comptages et les agrégats. |
| Faits Gold + conclusions d’enquête → table de features et projection de score | L’équipe ML prépare l’entraînement à partir des dossiers labellisés. La projection fournit les variables du futur score. |

L’**email** et l’**IBAN** des assurés demandent des accès restreints en Bronze et en Silver. Pour le L3, reprendre le catalogue, le contrat de `fct_sinistres` et la vérification de la lignée. Pour le L4, utiliser les sources Bronze et le build dbt vert comme points d’entrée de la suite qualité et de la CI. Cette vérification couvre le lot L2. [Catalogue](../../governance/catalogue.yml) · [Contrôles L3](../exercises/l3/verification-l3.md)

Le point de reprise technique est le commit `df56613` avec le diff proposé sur `feature/journal-l2-02-12`. Après publication, la tête de la PR identifiera le commit de livraison. [Dépôt](https://github.com/ValerieRas/Mutuelle-Alpine) · [Journal d’usage de l’IA](../USAGE-IA.TXT)

### Prompt de reprise pour un assistant IA

> Je reprends le projet Mutuelle Alpine Assurances après le L2 dbt. Lis `AGENTS.md`, `CONTEXTE.md` et `docs/suivi/handoff-l2.md`. Dis-moi sur quelle branche je suis et vérifie si ma base Bronze est prête, puis confirme le build et les comptages attendus de **11 883 faits et 117 rejets** sans recharger un historique déjà présent. Je veux ensuite commencer le catalogue du L3 dans `governance/catalogue.yml`. Aide-moi à identifier les jeux de données, les consommateurs, les champs sensibles et les décisions à valider avec l’équipe. Appuie-toi sur les schémas et les agrégats. Indique les commandes et explique chaque étape simplement. Tiens le journal IA et demande-moi le format de la séance s’il n’est pas indiqué.
