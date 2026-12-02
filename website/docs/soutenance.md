---
title: Synthèse pour la soutenance
---
Le cahier p. 6–7 prévoit **20 minutes de présentation et démonstration**, puis **15 minutes de questions individuelles**. Les trois membres doivent pouvoir expliquer les fichiers livrés. Le dépôt et ses preuves font foi ; les pages futures de ce manuel ne sont pas des réalisations techniques.

## Raconter la chaîne avec une preuve par étape
| Question | Ce que l’on doit pouvoir expliquer | Preuve à préparer |
| --- | --- | --- |
| Pourquoi ce projet ? | Aider quatre enquêteurs ; décision humaine et objectifs métier | Architecture, succès et capacité réellement mesurée. |
| Qu’a-t-on reçu ? | Kafka, batch, brut, provenance et rejeu | Topic, 12 080 événements et reprise sans ajout. |
| Quel grain ? | Un fait par sinistre valide, dimensions et rejets | Modèle en étoile, tests, cibles L2 si effectivement atteintes. |
| Qui en répond ? | Owner, steward, ingénierie, conformité, consommateurs | Catalogue, RACI validé, contrat qui détecte une rupture. |
| Pourquoi ce modèle ? | Comparaison, labels biaisés, seuil compatible avec les revues | Runs MLflow, version retenue, métriques et protocole. |
| Que répond l’assistant ? | Passages autorisés, citations et abstention | Dix questions et cas d’accès refusé. |
| Comment exploiter ? | API, provenance, métriques et réaction aux dérives | Requête autorisée, trace/version, tableau de bord et alertes. |
| Quels risques restent ? | Explications, écarts entre groupes, confidentialité et recours | SHAP, Fairlearn, atténuation et rapport d’éthique argumenté. |

## Avec l’avancement actuel
L0 et L1 sont déclarés réalisés, L2 en cours, L3–L9 à venir, bonus optionnel/non commencé. Présenter les preuves historiques L1 comme historiques et préparer une vérification manuelle récente sur le poste de démonstration. Ne pas simuler un modèle, une API ou un tableau opérationnel pour combler les lots futurs.

## Préparer une démonstration fiable
Suivre les [procédures manuelles](verifications/l0-l1.md) dans une base de vérification distincte ; relever versions, sources et limites. Ne pas relancer le producteur pour démontrer seulement une reprise. Masquer les données et chemins identifiants dans les captures et prévoir un support d’agrégats si le broker du jour est indisponible.

Pour les lots futurs, suivre la [liste de contrôles prévus](verifications/l2-plus.md) seulement après leur implémentation. Une démonstration doit distinguer une cible, un gabarit et un traitement exécuté.

## Avant la remise finale
Le cahier demande le lien du dépôt et le tag `v1.0` la veille du J4 avant 23 h 59 ; la date de J4 reste à confirmer dans le calendrier du cours. Préparer README reproductible, gouvernance, pipelines et CI, modèle versionné et API, supervision/dérive, rapport d’éthique de 8 à 12 pages et journal IA complet avec bilan. Il demande au moins dix usages documentés : consigner les usages réels, jamais des entrées fabriquées.

Réviser notamment : ordre écriture/commit, doublon technique contre doublon métier, fan-out, biais des labels, fuite temporelle, accès RAG, choix du seuil et portée de l’intervention humaine.
