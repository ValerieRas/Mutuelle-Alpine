---
title: Comprendre le projet MAA
---
La **Mutuelle Alpine Assurances (MAA)** est une assurance fictive auto et habitation. Le système cible doit aider quatre enquêteurs à choisir les dossiers à examiner. La décision d’indemnisation reste humaine : un score ne vaut ni preuve de fraude ni refus automatique.

Ce guide couvre exclusivement **L0, cadrage et installation**, et **L1, ingestion événements et batch** du travail pratique (TP). Il s’adresse à un étudiant qui découvre la chaîne, à un membre qui reprend un traitement et à l’enseignant qui cherche une preuve.

## Ce que ces deux lots construisent
L0 met en commun l’environnement, l’architecture et une définition du succès. L1 conserve les événements et les référentiels en Bronze, avec leur provenance, sans nettoyage métier. Les scores et les transformations Silver/Gold restent hors du périmètre.

```mermaid
flowchart LR
  A["Sources du kit"] --> B["L0 : comprendre et préparer"]
  B --> C["L1 : événements Kafka et CSV batch"]
  C --> D["Bronze : brut et provenance"]
  D -. "Consommateurs futurs, hors périmètre" .-> E["Analyse et décision humaine"]
```

## Choisir son parcours
- **Découvrir** : [sources](l0-cadrage/donnees.md), [architecture](l0-cadrage/architecture.md), puis [concepts](concepts/modes-ingestion.md).
- **Exécuter** : suivre [L0](l0-cadrage/organisation.md), puis [L1](l1-ingestion/vue-ensemble.md), dans l’ordre du menu.
- **Évaluer** : consulter la [synthèse et ses preuves](synthese.md), puis les [tests](l1-ingestion/validation.md).
- **Contribuer** : lire les [responsabilités](organisation/responsabilites.md) et le [fonctionnement Git](organisation/git-suivi.md).

## Lire les états
| État | Sens dans ce guide |
| --- | --- |
| Vérifié | Un contrôle identifié a réussi ; sa date et sa portée sont indiquées. |
| Implémenté non testé | Le mécanisme est dans le code, mais son exécution réelle n’a pas été confirmée pendant cet audit. |
| À faire | Action ou décision restant explicitement à réaliser. |
| Inconnu | Aucune preuve suffisante disponible. |

Une exigence du sujet n’est pas une réalisation. Une proposition n’est pas une affectation. Un résultat historique n’est pas un nouveau test.

Les numéros du menu désignent les étapes de ce guide, pas les numéros d’exercice du PDF du cours. Les rôles R, A, C et I sont définis dans la [matrice RACI proposée](organisation/responsabilites.md) ; leurs titulaires restent à confirmer par l’équipe.

## Limites de l’audit
Audit du **2 décembre 2026**, branche `docs`, créée depuis `origin/main` au commit `56d009a`. Le cahier de TP référencé par le dépôt n’a pas pu être lu via les accès disponibles ; les exigences L0/L1 fournies dans la demande servent de consigne. Les [sources](sources.md) permettent à l’équipe de confronter ce guide au PDF du cours.

Les données sont synthétiques, mais doivent être protégées comme de vraies données personnelles. Ce site ne copie aucune ligne individuelle. Ne transmettre aucune ligne de `bronze.assures` ou `bronze.enquetes` à un service d’intelligence artificielle (IA) externe.
