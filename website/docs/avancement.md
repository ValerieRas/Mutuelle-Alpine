---
title: Avancement déclaré et preuves disponibles
---
L’équipe déclare l’avancement ci-dessous pour cette relance. **Réalisé** ne veut pas dire « revérifié aujourd’hui ». Aucun test, serveur, build ou pipeline n’a été exécuté pendant cette modification du site.

| Lot | Déclaration de l’équipe | Présence sur la branche docs inspectée | Preuve à compléter |
| --- | --- | --- | --- |
| L0 | Réalisé | Architecture, succès, journal et environnement documentés | Protection de main et objectifs chiffrés à confirmer. |
| L1 | Réalisé | Scripts et tests ; preuves historiques dans le dépôt | Refaire les contrôles sur le poste de démonstration. |
| L2 | En cours | Sources dbt, profils et macros ; stg_sinistres est encore select 1 as todo | Travail d’une autre branche non inspecté ; aucun build L2 revendiqué ici. |
| L3 | À venir | Catalogue vide et fiches à compléter ; profil Marquez présent | Catalogue, RACI validé, contrat et lignée réelle. |
| L4 | À venir | Six cas de revue IA décrits ; scripts GX/revue et CI absents | Contrôles automatiques et évaluation du relecteur. |
| L5 | À venir | ml/train.py est un TODO | Comparaison de modèles et version MLflow identifiable. |
| L6 | À venir | rag/index_documents.py est un TODO ; corpus présent | RAG autorisé, dix questions et étude de similarité temporelle. |
| L7 | À venir | api/main.py est un TODO ; service Compose prévu | Endpoints, Dockerfile et au moins quatre tests. |
| L8 | À venir | Configurations Prometheus/Grafana présentes ; drift.py est un TODO | Métriques réellement émises, alertes exercées, diagnostic de dérive. |
| L9 | À venir | Gabarits et explain_and_fairness.py TODO | Explications, équité, anonymisation et analyse réglementaire argumentée. |
| Dagster | Optionnel / non commencé | Aucun asset ni définition dans orchestration/ | Orchestration et blocage qualité, seulement si bonus retenu. |

Les chemins manquants cités dans le Makefile restent des **cibles prévues**, pas des programmes utilisables. Le site n’implémente aucun de ces lots. Voir les [preuves historiques L0/L1](synthese.md), les [procédures manuelles](verifications/l2-plus.md) et les [responsabilités à attribuer](organisation/responsabilites.md).
