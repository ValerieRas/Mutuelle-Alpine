---
title: L0 — Cadrage et installation
---
*Lot réalisé selon l’avancement communiqué par notre équipe.*

## Pourquoi commencer par le cadrage ?
Avant de transporter une déclaration ou de calculer un score, nous devons partager le même objectif et pouvoir reproduire les traitements sur nos postes. Dans notre projet, réussir ne signifie pas seulement faire tourner du code : nous voulons aider quatre enquêteurs à choisir leurs dossiers, tout en gardant une décision d’indemnisation humaine.

Nous cherchons donc à obtenir un environnement utilisable, une architecture compréhensible et des critères de succès métier. Nous suivons les cinq tâches du cahier de TP dans cet ordre.

## Étape 1 — Organiser notre travail avec Git
Git conserve les versions de nos fichiers. Une branche nous permet de travailler sur une évolution ; un commit identifie une version ; une **pull request (PR)** rassemble les changements que nous soumettons à la relecture. Sans cette organisation, un autre membre pourrait reprendre un script sans savoir quelles règles ou quelles données ont servi à son résultat.

Depuis la racine du dépôt, ces commandes nous renseignent sans changer nos fichiers :
```powershell
git status --short --branch
git remote -v
git branch -a
git log -5 --oneline
```
Nous devons reconnaître notre branche, le dépôt partagé et les modifications locales à préserver. Une erreur « not a git repository » indique généralement un mauvais dossier. La présence de PR dans l’historique ne prouve pas que `main` est protégée : le propriétaire du dépôt doit vérifier dans GitHub la règle imposant une PR avant intégration.

Le cahier demande des commits signés par leur auteur. Une signature apporte une trace d’auteur, pas une validation métier. Nous gardons les règles de travail dans `AGENTS.md`, les décisions dans les livrables concernés et les usages réels de l’intelligence artificielle (**IA**) dans `docs/USAGE-IA.TXT`. Pour nous transmettre un travail à distance, nous partageons le contexte, les fichiers et les commandes utiles, sans supposer que le broker ou la base d’un autre poste sont copiés par Git.

## Étape 2 — Préparer Python et reconnaître les sources
Un environnement virtuel Python isole les bibliothèques du projet. Cela nous évite de modifier les dépendances d’un autre exercice. Sur un poste neuf, depuis la racine, avec Python 3.11 disponible :
```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -c "import duckdb, confluent_kafka; print('Imports L1 OK')"
```
Nous attendons une installation sans erreur et le message `Imports L1 OK`. Un module manquant indique une installation incomplète ou l’utilisation d’un autre Python. Un environnement virtuel copié d’un poste conserve parfois un chemin invalide : nous devons le préparer sur le poste concerné, sans supprimer le travail de l’équipe.

Les commandes de ce manuel utilisent directement `.\.venv\Scripts\python.exe` sous PowerShell. Sous Linux/macOS, nous utilisons `.venv/bin/python`, après création du venv avec `python3 -m venv .venv`. L’accès direct à l’exécutable évite de changer la politique d’exécution PowerShell pour l’activer.

Nous identifions ensuite les six sources, sans en afficher les lignes :
```powershell
Get-ChildItem data/raw | Select-Object Name, Length
```

| Source | Volume du kit | Ce que nous en faisons |
| --- | ---: | --- |
| assures.csv | 4 000 | Référentiel d’assurés, avec données personnelles et anomalies volontaires. |
| contrats.csv | 4 909 | Contrats auto et habitation. |
| prestataires.csv | 120 | Garages et artisans. |
| enquetes.csv | 2 841 | Conclusions des dossiers enquêtés ; les autres restent inconnues. |
| sinistres_events.jsonl | 12 080 | Événements historiques du L1, avec répétitions et anomalies. |
| sinistres_events_2026_01.jsonl | 800 | Lot réservé à l’étude de dérive en [L8](l8-monitoring.md). |

