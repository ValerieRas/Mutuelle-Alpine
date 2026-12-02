---
name: ai-usage-log
description: Renseigner le journal IA MAA lors d’un usage significatif ou d’une relance. Consigner la demande, les corrections, les contrôles, les durées et le lien GitHub quand la publication et le journal font partie du périmètre.
---

# Journal IA

## Entrées et périmètre

Ouvrir le [journal et son format d’entrée](../../../docs/USAGE-IA.TXT). Relever le membre, le lot ou l’issue, la demande, les résultats, les décisions et les durées disponibles. Si une demande porte uniquement sur la description d’une PR, appliquer [Publication GitHub](../github-publication/SKILL.md) sans modifier le journal.

## Consigner l’usage

1. Pour un nouvel objectif, utiliser le prochain ID. Pour un aller-retour sur le même sujet, ajouter une `RELANCE n` à l’entrée existante, y compris pour une question de compréhension. Noter la question, la réponse ou la correction et les durées de l’itération.
2. Renseigner les champs du format actuel. Décrire ce qui a été effectivement relu, testé ou corrigé, et par qui. Consigner les refus ou corrections réels. Tant que le membre n’a pas décidé, indiquer que la relecture est en attente. Après sa décision, reprendre le statut du modèle et conserver l’historique. Si le journal ne peut pas être édité, remettre au membre l’entrée à reporter.
3. À la confirmation d’une PR, ajouter son numéro et son lien au résultat de l’entrée concernée. Conserver la même référence lors d’une mise à jour. Présenter cette modification en relecture avant tout commit ou push. Le journal reste local si cette publication n’est pas approuvée.

## Chiffrer les durées

- Séparer l’attente de la réponse, la lecture du chat, la relecture dans l’éditeur (prose, code, SQL et configuration), les vérifications humaines et le temps estimé sans IA. Préciser si chaque valeur est mesurée, fournie par le membre ou estimée. Indiquer l’intervalle exact si le délai observé est partiel, ou « non mesuré » si aucun relevé n’est exploitable.
- Quand une durée manque, proposer au membre de la fournir ou de demander une estimation. Sur demande d’estimation, compter la prose à 200 mots par minute et le code à 20 lignes utiles par minute, avec arrondi de chaque lecture aux 10 secondes supérieures. Compter une seule fois les passages identiques vus dans le chat et l’éditeur. Estimer séparément le temps de formulation, de vérification et de travail sans IA, avec les hypothèses.
- Comparer le temps sans IA à la somme du temps humain avec IA et de la part de l’attente qui ne chevauche pas un autre travail. En l’absence d’information sur le chevauchement, compter l’attente et expliciter l’hypothèse. Si le délai reste incomplet, donner seulement l’écart de temps actif lorsqu’il est calculable et laisser le gain total à chiffrer. Conserver dans l’historique les précisions apportées ensuite.

## Résultat attendu

Une entrée traçable avec chaque itération et des durées interprétables. Le numéro et le lien de PR apparaissent après confirmation lorsque le journal fait partie du périmètre.

**Exemple MAA.** L’explication de `ml_features_sinistres` est une relance sur la table de features L2. Si Sabrina communique 10 minutes de lecture et de compréhension, les inscrire comme durée estimée par Sabrina. Le délai de réponse et le temps sans IA restent à renseigner selon les informations disponibles.
