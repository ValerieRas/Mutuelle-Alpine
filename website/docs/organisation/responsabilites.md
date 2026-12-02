---
title: Qui réalise, qui valide ?
---
Le README identifie **BADIN-LÉGER Maxence, RASOLOFOARISON Valérie et Hammadi Sabrina**. Le journal rapporte des contributions précises ; ni ces contributions ni les auteurs de commits ne suffisent à affecter durablement un rôle métier ou un lot.

Les rôles suivants sont une **proposition à attribuer par l’équipe**. Aucun membre n’est désigné DPO ou propriétaire métier dans les informations consultées.

## Matrice RACI proposée
**R** : responsable de la réalisation. **A** : responsable de l’approbation finale, un seul par activité. **C** : contributeur consulté avant décision. **I** : personne informée du résultat. Un contributeur C ne remplace ni R ni A.

| Activité | Propriétaire métier [à nommer] | Ingénierie data [à nommer] | Conformité / DPO [à nommer] | Consommateurs / relecteur [à nommer] |
| --- | --- | --- | --- | --- |
| Définition du succès et capacité | A/R | C | C | C |
| Installer et tester l’ingestion | I | R | C | A |
| Valider le sens et la fraîcheur des données | A | R | C | C |
| Examiner accès, copies et conservation | A | R | C | I |
| Vérifier les preuves techniques L1 | I | R | C | A |
| Documenter et relire le site | C | R | C | A |

Dans ce projet à trois, plusieurs rôles peuvent être portés par un même membre. Pour une PR, rechercher une relecture par une autre personne. Les responsabilités de conformité ci-dessus ne constituent pas une nomination réglementaire.

## Tableau de suivi à compléter
| Travail | Réalisation | Validation | État connu et preuve |
| --- | --- | --- | --- |
| Protection de main | [à nommer] | [à nommer] | Inconnu ; réglage distant à contrôler. |
| Environnement L0 | [à nommer] | [à nommer] | Python/tests vérifiés le 2 décembre ; Docker indisponible. |
| Architecture et succès | [à nommer] | [à nommer] | Livrables présents ; mesures métier à définir. |
| Topic et publication | [à nommer] | [à nommer] | Preuves historiques ; pas de contrôle broker aujourd’hui. |
| Consommation et batch | [à nommer] | [à nommer] | Code présent, 14 tests passent ; voir synthèse pour portée. |
| Documentation Docusaurus | Assistance Codex ; auteur demandeur à confirmer | [relecteur à nommer] | Version locale à relire ; bilan dans docs/site-documentaire-l0-l1.md. |

Les tickets accessibles n’ont pas été inventoriés dans cette session. Ces lignes ne sont donc pas des affectations GitHub existantes. Créer ou relier de vraies issues lors de la prochaine réunion. Chaque membre doit pouvoir expliquer la clé, l’ordre écriture/commit et le rejeu. Suite : [Git et décisions](git-suivi.md).
