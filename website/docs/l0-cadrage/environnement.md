---
title: L0.2 · Préparer l’environnement
---
## Objectif et concept
Installer un environnement reproductible sans mélanger les bibliothèques. Un **environnement virtuel** Python isole les dépendances ; il ne remplace ni Python lui-même ni Docker. MAA utilise Python pour l’ingestion, Docker Compose pour Kafka et Node.js pour le site.

## Entrées, traitement et sorties
Entrées : Python 3.11 recommandé, Git, Docker Desktop avec moteur Linux/Compose v2, et [requirements.txt](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/requirements.txt).
Traitement : créer l’environnement et installer les bibliothèques. Sorties : `.venv/` utilisable, imports réussis. Requirements couvre aussi des lots ultérieurs ; son installation ne prouve pas leur réalisation.

Le [guide existant](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/docs/INSTALL.md) indique 8 Go de mémoire minimum et 16 Go conseillés pour davantage de services. En L0/L1, démarrer seulement Kafka.

## Réaliser sur Windows / PowerShell
Depuis la racine, sur un poste neuf :
```powershell
python --version
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -c "import duckdb, confluent_kafka; print('Imports L1 OK')"
docker --version
docker compose version
```
Utiliser directement l’exécutable évite de changer la politique d’exécution PowerShell pour activer le venv. Si `python` est absent, installer Python ou utiliser `py -3.11` pour créer l’environnement. Ne pas recréer un environnement existant pendant une simple vérification.

Sur Linux/macOS, avec Python 3.11 installé :
```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -c "import duckdb, confluent_kafka; print('Imports L1 OK')"
```

## Vérifier
**Vérifié** le 2 décembre : Python 3.11.9, bibliothèques nécessaires aux quatorze tests L1 et leur exécution. L’installation complète de requirements n’a pas été rejouée. L’accès au Python du poste a nécessité une exécution autorisée hors du bac à sable.

Pour le site, utiliser Node.js 24 LTS (24.11.0 observé) et npm. Docusaurus 3.10.2 demande Node.js 20 ou plus, mais Mermaid 12.4.1 résolu dans le lockfile exige au moins 22.12 : le minimum déclaré par ce site est donc **22.12**. Voir la [procédure du site](../sources.md).

## Erreurs et suite
Responsabilités proposées, titulaires à nommer : ingénierie data R, relecteur technique A, conformité C pour les accès au poste, autres consommateurs I. Vérifier les résultats sur le poste qui servira à la démonstration.

Un venv copié conserve un chemin vers son ancien Python : le reconstruire sur le poste concerné après diagnostic, sans supprimer des fichiers de travail. Une commande Docker installée ne prouve pas que le moteur tourne. Prochaine dépendance : [les six sources](donnees.md).
