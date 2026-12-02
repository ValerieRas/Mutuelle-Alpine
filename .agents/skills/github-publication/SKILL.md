---
name: github-publication
description: Préparer, créer ou mettre à jour une pull request GitHub du projet MAA. Vérifier le dépôt, l’issue, les branches, le diff approuvé, la description et le résultat publié. Distinguer une livraison de la seule modification d’une description.
---

# Publication GitHub

## Entrées et validation

Confirmer le dépôt, le périmètre, la branche source et la cible, les issues, les changements et les contrôles applicables. Se servir de l’accès GitHub disponible pour vérifier les informations distantes.

Appliquer la [validation humaine d’AGENTS.md](../../../AGENTS.md#validation-humaine) avant tout commit ou push. L’accord porte sur la version du diff relue par le membre.

## Livraison complète

1. Identifier la branche de travail. Réutiliser la branche de l’issue si elle existe. Si la tâche prévoit de créer une branche, privilégier la rubrique **Development** de l’issue. Sinon, respecter le nommage `feature/<sujet>`, `hotfix/<sujet>` ou `release/<version>`. Respecter les branches de base existantes et ne créer ni renommer une branche hors du périmètre convenu. Lorsque nécessaire et autorisé, relier la branche existante au ticket.
2. Vérifier le dépôt et le numéro des issues traitées. Dans la description, utiliser `Closes #123` pour une issue entièrement livrée et `Refs #123` pour une livraison partielle ou une référence de contexte. Pour un autre dépôt, qualifier la référence, par exemple `Refs propriétaire/dépôt#123`.
3. Vérifier le diff par rapport à la cible, les fichiers concernés et les contrôles pertinents. Préparer un titre et une description qui expliquent le contexte, les changements, les vérifications, les commandes de reprise et le résultat attendu. Signaler les contrôles en attente ou en échec. Ajouter le lien de la fiche si elle fait partie de la livraison. Présenter l’ensemble pour relecture.
4. Après l’accord, committer et pousser uniquement les changements approuvés qui restent locaux. Vérifier s’il existe déjà une PR ouverte pour le même dépôt, la même branche source et la même cible. La réutiliser si elle existe, sinon ouvrir la PR si la branche contient un diff. La fusion relève d’une décision distincte.
5. Relire le résultat sur GitHub. Vérifier l’URL, la source, la cible, le commit de tête, le diff, la description, l’accès depuis le ticket et l’état des contrôles. Signaler tout écart avant de poursuivre. Si la publication semble avoir échoué, relire l’état distant avant de réessayer pour éviter les doublons.
6. Après ce contrôle, lancer [Passation](../handoff/SKILL.md) dans le périmètre de la livraison et compléter le [Journal IA](../ai-usage-log/SKILL.md) avec le lien confirmé lorsque demandé par les règles du projet. Les mises à jour de fichiers qui en résultent suivent leur propre relecture avant commit ou push.

## Description uniquement

Identifier la PR existante et préparer le texte demandé à partir de son diff. Si la demande autorise sa mise à jour, modifier uniquement le corps de la PR, puis le relire sur GitHub. Préserver le titre, les branches, les autres métadonnées et les fichiers du dépôt, dont la fiche et le journal. Ce cas se termine avec la vérification de la description publiée.

## Résultat attendu

Le lien de la PR, son état et le résultat des vérifications. Si l’accord humain est encore attendu, remettre le diff, les contrôles et la description préparée pour sa relecture.

**Exemple MAA.** Une PR qui livre uniquement les trois skills de l’issue nº 8 porte `Refs #8`. La publication se fait après validation du diff. La procédure de description uniquement s’applique si l’équipe demande de compléter le corps d’une PR existante.
