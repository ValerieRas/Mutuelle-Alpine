---
title: Vérifications manuelles · Lots futurs
---
**Procédures prévues, non exécutées par l’assistant.** Les scripts TODO ou absents doivent être implémentés lors de leurs lots. Un retour 0 d’un fichier qui ne contient qu’une docstring ne prouve rien. Les commandes ci-dessous ne sont pas un pipeline à lancer en bloc.

Racine = `Mutuelle-Alpine/`. PowerShell utilise le Python `.\.venv\Scripts\python.exe` ; dans un autre dossier, adapter ce chemin. Installer les dépendances avant le lot, protéger les données et définir les paramètres réels sans inscrire de secret dans Git.

## L2 · Modélisation {#l2-modelisation}
**Dossier :** `dbt/maa/`. **Prérequis :** Bronze disponible dans `warehouse/maa.duckdb`, modèles et tests complétés, dépendances dbt installées. La configuration réelle prévoit ce chemin relatif de base.
```powershell
dbt build --profiles-dir .
dbt docs generate --profiles-dir .
```
Objectifs : construire et tester les modèles, puis générer documentation et graphe. Succès : retour 0, ressources attendues, tests adaptés réussis. Une source absente indique un problème de base/dossier ; une conversion invalide demande une règle de rejet ; un test de référence échoué demande d’examiner les clés. Un build vert du gabarit `select 1` ne valide pas L2.

Dans un client DuckDB connecté à la base, après implémentation :
```sql
SELECT count(*) FROM gold.fct_sinistres;
SELECT count(*) FROM gold.sinistres_rejets;
SELECT count(*) FROM (
 SELECT id_sinistre FROM gold.fct_sinistres
 GROUP BY id_sinistre HAVING count(*) > 1
);
```
**Requêtes à adapter si l’implémentation place la quarantaine ailleurs** ; le sujet nomme la table mais le choix final du schéma doit être explicite. Cibles kit : **11 883 / 117 / zéro**. Les totaux ne prouvent pas seuls les motifs, le grain après chaque jointure ou l’absence de données personnelles. Voir [L2](../parcours/l2-modelisation.md).

