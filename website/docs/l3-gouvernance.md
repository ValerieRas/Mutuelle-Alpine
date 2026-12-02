---
title: L3 — Catalogue et gouvernance
---
*Lot à venir dans notre parcours.*

## Pourquoi gouverner les données ?
Après le L2, nous savons construire des tables. Nous devons aussi expliquer leur sens, leur origine, leurs usages et les personnes qui en répondent. Sans cette gouvernance, deux consommateurs pourraient interpréter différemment un même label ou utiliser un export sans connaître sa fraîcheur.

Nous allons formaliser ces engagements dans un catalogue, une lignée, un contrat et une matrice de responsabilités. Nous ne confondons pas un document rempli avec une protection effectivement appliquée.

## Étape 1 — Décrire nos jeux de données dans le catalogue
La **Data Governance**, gouvernance des données, organise les décisions sur leur définition, qualité, accès et conservation. Un **catalogue** rend ces informations consultables. Notre approche « as code » les conserve en YAML, relisible et versionné dans Git.

Dans `governance/catalogue.yml`, nous allons compléter les datasets à partir des sources Bronze et des modèles Silver, Gold et ML. Pour chaque jeu, nous devons préciser le domaine, la finalité, l’**owner** (responsable des décisions), le **steward** (référent du sens et de la qualité), la classification, les données personnelles, les rôles d’accès, la base légale et la rétention.

Par exemple, la table de faits sert à l’analyse des sinistres ; les enquêtes portent des conclusions connues et sensibles ; la projection des variables de score répond à un autre besoin que la table d’audit. Sans cette distinction, nous pourrions ouvrir à un consommateur des champs dont il n’a pas besoin.

Les métadonnées présentes classent contrats et prestataires en C2 interne, événements en C3 confidentiel, assurés et enquêtes en C4 personnel direct ou soupçons. C1 n’y est pas défini : nous devons confirmer les règles communes avant d’attribuer ce niveau. Les contacts fictifs du starter ne constituent pas des affectations réelles de notre équipe.

Notre vérification sera une revue du catalogue contre les fichiers et les usages : chaque dataset devra avoir une définition, un propriétaire identifié, un consommateur et une règle d’accès justifiée. Une valeur d’accès dans YAML ne crée pas une habilitation dans DuckDB.

### Où les principes Data Mesh nous aident-ils ? {#data-mesh}
Le **Data Mesh** est une organisation des responsabilités, pas un service que nous avons déployé. Nous pouvons utiliser ses quatre principes pour poser les bonnes questions :

| Principe | Question concrète dans notre TP |
| --- | --- |
| Domaines | Qui maîtrise le sens des sinistres, contrats et enquêtes ? |
| Data as product | Quel schéma, quelle fraîcheur et quel contact promettons-nous au consommateur ? |
| Self-service | Un membre peut-il reprendre une procédure autorisée sans dépendre d’explications orales ? |
| Gouvernance fédérée | Quelles règles de confidentialité et de changement sont communes aux domaines ? |

Notre dépôt commun et nos scripts ne suffisent pas à démontrer une plateforme Data Mesh. Ces principes nous servent ici de cadre de réflexion.

## Étape 2 — Suivre la lignée avec OpenLineage et Marquez {#lineage}
La **provenance** indique l’origine d’une donnée ; la **lignée**, ou *data lineage*, relie ses transformations et consommateurs. Nous voulons pouvoir remonter d’une variable de modèle à sa table, sa transformation et sa source.

```mermaid
flowchart TD
 K["Topic et exports"] --> B["Bronze"]
 B --> S["Modèles Silver"]
 S --> G["Gold et features"]
 G -.-> M["Modèle futur"]
 B -.-> O["Événements OpenLineage prévus"]
 S -.-> O
 G -.-> O
 O -.-> V["Marquez : graphe à observer"]
```
La partie supérieure représente le trajet des données ; les liens pointillés indiquent l’instrumentation et le consommateur futur. Un graphe dessiné ici ne prouve pas l’émission des événements. OpenLineage fournit le format de lignée ; Marquez permet de la consulter. Le graphe dbt du L2 décrit déjà les dépendances SQL, mais ne couvre pas automatiquement tous les jobs Python ou le modèle.

