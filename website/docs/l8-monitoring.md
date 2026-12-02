---
title: L8 — Monitoring et dérive
---
*Lot à venir dans notre parcours.*

## Pourquoi surveiller après le déploiement ?
Un service peut répondre vite tout en orientant trop de dossiers vers les quatre enquêteurs. Un modèle peut aussi rencontrer une population différente de son jeu d’apprentissage. Nous allons donc observer technique et métier, chercher les causes d’un changement puis décider d’une action.

Le **monitoring**, ou supervision, détecte des symptômes. L’**observabilité** nous aide à les expliquer en reliant métriques, journaux et traces. Une métrique est agrégée, un log décrit un événement, une trace relie les étapes d’une requête.

## Étape 1 — Construire le tableau de bord
Prometheus collecte des séries de mesures ; Grafana les présente. Les fichiers `monitoring/prometheus.yml` et `monitoring/grafana/` préparent cette organisation, mais leur présence ne prouve pas que le service émet déjà les séries attendues.

| Mesure | Ce qu’elle nous apprend | Limite à garder en tête |
| --- | --- | --- |
| Débit | Nombre de requêtes par durée | Ne mesure pas la fraude. |
| Latence p95 | 95 % des durées observées se situent sous cette valeur | Dépend de la fenêtre et de la population ; ce n’est pas une moyenne. |
| Taux d’erreur | Requêtes en erreur / requêtes observées | Préciser le dénominateur, surtout à faible trafic. |
| Taux de revue | Dossiers orientés en revue / dossiers scorés | À relier à la charge humaine disponible. |
| Score moyen | Évolution des sorties du modèle | Peut changer avec la population ou avec la version servie. |

Depuis la racine, avec Docker et une API instrumentée prête :
```powershell
docker compose up -d prometheus pushgateway grafana
```
Nous attendrons des services accessibles, puis des séries réellement alimentées. Prometheus cible `api:8000` dans le réseau Compose : lancer l’API uniquement sur l’hôte ne rend pas ce chemin disponible. Un tableau vide ne signifie pas zéro erreur. Nous éviterons les identifiants de sinistre comme labels de métrique, car ils exposeraient de l’information et multiplieraient les séries.

## Étape 2 — Définir des alertes qui appellent une action
Le cahier demande au moins trois alertes Prometheus, dont une métier. Nous devons préciser pour chacune une mesure, un seuil, une durée et la personne qui examine le signal. Une alerte sans procédure de réaction ne protège pas notre système.

`monitoring/alerts.yml` fournit déjà des expressions : p95 au-dessus de 250 ms, taux d’erreur au-dessus de 2 %, taux de revue au-dessus de 15 % et PSI au-dessus de 0,25. Nous les lisons comme les paramètres du starter, pas comme des seuils métier validés. Nous devrons vérifier les noms de séries, les dénominateurs et l’effet d’un faible volume.

Nous provoquerons des situations contrôlées pour observer le déclenchement puis le retour à la normale. Un fichier d’alerte présent ne prouve pas qu’une notification se déclenche. Une hausse du taux de revue doit nous faire examiner le volume et le stock des enquêteurs, pas promouvoir automatiquement un autre modèle.

## Étape 3 — Étudier le lot de janvier 2026 {#derive}
Le **data drift** est un changement de distribution des entrées. Le **concept drift** est un changement de relation entre variables et cible. Une hausse du montant moyen ne suffit pas à démontrer que le modèle reconnaît moins bien la fraude ; nous devrons aussi examiner les conclusions disponibles et leurs délais.

Le **PSI**, Population Stability Index, compare les proportions par classes entre référence et période récente. Il dépend des classes choisies et des effectifs. Le test **KS**, Kolmogorov-Smirnov, compare des distributions cumulées ; sa significativité dépend aussi de la taille des échantillons. Aucun de ces indicateurs ne décide seul qu’un modèle est inutilisable.

Nous utiliserons le fichier réservé `sinistres_events_2026_01.jsonl`, soit 800 événements. Nous préparerons une base de vérification cohérente, chargerons le lot puis reconstruirons les transformations nécessaires avant de rejouer le trafic. Nous ne mélangerons pas les sources ou historiques par simple commodité : la procédure retenue devra garder leur provenance explicite.

Le simulateur `monitoring/simulate_traffic.py` reste à écrire et `monitoring/drift.py` est un TODO. **Commandes à adapter après implémentation**, depuis la racine :
```powershell
.\.venv\Scripts\python.exe monitoring/simulate_traffic.py --periode 2026-01
.\.venv\Scripts\python.exe monitoring/drift.py --pushgateway localhost:9091
```
Nous attendrons des mesures PSI/KS par variable, la distribution des scores et une explication des changements. Un script vide qui retourne 0 ne fournit pas ce diagnostic. Nous ne lancerons pas `make traffic` pour une simple inspection : cette cible ajoute des données et appelle des étapes dont nous devons comprendre les effets.

## Étape 4 — Décider comment réentraîner {#reentrainement}
Nous allons écrire une politique de réentraînement : déclencheurs, qualité requise, disponibilité des labels, fenêtre de comparaison, approbateur et retour arrière. Le **champion** est la version retenue ; le **challenger** est le candidat évalué sur un protocole comparable.

```mermaid
flowchart TD
 A["API et journaux versionnés"] -.-> M["Métriques et distributions"]
 M -.-> D["Diagnostic humain de la dérive"]
 D -.-> C["Challenger évalué face au champion"]
 C -.-> S["Shadow : calcul parallèle sans effet"]
 S -.-> K["Canary : fraction contrôlée après approbation"]
 K -.-> R["Mesures et retour arrière possible"]
```
Cette boucle reste à mettre en place. En **shadow**, nous comparons sans changer l’orientation du dossier ; en **canary**, nous exposons une fraction contrôlée après approbation. Le signal de dérive ouvre une analyse, il ne remplace pas la décision humaine sur le déploiement.

## Étape 5 — Observer le RAG et raisonner en coût
Le cahier propose Langfuse en option pour les traces du RAG : latence, tokens et coût estimé. Nous devrons limiter les contenus sensibles dans ces traces comme dans les autres journaux.

**FinOps** relie coût et valeur. Pour comparer un modèle local de 1,5 milliard de paramètres à une API propriétaire, nous mesurerons infrastructure, exploitation, volume, qualité et temps de relecture par requête. « Local » ne veut pas dire gratuit ; le nombre de paramètres n’est ni un prix ni une garantie de qualité.

## Ce qu’il faut retenir
Nous relions le fonctionnement technique à la charge métier et nous expliquons une dérive avant d’agir. Le [L9](l9-ethique.md) complète cette supervision par les explications, les écarts entre groupes et les garanties de recours.