Un **CSV** est un format tabulaire de valeurs séparées par des virgules ; **JSONL** contient un objet JSON, JavaScript Object Notation, par ligne. Nous distinguons un événement d’un sinistre : plusieurs événements peuvent concerner le même dossier. Un simple comptage des retours à la ligne n’est pas fiable pour un CSV dont un champ peut contenir du texte multiligne.

Si une régénération est réellement nécessaire, après préservation des sources modifiées, `make data` appelle le générateur du starter. Sans Make, son équivalent PowerShell est :
```powershell
.\.venv\Scripts\python.exe data/generator/generate_data.py --seed 42
```
Cette commande **écrit les fichiers** ; ce n’est pas une vérification en lecture seule. La graine 42 rend le tirage reproductible. Les données synthétiques restent protégées comme de vraies données personnelles : nous n’en copions aucune ligne dans ce manuel ni dans une IA externe.

## Étape 3 — Démarrer Kafka dans un conteneur
Une **image Docker** fournit les fichiers et paramètres d’un service ; un **conteneur** en est une instance en cours d’exécution. Docker Compose décrit les services et leur réseau dans `docker-compose.yml`. Nous utilisons ce fichier commun pour préparer Kafka sans installer le serveur directement dans chaque environnement Python.

Depuis la racine, avec Docker Desktop et son moteur Linux prêts :
```powershell
docker compose up -d kafka
docker compose ps
```
La première commande lance uniquement Kafka en arrière-plan ; la seconde doit montrer un conteneur actif. Un tube Docker absent indique souvent que le moteur ne tourne pas ou que le contexte est incorrect. Un conteneur actif ne prouve pas encore que le topic est prêt : nous le vérifierons en [L1](l1-ingestion.md#topic).

Nous utilisons `localhost:19092` depuis Python sur le poste, `localhost:9092` pour les outils exécutés dans le conteneur Kafka et `kafka:9092` depuis un autre service Compose. Confondre ces adresses empêche la connexion. Le starter ne déclare pas de volume persistant Kafka : recréer le conteneur peut faire perdre messages et positions de reprise.

## Étape 4 — Dessiner les flux et leurs consommateurs
Notre architecture relie les déclarations, les référentiels, les couches de données et les utilisateurs. Sans ce dessin, nous risquerions de confondre réception du brut, préparation analytique et décision métier.

Nous conservons le livrable [docs/architecture.md](https://github.com/ValerieRas/Mutuelle-Alpine/blob/11bc971/docs/architecture.md). La [vue d’ensemble](introduction.md#architecture) explique le trajet complet, des sources à la supervision. Pour relire notre schéma, nous vérifions quatre choses : les flux, les couches, les outils et les consommateurs. Les composants futurs sont une cible ; un dessin ne prouve pas leur déploiement.

## Étape 5 — Définir notre succès métier
Nous formulons dans `docs/succes.md` dix lignes de critères utiles aux enquêteurs. Un **KPI**, indicateur clé de performance, doit aider à prendre une décision. La vitesse d’un script ne dit pas si nous orientons une charge de revue supportable.

Nous devons mesurer la capacité hebdomadaire : somme des heures disponibles des quatre enquêteurs, divisée par la durée moyenne complète d’une enquête. Nous tenons aussi compte du stock et des différences de charge entre dossiers. Nous n’inventons pas une capacité chiffrée tant que ces mesures ne sont pas connues.

Nous suivons notamment les fraudes confirmées par heure d’enquête, la part de dossiers revus finalement légitimes, le délai de clôture et les écarts entre groupes. Un montant suspect n’est pas une économie réalisée. Les mesures de précision et de rappel seront définies au moment de choisir le modèle en [L5](l5-modele.md#metriques).

## Ce qu’il faut retenir
Nous préparons un travail reproductible et une cible métier avant l’ingestion. Les livrables L0 restent `docs/architecture.md`, `docs/succes.md` et `docs/USAGE-IA.TXT`. Nous passons ensuite au [L1](l1-ingestion.md) pour conserver les sources avec leur provenance, sans les nettoyer.
