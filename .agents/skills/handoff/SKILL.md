---
name: handoff
description: Préparer ou actualiser la fiche de passation MAA pour un lot ou une issue. Utiliser au démarrage, aux étapes significatives, à une reprise d’équipe et après vérification d’une PR quand la passation est dans le périmètre.
---

# Passation

## Entrées

Identifier le dépôt, le lot ou l’issue, la branche et l’état réellement vérifiés. Utiliser les changements, décisions, commandes et résultats disponibles. La fiche s’applique en présentiel comme à distance. Lorsque la transmission se prépare et que le format de la séance est inconnu, demander au membre si l’équipe travaille à distance pour adapter la transmission.

## Étapes

1. Rechercher la fiche dans `docs/suivi/`, par exemple `handoff-l2.md` ou `handoff-issue-8.md`. Reprendre la même fiche aux étapes suivantes. Si elle manque, utiliser le [modèle de passation](../../../docs/templates/handoff-template.md).
2. Consigner ce qui a été fait, les décisions et leurs raisons, les prérequis, les commandes avec leur répertoire de départ, les résultats attendus et les vérifications effectivement faites. Terminer par le point de reprise et les blocages éventuels. Pour un élément inconnu, préciser ce qu’il reste à vérifier. Conserver les liens vers les preuves accessibles à l’équipe.
3. Après création ou mise à jour confirmée d’une PR, ajouter son lien à la fiche existante lorsque le périmètre le permet. Avant ouverture, noter que la PR est en attente ou laisser ce champ facultatif. Pour une demande limitée à la description d’une PR, suivre [Publication GitHub](../github-publication/SKILL.md) et préserver les fichiers.
4. Pour une transmission à l’équipe, préparer un message Teams à copier. Donner le lien vers la fiche, le lot ou l’issue, le résultat contrôlé, l’étape à reprendre et le lien de la PR s’il est disponible. Laisser l’envoi à la personne qui a demandé la passation. Présenter les modifications de la fiche en relecture avant tout commit ou push.

## Résultat attendu

Une fiche qui permet de reprendre le travail en une lecture et, au moment de la transmission, un message Teams utilisable avec les liens disponibles.

**Exemple MAA.** La [fiche L2](../../../docs/suivi/handoff-l2.md) donne les commandes de reprise dbt et les résultats attendus de 11 883 faits et 117 rejets. Avant publication, consigner le résultat sur la branche testée. Après vérification d’une PR, compléter cette même fiche et préparer le message à copier.
