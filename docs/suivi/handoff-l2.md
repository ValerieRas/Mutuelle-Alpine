# Suivi d’équipe — Reprise du L2 dbt

**Séance à distance du 2 décembre 2026.** Sabrina a poursuivi le L2 à partir du dépôt de l’équipe et du L1 déjà intégré. Cette fiche permet à Valérie et Maxence de récupérer le travail, de le vérifier sur leur poste et de poursuivre le TP. La branche de livraison est [feat/l2-dbt](https://github.com/ValerieRas/Mutuelle-Alpine/tree/feat/l2-dbt).

## Ce qui a été fait

| Étape | Ce qu’il faut comprendre |
| --- | --- |
| Bronze | Le L1 conserve les événements bruts et les exports CSV. L’historique fourni contient **12 080 événements**, dont 80 rejeux. |
| Sources dbt | [_sources.yml](../../dbt/maa/models/staging/_sources.yml) indique le responsable métier (`owner`), le référent opérationnel (`steward`) et la sensibilité de chaque source. Le registre d’ingestion permet de choisir le dernier export de chaque référentiel. |
| Silver | `stg_sinistres` lit le JSON, convertit les dates, montants et autres types, normalise `COLLISION` en `collision` et garde la dernière version de chaque sinistre identifié. On obtient **12 000 sinistres distincts**. Un `motif_rejet` explique pourquoi une ligne est écartée. Les modèles assurés, contrats, prestataires et enquêtes lisent chacun le dernier export chargé. |
| Gold | `fct_sinistres` contient **11 883 sinistres valides**, une ligne par dossier. Les dimensions décrivent l’assuré, le contrat, le prestataire et les dates. Les **117 rejets** gardent leur motif et la provenance Bronze dans `sinistres_rejets`. Les clés assuré et contrat sont pseudonymisées. |
| ML | `ml_features_sinistres` regroupe les variables de déclaration et le résultat d’enquête quand il est connu. `1` signifie fraude confirmée, `0` sinistre légitime et `NULL` conclusion inconnue. Les **9 067 dossiers sans enquête** restent à `NULL`. Les champs `_audit_age`, `_audit_zone` et `_audit_sexe` servent à l’audit. La vue `ml_features_sinistres_score` expose les dix variables explicatives. |
| Tests | Le build valide **13 modèles et 37 tests**. Un test compare les occurrences Silver et Gold. Quand un contrat a été dupliqué sur une copie de la base, il a détecté les trois lignes en trop. [Réflexion KISS et fan-out](../exercises/l2/validation-and-reflection.md) |

## Reproduire sur son poste

**Prérequis.** Prévoir un clone du dépôt, Python 3.11 et les fichiers fournis dans `data/raw/`.

**Commandes et résultats attendus.** Une fois le dépôt récupéré, préparer Python et le Bronze depuis sa racine. Exécuter le build et la génération de la documentation depuis `dbt/maa/`.

### 1. Récupérer la branche et préparer Python

Sur un clone existant, vérifiez l’état de votre travail avant de changer de branche.

```sh
git status --short --branch
git fetch origin
git switch feat/l2-dbt
git pull --ff-only origin feat/l2-dbt
```

Si vous voulez tester dans un dossier séparé ou que vous partez d’un poste sans clone, lancez à la place ces commandes depuis le dossier parent.

```sh
git clone --branch feat/l2-dbt --single-branch https://github.com/ValerieRas/Mutuelle-Alpine.git Mutuelle-Alpine-l2
cd Mutuelle-Alpine-l2
```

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

Le consommateur doit afficher **12 080 événements** après cette première ingestion. Le mode fichier fonctionne sans service Kafka. Utilisez un seul mode d’ingestion par base pour cet historique. Le fichier `sinistres_events_2026_01.jsonl` est réservé au lot de dérive. [Fichiers du kit](../../data/raw/LISEZ-MOI.md)

### 3. Lancer dbt et vérifier les chiffres

```sh
cd dbt/maa
dbt build --profiles-dir .
dbt docs generate --profiles-dir . --static
cd ../..
```

Le build doit se terminer par `PASS=50 WARN=0 ERROR=0 SKIP=0`. Ouvrez ensuite `dbt/maa/target/static_index.html` dans un navigateur. Sur la page **Overview**, le bouton bleu en bas à droite affiche **View Lineage Graph** au survol.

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

**Blocages.** Si la vérification échoue, transmettez la commande et la première erreur dans la PR ou sur Teams, avec le dernier comptage qui fonctionne.

## Où reprendre

Pour la démo du **14 janvier 2027**, montrez le schéma en étoile en une minute, le build et les deux comptages Gold en deux minutes, puis un rejet et le contrôle du fan-out. Le décompte par motif permet de montrer le cas d’un montant négatif à partir des agrégats.

Le **L3** commence par [governance/catalogue.yml](../../governance/catalogue.yml) et le [cahier de TP, p. 4](https://github.com/Laudroid/Live_Gouvernance_modelisation/blob/main/03_TP_fil_rouge/03_cahier_TP_fil_rouge.pdf). Repérez les sources Bronze, les modèles Silver, Gold et ML et leurs consommateurs. Par exemple, la table de faits sert à l’analyse des sinistres, la table ML prépare l’entraînement et les enquêtes servent à établir les labels. **L’email et l’IBAN** des assurés restent en Bronze ou Silver et demandent des accès restreints. À cette étape, les contacts de référent au format `@maa` sont des propositions fictives à confirmer dans le catalogue.

Le L3 demande aussi de tracer la lignée avec Marquez et OpenLineage, de formaliser le contrat dbt de `fct_sinistres` et de compléter la matrice RACI. Vérifiez la présence du script Python `governance/lineage_emit.py` avant de lancer `make lineage`, car le Makefile l’appelle et il reste à créer sur cette branche.

### Prompt de reprise pour un assistant IA

> Je reprends le projet Mutuelle Alpine Assurances après le L2 dbt. Lis `AGENTS.md`, `CONTEXTE.md` et `docs/suivi/handoff-l2.md`. Dis-moi sur quelle branche je suis et vérifie si ma base Bronze est prête, puis confirme le build et les comptages attendus de **11 883 faits et 117 rejets** sans recharger un historique déjà présent. Je veux ensuite commencer le catalogue du L3 dans `governance/catalogue.yml`. Aide-moi à identifier les jeux de données, les consommateurs, les champs sensibles et les décisions à valider avec l’équipe. Appuie-toi sur les schémas et les agrégats. Indique les commandes et explique chaque étape simplement. Tiens le journal IA et demande-moi le format de la séance s’il n’est pas indiqué.