## L3 · Catalogue et lignée {#l3-catalogue}
**Dossier : racine** pour Compose et Python ; **prérequis :** modèles L2, profil lineage et instrumentation à écrire. Commandes à utiliser après préparation du lot :
```powershell
docker compose --profile lineage up -d marquez-db marquez marquez-web
```
Cela démarre les services de métadonnées ; un service actif ne prouve aucune lignée. Si le port est occupé, examiner le contexte au lieu de supprimer les données. Depuis **dbt/maa/**, avec l’outil `dbt-ol` installé :
```powershell
$env:OPENLINEAGE_URL = 'http://localhost:5002'
$env:OPENLINEAGE_NAMESPACE = 'maa'
dbt-ol build --profiles-dir .
```
Résultat attendu : build et événements consultables dans Marquez. Un graphe vide peut signaler configuration, instrumentation ou émission manquante. Depuis la **racine**, **commande à adapter après implémentation** du fichier absent :
```powershell
$env:OPENLINEAGE_URL = 'http://localhost:5002'
.\.venv\Scripts\python.exe governance/lineage_emit.py
```
Attendu : liens des traitements Python vers les datasets réellement utilisés. Le graphe ne prouve pas la conformité de leur contenu. Sur une branche d’essai, renommer volontairement une colonne contractuelle puis relancer le `dbt build` L2 : **l’échec attendu** est la preuve de protection du schéma. Conserver le diff et restaurer le changement d’essai par le workflow Git convenu, jamais sur main. Contrat et fichier ODCS restent à créer ; voir [L3](../parcours/l3-gouvernance.md).

## L4 · Qualité et revue {#l4-qualite}
**Dossier : racine. Prérequis :** GX et revue locale implémentés, modèle Ollama local disponible, diff autorisé. Les deux fichiers suivants sont absents ; **commandes à adapter après implémentation** :
```powershell
.\.venv\Scripts\python.exe quality/gx_bronze_sinistres.py
.\.venv\Scripts\python.exe llm/review_dbt.py --base origin/main
```
GX doit réussir sur un cas conforme et provoquer un échec exploité par le pipeline sur une violation critique. La revue doit produire un avis à évaluer, pas un verdict accepté sans lecture. Une erreur de connexion Ollama ne prouve pas un défaut SQL. Le tableau des six cas doit rapporter détections, manques et faux positifs.

Exécuter aussi le build L2 et consulter les contrôles de PR GitHub Actions **après création du workflow absent**. Attendu : vert sur main, rouge sur la PR piégée. Cela prouve les contrôles déclenchés sur ces commits, pas tous les risques de données. Voir [L4](../parcours/l4-qualite.md).

## L5 · Modèle {#l5-modele}
**Dossier : racine. Prérequis :** features L2 et entraînement implémentés, paramètres de provenance définis, labels interprétés. `train.py` est un TODO ; **commande à adapter après implémentation** :
```powershell
.\.venv\Scripts\python.exe ml/train.py
```
Le contrat CLI n’est pas encore défini : un futur argument obligatoire devra être ajouté à cette commande. Attendu : deux algorithmes comparés sur un protocole identique, métriques adaptées et version de modèle MLflow avec alias champion. Vérifier la liste de features sans `_audit_*` ni identifiants directs et la version derrière l’alias. Absence de table, labels insuffisants ou registre mal configuré ne doivent pas être masqués par un modèle de secours inventé.

Le profil serveur du starter peut être lancé, si ce mode est choisi :
```powershell
docker compose --profile ml up -d mlflow
```
La page MLflow accessible sur `http://localhost:5000` prouve seulement que le serveur répond ; consulter runs, tags, artefacts et versions concrètes pour valider [L5](../parcours/l5-modele.md).

## L6 · Assistant documentaire {#l6-rag}
**Dossier : racine. Prérequis :** indexation, filtres d’accès et génération implémentés, corpus autorisé et modèles locaux prêts. Indexeur TODO, script de similarité absent : **commandes à adapter après implémentation** :
```powershell
.\.venv\Scripts\python.exe rag/index_documents.py
.\.venv\Scripts\python.exe rag/similarity_feature.py
```
Attendu : index avec articles, versions et droits ; feature calculée seulement sur les fraudes déjà confirmées à date. Des vecteurs présents ne prouvent pas la qualité de réponse ni la temporalité correcte.

La CLI de question n’est pas encore définie : aucune commande d’interrogation n’est présentée comme disponible. Faire passer les dix questions par l’interface qui sera retenue ; consigner passages trouvés, réponse, citations, abstention et refus pour le guide interne. Une réponse fluide n’est pas un succès si la source ne l’appuie pas. Qdrant local est accepté ; le profil serveur `rag` est une alternative, pas une obligation. Voir [L6](../parcours/l6-rag.md).

## L7 · API {#l7-api}
**Dossier : racine. Prérequis :** objet `app` FastAPI et modèle disponibles, routes et validations implémentées. **Commande à adapter après implémentation**, car `api/main.py` est un TODO :
```powershell
.\.venv\Scripts\python.exe -m uvicorn api.main:app --port 8000
```
Attendu : serveur prêt ; « attribute app not found » indique le gabarit incomplet, pas un serveur validé. Dans un **second terminal**, après démarrage :
```powershell
Invoke-RestMethod -Uri http://localhost:8000/health
Invoke-WebRequest -UseBasicParsing -Uri http://localhost:8000/metrics
```
Attendu : état cohérent et exposition Prometheus ; une erreur de connexion indique que le service n’écoute pas. Le schéma `/score` n’existe pas encore : le corps d’exemple et la commande POST restent **à adapter au contrat Pydantic après implémentation**, sans inventer des champs opérationnels.

Après ajout des tests API :
```powershell
.\.venv\Scripts\python.exe -m pytest -q tests
```
Attendu : au moins quatre cas API réellement collectés en plus des tests existants. Quatorze tests d’ingestion verts ne prouvent pas l’API. Tester requête valide, entrée invalide, version/trace, santé et métriques selon les choix. Dockerfile absent : `docker compose build api` n’est pertinent qu’après sa création. Voir [L7](../parcours/l7-api.md).

## L8 · Supervision et dérive {#l8-monitoring}
**Dossier : racine. Prérequis :** service API instrumenté et services choisis disponibles ; ces commandes démarrent les outils, sans produire les métriques manquantes :
```powershell
docker compose up -d prometheus pushgateway grafana
```
Attendu : services accessibles, séries réellement alimentées et tableaux cohérents. Prometheus est configuré pour joindre `api:8000` sur le réseau Compose : une API lancée seulement sur l’hôte ne suffit pas à ce chemin. Ne pas utiliser les paramètres de démonstration du starter comme politique d’accès de production.

`drift.py` est un TODO et `simulate_traffic.py` est absent : les commandes du Makefile restent **à adapter après implémentation** :
```powershell
.\.venv\Scripts\python.exe monitoring/simulate_traffic.py --periode 2026-01
.\.venv\Scripts\python.exe monitoring/drift.py --pushgateway localhost:9091
```
La préparation de janvier **ajoute des données** : suivre une procédure isolée choisie pour L8, puis reconstruire L2 avant de simuler le trafic ; ne pas lancer `make traffic` par curiosité. Attendu : PSI/KS par variable, distribution des scores, explication des changements et au moins trois alertes dont une métier. Un tableau vide ou une série absente ne signifie pas zéro erreur. Les seuils existants restent à valider.

Une politique champion/challenger, shadow/canary et retour arrière doit être relue : aucun score de PSI n’autorise seul une promotion. Voir [L8](../parcours/l8-monitoring.md).

## L9 · Éthique et conformité {#l9-ethique}
**Dossier : racine. Prérequis :** modèle, jeu d’évaluation et attributs d’audit autorisés. Script SHAP/Fairlearn TODO et script d’anonymisation absent : **commandes à adapter après implémentation** :
```powershell
.\.venv\Scripts\python.exe ethics/explain_and_fairness.py
.\.venv\Scripts\python.exe ethics/anonymisation_k.py
```
Attendu : SHAP global et deux explications locales, métriques par groupe avec effectifs, comparaison d’une atténuation, k-anonymat sur plusieurs quasi-identifiants et statistique différentiellement privée avec epsilon justifié. Absence de figure, groupe sans labels ou avertissement d’effectif insuffisant demande une analyse, pas un résultat supposé nul.

La conformité se vérifie par revue des fiches et preuves, pas par retour 0 d’un script. Le rapport doit discuter article 22, AI Act, ISO/IEC 42001 et voies de recours avec les sources à date. Voir [L9](../parcours/l9-ethique.md).

## Bonus · Dagster {#bonus-dagster}
**Dossier : racine. Prérequis :** définitions/ressources/schedules implémentés et fichier `orchestration/definitions.py` effectivement choisi et créé. Il est absent ; **exemple de commande à adapter après implémentation** :
```powershell
.\.venv\Scripts\python.exe -m dagster dev -f orchestration/definitions.py
```
Attendu : graphe d’assets reliés, planification quotidienne à 3 h dans le fuseau décidé et preuve qu’un échec qualité empêche l’entraînement. Un chargement réussi du graphe ne prouve ni l’exécution ni le blocage. Erreur de chargement : examiner définitions et ressources ; ne pas neutraliser les contrôles pour rendre le graphe vert. Voir le [bonus](../parcours/bonus-dagster.md).