Depuis la racine, avec Docker disponible et les ports libres, nous pourrons lancer les services dédiés :
```powershell
docker compose --profile lineage up -d marquez-db marquez marquez-web
```
Puis, depuis `dbt/maa/`, avec `dbt-ol` installé et les modèles prêts :
```powershell
$env:OPENLINEAGE_URL = 'http://localhost:5002'
$env:OPENLINEAGE_NAMESPACE = 'maa'
dbt-ol build --profiles-dir .
```
Nous attendons un build réussi et des événements visibles dans Marquez. Un graphe vide demande de vérifier URL, instrumentation et émission ; démarrer Marquez ne crée pas la lignée à notre place.

Le script `governance/lineage_emit.py` reste à écrire pour les jobs Python. **Commande à adapter après implémentation**, depuis la racine :
```powershell
$env:OPENLINEAGE_URL = 'http://localhost:5002'
.\.venv\Scripts\python.exe governance/lineage_emit.py
```
Nous devrons capturer la lignée réelle du topic aux consommateurs, en partageant les métadonnées utiles plutôt que des lignes individuelles.

## Étape 3 — Formaliser le contrat de fct_sinistres {#contrat}
Un **data contract** précise ce sur quoi producteurs et consommateurs s’accordent. Un changement de colonne peut casser une API ou un modèle même si une requête locale continue à fonctionner. Nous allons donc décrire schéma, règles de qualité, engagement de fraîcheur et politique de changement.

Le fichier prévu est `governance/data_contract_fct_sinistres.yaml`, inspiré de l’**ODCS**, Open Data Contract Standard. Un **SLA**, engagement de service, doit être mesurable : « assez récent » n’est pas un seuil vérifiable. Le choix du délai doit venir du besoin métier, pas d’une valeur inventée.

Le contrat dbt demandé utilise `contract: {enforced: true}` dans la configuration du modèle et une déclaration de colonnes adaptée. Nous allons le compléter lors de ce lot. Pour le vérifier, nous créerons sur une branche d’essai une rupture volontaire de colonne, puis relancerons depuis `dbt/maa/`, avec notre venv prêt, dans PowerShell :
```powershell
..\..\.venv\Scripts\dbt.exe build --profiles-dir .
```
Dans ce scénario, **l’échec est attendu** : il prouve que cette rupture est détectée. Nous conserverons le diff et l’erreur, puis annulerons seulement le changement d’essai selon notre workflow Git. Nous ne testerons pas cette rupture sur main. Un contrat de schéma ne prouve pas la vérité métier ni la conformité juridique.

## Étape 4 — Répartir les responsabilités avec RACI {#raci}
RACI distingue **R**, réalisation, **A**, approbation finale, **C**, consultation avant décision, et **I**, information du résultat. Une activité doit avoir un A clairement identifié. Le fait d’avoir écrit une transformation ne donne pas automatiquement le pouvoir d’approuver sa finalité métier.

Nous proposons la matrice suivante, à attribuer et faire valider. Aucun nom de membre n’est déduit d’un commit ; plusieurs rôles peuvent être portés par un même membre de notre trinôme.

| Activité | Owner [à nommer] | Steward [à nommer] | Data engineer [à nommer] | ML engineer [à nommer] | Conformité/DPO [à identifier] | Consommateur [à nommer] |
| --- | --- | --- | --- | --- | --- | --- |
| Définition et fraîcheur du dataset | A | R | C | C | C | C |
| Ingestion et transformation | I | C | A/R | C | C | I |
| Variables et version du modèle | A | C | C | R | C | C |
| Accès et conservation | A | C | R | C | C | I |
| Utilité métier et seuil de revue | A | C | C | R | C | C |

Le **DPO**, délégué à la protection des données, aide à examiner les protections ; cette matrice ne nomme pas un DPO réglementaire et ne transfère pas la responsabilité métier à un rôle consulté.

Le dossier de gouvernance réunira catalogue, RACI, contrat, registre `governance/registre_traitement_fraude.md`, politique de minimisation/rétention et qualification AI Act à argumenter. Nous justifierons chaque colonne conservée. Le cadre juridique sera approfondi en [L9](l9-ethique.md#cadre).

## Ce qu’il faut retenir
Nous passons de « cette table existe » à « nous savons ce qu’elle signifie, d’où elle vient, ce qu’elle promet et qui en répond ». En [L4](l4-qualite.md), nous allons rendre une partie de ces engagements vérifiable automatiquement.
