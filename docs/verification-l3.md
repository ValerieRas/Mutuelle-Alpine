# Vérification L3

Cette fiche complète le livrable L3. Elle ne remplace pas l'exécution des contrôles.

## 1. Contrôle documentaire

Depuis la racine du dépôt :

```powershell
git status --short --branch
git diff --check
Select-String -Path governance/catalogue.yml -Pattern 'owner:|steward:|classification:|retention:|access:'
```

Attendu : branche `feature/l3-gouvernance`, aucune erreur de whitespace et chaque dataset du catalogue possède un responsable, un référent, une classification, une rétention et une règle d'accès.

## 2. Rupture de schéma

Après activation de l'environnement Python :

```powershell
python -m pytest -q tests/test_ingestion_referentiels.py -k schema_change_is_rejected_without_partial_loading
```

Attendu : test réussi. Il doit démontrer qu'une colonne inattendue est refusée et qu'aucune insertion partielle n'est conservée.

## 3. Lignée dbt

Depuis `dbt/maa/`, après activation de l'environnement et présence de la base Bronze :

```powershell
dbt docs generate --profiles-dir . --static
```

Pour la lignée OpenLineage complète, avec Marquez démarré :

```powershell
cd ../..
make lineage
```

Attendu : le catalogue dbt contient les dépendances Bronze → Silver → Gold → ML. Conserver `target/manifest.json`, `target/catalog.json` et une capture du graphe.

## 4. Data contract

`dbt/maa/models/marts/_marts.yml` impose `contract.enforced: true` sur `fct_sinistres`. Le contrat lisible par les consommateurs est dans `governance/data_contract_fct_sinistres.yaml`.

Pour conserver une preuve de rupture, travailler sur une copie du dépôt, renommer volontairement une colonne de `fct_sinistres`, puis relancer :

```powershell
cd dbt/maa
dbt build --select fct_sinistres --profiles-dir .
```

Attendu : le build échoue sur le contrat, le premier message est conservé, puis la copie est supprimée ou restaurée. Aucun renommage volontaire n'est fait dans la branche de travail.

## 5. Marquez

Pour la preuve d'exécution distribuée, démarrer le profil prévu par le dépôt :

```powershell
docker compose --profile lineage up -d marquez-db marquez marquez-web
```

Le démarrage ciblé évite le service `api`, dont le Dockerfile n'est pas fourni dans le dépôt.

Vérifier ensuite l'interface Marquez sur `http://localhost:3002` et conserver le nom du run, les datasets traversés et la date. Si Marquez n'est pas disponible, conserver au minimum le graphe dbt local et documenter le blocage.

## 5. Contrôle de confidentialité

- Ne pas copier `bronze.assures` ou `bronze.enquetes` dans un outil d'IA distant.
- Vérifier que les attributs `_audit_*` ne figurent pas dans `ml.ml_features_sinistres_score`.
- Vérifier que la décision d'indemnisation reste explicitement humaine.

## Critères de fin

Le L3 est vérifiable lorsque le catalogue, le registre, le RACI, la matrice d'accès, la lignée et le test de rupture sont présents, puis que les commandes ci-dessus ont produit leurs preuves. Les durées de conservation, l'AIPD et la qualification AI Act restent soumises à validation DPO/juridique.
