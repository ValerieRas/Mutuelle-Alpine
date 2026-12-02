---
title: Observabilité, dérive et coût
---
## Mesurer un service et comprendre ses causes
Une **métrique** est une mesure agrégée, un **log** décrit un événement, une **trace** relie les étapes d’une requête. La supervision détecte un symptôme ; l’observabilité combine ces signaux pour chercher sa cause.

| Indicateur | Définition | Exemple MAA et limite |
| --- | --- | --- |
| Débit | Nombre de requêtes par durée | Une hausse peut saturer l’API ; elle ne mesure pas la fraude. |
| Latence p95 | Durée sous laquelle se situent 95 % des durées observées | Définir fenêtre et population ; ne pas confondre avec la moyenne. |
| Taux d’erreur | Requêtes en erreur / requêtes observées | Préciser erreurs techniques, période et faible trafic. |
| Taux de revue | Orientations renforcées / scores valides | Révèle une hausse de charge pour les quatre enquêteurs. |
| Score moyen | Moyenne des scores d’une période | Peut changer avec la population ou le modèle. |

Prometheus collecte des séries exposées ; Grafana les visualise. Une métrique avec un identifiant de sinistre en label créerait trop de séries et diffuserait de l’information : préférer des agrégats. Les fichiers du starter sont des configurations, pas une preuve de mesure.

## Dérive : deux phénomènes distincts
**Data drift** : la distribution des entrées change. **Concept drift** : la relation entre variables et cible change. Voir un montant moyen augmenter ne prouve pas que le modèle reconnaît moins bien la fraude ; étudier les conclusions disponibles et leurs délais.

Le **PSI**, Population Stability Index, compare les proportions par classes entre référence et période récente ; il dépend du découpage et des effectifs. Le test **KS**, Kolmogorov-Smirnov, compare des distributions cumulées ; sa significativité dépend aussi de la taille des échantillons. Aucun seuil universel ne décide seul d’un réentraînement.

Entrées : référence, données récentes et versions ; sorties : diagnostic expliqué et action proposée. Le [lot L8](../parcours/l8-monitoring.md) et son [protocole](../verifications/l2-plus.md#l8-monitoring) décrivent la cible janvier 2026 et les contrôles futurs.

## Réentraînement et FinOps
Un **challenger** est un candidat évalué face au **champion** actuellement retenu. Le shadow permet une comparaison parallèle sans effet sur la décision ; le canary expose une fraction contrôlée après approbation. Prévoir retour arrière et critères métier autant que techniques.

FinOps confronte coût et valeur : coût par requête, volume, matériel, exploitation et relecture humaine. Pour le RAG local 1,5B, un nombre de paramètres n’est ni un prix ni une mesure de qualité. Langfuse est une option d’observation des appels LLM, sans autoriser la copie de contenus sensibles.

Sources : [Prometheus](https://prometheus.io/docs/introduction/overview/), [Grafana](https://grafana.com/docs/grafana/latest/), [KS dans SciPy](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ks_2samp.html).
