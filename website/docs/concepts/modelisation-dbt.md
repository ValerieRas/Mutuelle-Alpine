---
title: Modélisation, grain et dbt
---
## Une table doit avoir un sens stable
Le **grain** définit ce que représente une ligne. Pour MAA, Bronze a une ligne par position d’événement ; Gold devra avoir une ligne par sinistre valide. Une jointure est correcte seulement si elle préserve le grain attendu.

| Concept | Définition et utilité MAA | Risque à contrôler |
| --- | --- | --- |
| Parsing JSON | Extraire les champs du texte de déclaration | Un champ absent ou invalide doit recevoir une règle et un motif. |
| Typage | Convertir un texte en date, montant ou nombre | Une conversion forcée peut interrompre ou masquer des rejets. |
| Normalisation | Représenter une même valeur de façon cohérente | Ne pas transformer une catégorie inconnue en valeur valide inventée. |
| Déduplication | Choisir le représentant d’une même entité métier | Ne pas confondre deux versions légitimes avec un rejeu. |
| Quarantaine | Conserver les lignes exclues et leur motif | Supprimer les rejets ferait perdre la preuve du problème. |
| Fait | Événement mesurable au grain décidé | fct_sinistres doit compter les sinistres, pas leurs copies. |
| Dimension | Contexte descriptif d’un fait | Les clés de contrat et d’assuré n’ont pas le même sens. |
| Étoile | Un fait relié à plusieurs dimensions | La dimension doit avoir une clé unique pour la jointure choisie. |
| Fan-out | Multiplication des lignes lors d’une jointure | Plusieurs contrats d’un assuré peuvent multiplier son sinistre si l’on joint sur la mauvaise clé. |

## dbt : organiser les transformations SQL
dbt Core transforme des requêtes SQL en modèles reliés. Une **source** déclare une table externe ; un **modèle** décrit un résultat ; `ref` exprime une dépendance entre modèles ; le **staging** prépare la source et les **marts** organisent les tables métier. Les tests contrôlent des hypothèses et la documentation expose colonnes et dépendances.

Dans ce dépôt, `dbt/maa/dbt_project.yml` prévoit staging en `silver` (vues), marts en `gold` (tables) et features en `ml` (tables). `profiles.yml` cible le fichier `warehouse/maa.duckdb`. Ces configurations existent ; les transformations L2 restent à construire sur cette branche.

Entrée : tables Bronze. Traitement : SQL avec références et règles explicites. Sortie : tables/vues et artefacts de documentation. Le [parcours L2](../parcours/l2-modelisation.md) relie ces concepts aux fichiers et les [procédures](../verifications/l2-plus.md#l2-modelisation) précisent les commandes, les cibles et les erreurs.

## Vérifier le sens, pas seulement la syntaxe
Compter les clés avant/après les jointures et vérifier l’unicité prouve le grain sur les données présentes. Un build vert sans test adapté ne prouve pas cette propriété. Conserver motifs de rejet et lignée vers Bronze ; exclure les identifiants directs de Gold et ML.

Les variables prédictives doivent exister à la date du score. Les `_audit_*` servent aux comparaisons d’équité, pas à l’entraînement. Une CTE nommée aide à lire une règle ; KISS invite à éviter celles qui ne portent aucune étape utile. La séparation de responsabilités est pertinente, sans prétendre que des scripts SQL appliquent à eux seuls tout SOLID.

Sources complémentaires : [modèles dbt](https://docs.getdbt.com/docs/build/sql-models) et [tests de données](https://docs.getdbt.com/docs/build/data-tests).
