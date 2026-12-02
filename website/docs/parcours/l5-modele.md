---
title: L5 · Modèle de classification et registre
---
**À venir.** [ml/train.py](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/ml/train.py) contient une description TODO, pas un entraînement opérationnel.

## Qu’est-ce que c’est et à quoi sert-il ?
Un modèle supervisé apprend une relation entre des **features**, variables explicatives, et un **label**, conclusion connue. Il produit ici un score pour prioriser les revues. Le score n’établit pas à lui seul une fraude.

Le [chapitre machine learning et MLOps](../concepts/ml-mlops.md) définit algorithmes et métriques. MLOps organise la reproductibilité, les versions et l’exploitation du modèle, au-delà du seul apprentissage.

## Entrées, fonctionnement et sorties prévus
Entrée : `ml.ml_features_sinistres`, à produire en L2, avec variables disponibles à la date du score. Traitement : séparer train/test, comparer au moins deux algorithmes et choisir un seuil compatible avec les quatre enquêteurs. Sorties : modèle, métriques, provenance et version au registre MLflow.

```mermaid
flowchart TD
 F["Features à produire"] -.-> SPLIT["Séparation train et test sans fuite"]
 SPLIT -.-> LR["Régression logistique"]
 SPLIT -.-> GB["Gradient boosting"]
 LR -.-> E["Évaluation et seuil de revue"]
 GB -.-> E
 E -.-> M["MLflow : run, artefacts et version"]
 M -.-> C["Alias champion après validation"]
```
Tout ce flux est prévu. Un **run** MLflow trace une expérience ; un **artefact** enregistre un fichier, comme un modèle ou une courbe. L’alias `champion` désigne la version retenue, mais reste mobile : les traces de prédiction doivent conserver la version concrète.

## Pourquoi ces solutions et comment préparer le lot ?
La régression logistique fournit une base linéaire lisible. Le gradient boosting peut capter des interactions, au prix d’une complexité supérieure. Les comparer sur les mêmes données et critères, pas sur des scores issus de découpages différents.

Tracer paramètres, métriques, versions de données et code ; exclure noms, contacts et toutes les colonnes `_audit_*` de la liste d’entraînement. Ces attributs restent disponibles séparément pour [L9](l9-ethique.md). Le profil Compose `ml` prépare un serveur MLflow, sans prouver qu’un modèle y est enregistré.

## Vérifier, résultat attendu et limites
Suivre la [procédure manuelle L5](../verifications/l2-plus.md#l5-modele). Attendu : au moins deux algorithmes, PR-AUC, précision, rappel, F1, taux de revue et une version identifiable. Les cibles métier restent à mesurer ; aucune performance chiffrée n’est inventée.

La fraude est rare : l’accuracy seule peut valoriser un modèle qui ne sélectionne aucun dossier. Les labels connus proviennent des dossiers déjà enquêtés ; un label absent reste inconnu. Le modèle peut apprendre les habitudes de sélection passées. Préférer un découpage temporel argumenté et des contrôles complémentaires, sans présenter cette proposition comme un choix déjà validé.

R : ML engineer ; A : propriétaire métier pour le seuil et relecteur technique pour les preuves ; décisions distinctes, titulaires à nommer. Dépendances : [L2](l2-modelisation.md), [L4](l4-qualite.md). Suites : [RAG et similarité](l6-rag.md), puis [API](l7-api.md).
