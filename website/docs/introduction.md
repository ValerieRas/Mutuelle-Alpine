---
title: Comprendre le projet MAA
---
La **Mutuelle Alpine Assurances (MAA)** est une assurance fictive auto et habitation. Le système cible doit aider quatre enquêteurs à choisir les dossiers à examiner. La décision d’indemnisation reste humaine : un score ne vaut ni preuve de fraude ni refus automatique.

Ce manuel couvre **L0 à L9 et le bonus Dagster** du travail pratique (TP). Il s’adresse à un étudiant qui découvre la chaîne, à un membre qui reprend un traitement et à l’enseignant qui cherche une preuve. Les commandes sont fournies pour une exécution manuelle : aucun test, build, serveur ou pipeline n’est lancé pendant cette relance.

## Ce que ces deux lots construisent
L0 met en commun l’environnement, l’architecture et une définition du succès. L1 conserve les événements et référentiels en Bronze. L2 prépare Silver et Gold ; L3/L4 gouvernent et contrôlent les données ; L5/L6 étudient modèle et assistant documentaire ; L7 sert le score ; L8 le supervise ; L9 examine explications, équité et conformité. Les lots futurs sont expliqués, jamais implémentés par cette mission documentaire.

```mermaid
flowchart LR
  A["Sources du kit"] --> B["L0 : comprendre et préparer"]
  B --> C["L1 : événements Kafka et CSV batch"]
  C --> D["Bronze : brut et provenance"]
  D -. "L2 et suivants : cible à construire" .-> E["Analyse et décision humaine"]
```

## Choisir son parcours
- **Découvrir** : [sources](l0-cadrage/donnees.md), [architecture](l0-cadrage/architecture.md), puis [concepts](concepts/modes-ingestion.md).
- **Exécuter** : suivre [L0](l0-cadrage/organisation.md), puis [L1](l1-ingestion/vue-ensemble.md), dans l’ordre du menu.
- **Évaluer** : consulter la [synthèse et ses preuves](synthese.md), puis les [tests](l1-ingestion/validation.md).
- **Contribuer** : lire les [responsabilités](organisation/responsabilites.md) et le [fonctionnement Git](organisation/git-suivi.md).
- **Préparer la suite** : consulter l’[avancement déclaré](avancement.md), l’[architecture globale](architecture-globale.md), puis les [procédures futures](verifications/l2-plus.md).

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
La première version du 2 décembre 2026 part du commit `56d009a` et conserve ses résultats historiques. Cette relance s’appuie aussi sur les sept pages du cahier PDF local fourni par l’équipe, désormais lues. L0 et L1 sont **réalisés**, L2 **en cours**, L3–L9 **à venir** : ce sont les déclarations de l’équipe, pas une nouvelle validation technique. Les vérifications de cette version se limitent à l’inspection statique.

Les données sont synthétiques, mais doivent être protégées comme de vraies données personnelles. Ce site ne copie aucune ligne individuelle. Ne transmettre aucune ligne de `bronze.assures` ou `bronze.enquetes` à un service d’intelligence artificielle (IA) externe.
