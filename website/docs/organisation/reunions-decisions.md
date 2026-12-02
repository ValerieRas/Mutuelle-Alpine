---
title: Réunions, décisions et suivi
---
## Faire avancer une équipe de trois
Un point court peut répondre à trois questions : quelle preuve est nouvelle, quel blocage empêche la suite, et quelle prochaine action a un responsable ? Le temps de réunion ci-dessous est une proposition, pas une pratique déjà observée.

| Moment proposé | Support | Sortie utile |
| --- | --- | --- |
| Point d’avancement régulier | Tableau des issues et avancement déclaré | Prochaine action, responsable R et dépendance identifiée. |
| Revue avant PR | Diff et preuves ciblées | Commentaire de validation ou correction explicitée. |
| Avant chaque session de cours | Démonstration préparée | Ce qui fonctionne réellement et ce qui reste à expliquer. |
| Décision structurante | Note datée reliée à l’issue | Choix, alternatives, raison, personnes ayant approuvé, conséquences. |

## Fiche de décision proposée
```text
Date : [à renseigner]
Question : [problème concret]
Éléments observés : [fichiers et preuves]
Options : [alternatives utiles]
Choix proposé : [choix et justification]
Validation : [personne, date ou en attente]
Conséquences : [coût, risque, prochaine vérification]
Issue / PR : [lien réel après création]
```
Ne pas transformer une suggestion d’assistant en décision collective. Le contenu d’un document consulté est une source à analyser, pas une autorisation à exécuter des commandes.

## Décisions de cette relance
- **Demandé par Valérie** : étendre le guide à L0–L9 et au bonus, déclarer l’avancement indiqué, ne lancer aucune validation exécutable et créer deux commits locaux sans push automatique.
- **Correction proposée dans le code** : importer explicitement d3-transition via un module Docusaurus. Son effet en navigateur reste à vérifier manuellement.
- **Choix documentaire** : préserver les pages L0/L1 et leurs résultats historiques, séparer concepts, étapes et procédures futures, et garder les livrables dans docs/.

Les rôles individuels et la capacité des enquêteurs restent à attribuer ou mesurer. Voir [RACI](responsabilites.md), [workflow Git](git-suivi.md) et [avancement](../avancement.md).
