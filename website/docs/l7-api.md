---
title: L7 — API de scoring
---
*Lot à venir dans notre parcours.*

## Pourquoi exposer le modèle par une API ?
Nous voulons qu’un consommateur demande un score sans devoir charger lui-même le modèle et ses bibliothèques. Une **API**, interface de programmation, fixe les entrées, sorties et erreurs du service. Dans une approche **REST**, nous utilisons les ressources et méthodes HTTP pour échanger avec lui.

Nous allons séparer validation des requêtes, prédiction, orientation et traçabilité. Un score restera une aide à la revue ; le service ne décidera jamais seul d’un refus d’indemnisation.

## Étape 1 — Définir les routes avec FastAPI et Pydantic {#routes}
FastAPI permet de construire les routes Python ; Pydantic vérifie les types et contraintes déclarés. Cette validation peut refuser un format invalide, mais ne prouve pas qu’une déclaration est vraie.

Nous prévoyons `/score` pour recevoir les variables autorisées et renvoyer score, orientation `revue_renforcee` ou `circuit_standard`, version du modèle et `trace_id`. Cet identifiant reliera la requête à ses traces. `/health` informera sur l’état du service et `/metrics` exposera les mesures Prometheus.

```mermaid
flowchart TD
 Q["Requête autorisée"] -.-> V["Validation Pydantic"]
 V -.-> M["Modèle versionné et seuil approuvé"]
 M -.-> R["Score, orientation, version et trace_id"]
 R -.-> H["Revue et décision humaine"]
 M -.-> J["Journal minimisé et métriques"]
```
Ce circuit est la cible du lot. Nous distinguons le calcul de l’orientation et la décision humaine finale. Sans validation d’entrée, un appel pourrait déclencher un calcul incohérent ; sans version concrète, le score serait difficile à expliquer après un changement de champion.

`api/main.py` est encore un TODO. Après implémentation d’un objet `app` et préparation du modèle, depuis la racine :
```powershell
.\.venv\Scripts\python.exe -m uvicorn api.main:app --port 8000
```
**Commande à adapter après implémentation.** Nous attendrons un serveur prêt sur le port choisi. « Attribute app not found » indique un module incomplet, pas un défaut du modèle. La requête POST de scoring sera documentée à partir du vrai schéma Pydantic : nous n’inventons pas aujourd’hui un corps opérationnel.

## Étape 2 — Journaliser pour retrouver une prédiction {#traces}
Nous allons relier variables utilisées, score, version du modèle et contexte de provenance. Cela nous permettra d’expliquer une orientation et d’étudier ensuite une dérive. Nous ne devons pas copier dans les journaux tout le dossier brut « au cas où » : les identifiants directs et les attributs interdits ne deviennent pas nécessaires parce qu’un log est pratique.

Nous fixerons accès, rétention, gestion d’erreur et identifiant de trace avec la gouvernance du L3. Une erreur technique ne doit pas être présentée comme une décision de circuit standard. Les journaux doivent permettre de distinguer ces cas sans exposer de dossier individuel dans une capture.

## Étape 3 — Conteneuriser le service
Nous avons distingué image et conteneur en [L0](l0-cadrage.md). Ici, nous allons préparer un Dockerfile slim, un utilisateur non root et un healthcheck. Cela rendra la procédure de service partageable ; cela ne suffira pas à assurer sécurité, authentification ou haute disponibilité.

Le service `api` est prévu dans `docker-compose.yml`, mais `api/Dockerfile` reste à créer. Après sa création et les choix de configuration, depuis la racine avec Docker disponible :
```powershell
docker compose build api
docker compose up -d api
```
**Commandes à utiliser après implémentation.** Nous attendrons une image construite et un service prêt. Un fichier manquant ou une dépendance absente appelle un diagnostic du build. Un conteneur « Up » ne prouve pas le contrat de scoring : nous devons encore appeler les routes.

## Étape 4 — Tester le contrat du service {#verification}
Le cahier demande au moins quatre tests pytest. Nous prévoirons notamment une entrée valide, une entrée invalide, la traçabilité/version et le comportement de santé/métriques, selon les contrats retenus.

Depuis la racine, après ajout des tests API :
```powershell
.\.venv\Scripts\python.exe -m pytest -q tests
```
Nous vérifierons que des cas API sont réellement collectés : des tests d’ingestion verts ne prouvent pas ces routes. Le retour 0 ne vaut que pour les scénarios exercés.

Dans un second terminal, avec le service démarré :
```powershell
Invoke-RestMethod -Uri http://localhost:8000/health
Invoke-WebRequest -UseBasicParsing -Uri http://localhost:8000/metrics
```
Nous attendrons un état cohérent et une exposition de métriques au format prévu. Une erreur de connexion indique que le service n’écoute pas ; une réponse HTTP 200 ne garantit pas que le bon modèle est servi. La vérification de `/score` devra examiner la version concrète, le seuil et le schéma de réponse.

## Étape 5 — Justifier notre choix de serving
Nous prévoyons d’utiliser FastAPI, conformément au TP, car l’interface Python/HTTP est abordable pour notre équipe. Nous devrons toutefois justifier ce choix selon le besoin plutôt que d’affirmer qu’il est universellement le plus rapide.

| Solution | Intérêt conceptuel | Question pour notre projet |
| --- | --- | --- |
| FastAPI | Contrats Python et accès HTTP simples | Pouvons-nous maintenir et mesurer ce service ? |
| gRPC | Appels typés entre services | Avons-nous besoin de clients et contrats Protocol Buffers ? |
| BentoML | Organisation du serving et des modèles | Le besoin d’exploitation justifie-t-il cette abstraction ? |
| Triton | Serving spécialisé, notamment sur accélérateurs | Nos modèles, GPU et débits justifient-ils cette infrastructure ? |

Aucune comparaison de débit ou de latence n’est présentée comme mesurée ici. Les métriques réelles du service alimenteront le [L8](l8-monitoring.md).

## Ce qu’il faut retenir
Nous allons exposer un score avec un contrat, une version et une trace, pas une décision automatique d’indemnisation. La conteneurisation rend le service partageable ; ses routes et sa validité doivent être vérifiées séparément.
