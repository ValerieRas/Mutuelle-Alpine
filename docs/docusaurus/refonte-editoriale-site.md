# Refonte éditoriale du parcours TP

Valérie, 2 décembre 2026. Travail local sur la branche `docs`, à partir de `2442edf`. L’équipe a confirmé travailler à distance. Aucun test, build, serveur, pipeline ou service Docker n’est lancé. Aucun commit ni push n’est effectué pour cette relance ; les changements restent disponibles pour relecture.

## Un cours pratique plutôt qu’un rapport de site

Le menu contient désormais quatorze entrées plates : Accueil, Vue d’ensemble du TP, L0 à L9, Bonus Dagster et Glossaire. Il correspond à une page d’accueil et treize documents Markdown, avec une seule page par lot. Les titres de niveaux 2 et 3 alimentent le sommaire de page ; aucune catégorie imbriquée ne subsiste.

Les pages sont rédigées à la première personne du pluriel, dans l’ordre des tâches du cahier. Concepts, raisons, fichiers, mécanismes, exemples construits, commandes manuelles et résultats attendus sont expliqués à proximité de l’étape concernée. Les formulations futures sont conservées pour les lots à venir ; aucune mesure ou décision passée n’est inventée.

L0/L1 restent déclarés réalisés, L2 en cours et L3–L9 à venir, avec une mention discrète par lot plutôt qu’un tableau d’avancement. Le contenu L2 est corrigé : les modèles sont maintenant présents sur la branche, contrairement aux pages précédentes qui les décrivaient encore comme un TODO. Les 13 modèles et 37 tests sont cités comme preuves antérieures consignées dans docs/reflexion-l2.md, sans nouvelle exécution.

## Correspondance des contenus migrés

| Ancien ensemble | Destination et contenu conservé |
| --- | --- |
| Introduction, architecture globale, avancement, soutenance | introduction.md : contexte, architecture cible, parcours, limites et remise ; avancement réduit à une phrase. |
| Six pages L0, outils/reproductibilité et Git | l0-cadrage.md : les cinq tâches du cahier, venv, sources, conteneurs, workflow et succès. |
| Sept pages L1, modes d’ingestion, fiabilité et contrôles L1 | l1-ingestion.md : topic, producteur, clé, offsets, Bronze, batch, rejeu, plan B et dépannage au fil des étapes. |
| L2, architectures de données et théorie dbt | l2-modelisation.md : couches, sources, Silver, étoile, grain, fan-out, variables, build et réflexion KISS. |
| L3, gouvernance/Data Mesh et RACI | l3-gouvernance.md : catalogue, lignée, contrat, principes et responsabilités à attribuer. |
| L4 et qualité/tests | l4-qualite.md : dbt, GX, revue locale, évaluation et CI. |
| L5 et ML/MLOps | l5-modele.md : apprentissage, métriques, seuil, MLflow et biais des labels. |
| L6 et LLM/RAG | l6-rag.md : découpage, vecteurs, droits, similarité temporelle et dix questions. |
| L7 et contrôles API | l7-api.md : routes, traces, Docker, tests et alternatives de serving. |
| L8 et observabilité | l8-monitoring.md : tableaux, alertes, drift, réentraînement et coût. |
| L9 et IA responsable | l9-ethique.md : SHAP, équité, atténuation, confidentialité, cadre et recours. |
| Bonus | bonus-dagster.md : assets, dépendances, planification et blocage. |
| Maintenance, diagnostic Mermaid et fonctionnement du site | website/README.md, hors du contenu servi et du menu. |
| Glossaire | glossaire.md : définitions courtes avec liens vers les explications dans les lots. |

Les 44 anciennes pages devenues redondantes ou hors sujet sont retirées après migration. Les deux pages communes, introduction et glossaire, sont réécrites ; onze pages de lot à la racine remplacent les sous-pages. Les anciennes versions restent disponibles dans Git. Aucun livrable officiel docs/architecture.md, docs/succes.md ou journal n’est supprimé.

## Schémas et lecture

Quatorze blocs Mermaid se trouvent au plus près des mécanismes : architecture globale ; flux Kafka ; ordre écriture/commit ; batch/CDC/streaming ; Medallion ; étoile ; lignée ; qualité ; apprentissage/MLflow ; RAG ; API ; monitoring/réentraînement ; décision et supervision humaines ; Dagster. Ils sont relus dans les sources, pas rendus dans un navigateur. Les architectures futures utilisent des liens pointillés et sont expliquées comme des cibles.

L’accueil devient court et centré sur le projet ; le tableau des statuts disparaît. Le fond clair, la typographie, les marges, la largeur de lecture et les tableaux défilants sont conservés. Le sommaire est configuré pour deux niveaux utiles, sans multiplier les titres.

## Journal et préservation

Le journal contenait déjà des marqueurs de conflit versionnés et deux entrées 009. Les marqueurs sont retirés sans perdre les deux historiques. L’entrée de la précédente extension du site est renumérotée 020, en gardant son ancien identifiant et les correspondances historiques. La présente correction éditoriale complète cette entrée, conformément à la règle « un sujet, ses aller-retours » d’AGENTS.md. Les autres usages et leurs durées ne sont pas réécrits.

Les informations de passation sont dans docs/suivi/suivi-equipe-documentation.md, en dehors du site. Les pipelines, données, scripts Python, modèles dbt, dépendances, AGENTS.md et CONTEXTE.md ne sont pas modifiés.

## Inspection et limites

Lecture de README et AGENTS actuels, des pages/menu/configurations, des fichiers L2 réellement intégrés et des pages des lots dans le PDF local. Relecture textuelle des liens et ancres, du menu et des modifications. Le contrôleur documentaire est adapté au lien Accueil, sans l’exécuter. Son expression de repérage des liens de code n’impose plus l’ancien commit 56d009a.

Les anciens chemins de sous-pages ne sont pas conservés comme redirections : les favoris ou liens provenant d’autres supports devront être actualisés. Le rendu mobile, les diagrammes, les interactions Mermaid, les liens HTML construits, l’accès aux liens externes et la compilation restent à vérifier manuellement. Aucun résultat de l’ancien site ne vaut validation de cette refonte.

L’inspection finale retrouve les treize documents attendus et les quatorze entrées plates. Les recherches textuelles ne montrent plus d’information de maintenance Docusaurus/npm ou de lien vers les anciennes rubriques dans les pages pédagogiques. Les ancres utilisées par le glossaire correspondent aux sections explicites des lots. git diff --check ne signale pas d’erreur d’espacement. Aucun diff n’apparaît sur ingestion, dbt, tests, données, requirements, Makefile, Compose, AGENTS, CONTEXTE, package.json, lockfile ou correctif Mermaid. Ces contrôles sont une inspection de fichiers, pas une validation exécutable du site.

## Commandes que l’équipe peut lancer

Depuis website/, avec les dépendances existantes et Node.js 24 LTS recommandé :

```powershell
npm.cmd run check
npm.cmd start
```

La première commande doit contrôler pages/menu, compiler puis contrôler les liens internes sans erreur. La seconde doit servir le site sur le port 3000. Vérifier les quatorze entrées, les sommaires, les diagrammes et le survol, puis le défilement sur mobile. Pour une compilation seule : npm.cmd run build, avec production attendue de build/. Ces commandes ne sont pas exécutées par l’assistant.
