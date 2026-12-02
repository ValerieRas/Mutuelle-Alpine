---
title: Synthèse L0/L1 et checklist finale
---
La lecture du code et les contrôles du **2 décembre 2026** portent sur la base `56d009a`. Une case cochée indique seulement la preuve décrite. Une case vide peut avoir un code présent mais aucune vérification effective aujourd’hui.

**Archive des résultats de la première intervention.** Aucun de ces contrôles n’a été relancé pendant l’extension du site à L0–L9. L’[avancement actuel](avancement.md) est une déclaration séparée ; les [procédures manuelles](verifications/l0-l1.md) sont à exécuter par l’équipe.

## Preuves et limites
| Contrôle | État du jour | Preuve et portée |
| --- | --- | --- |
| Consignes et livrables L0 | Vérifié | README, contexte, AGENTS, architecture, dix lignes de succès et journal lus. |
| Six fichiers sources | Vérifié | Présence et volumes : 4 000, 4 909, 120 et 2 841 lignes CSV ; 12 080 et 800 lignes JSONL. |
| Python et ingestion | Vérifié | Python 3.11.9 ; 14 tests passent en 71,59 s. |
| Fichier événements et rejeu | Vérifié | Test complet : 12 080 lignes, 12 000 contenus distincts, lignes et dates inchangées au rejeu. |
| Transactions, signaux et offsets | Vérifié en simulation | Rollback, panne après écriture, commit partiel, perte d’attribution et arrêt ; pas une preuve de broker réel. |
| Référentiels | Vérifié sur jeux de test et kit | Quatre tests ; toutes les valeurs CSV du kit comparées localement, zéro ajout au rejeu et suivi des versions inchangé. |
| Docker / topic / Kafka réel | Implémenté non testé aujourd’hui | Moteur Docker Linux inaccessible même hors bac à sable. Aucun producteur lancé. |
| Protection de main et PR obligatoire | Inconnu | Pas de lecture des règles GitHub. Les PR historiques ne suffisent pas. |
| Rôles, capacité des enquêteurs, seuils | À faire | Noms d’équipe connus ; rôles et mesures métier non validés. |
| Lecture du cahier PDF | Non effectuée | Accès au contenu échoué ; exigences fournies par la demande utilisées. |
| CI et publication | Absentes de cette livraison | Aucun workflow automatique ni publication ajouté. |

## Contrôle local supplémentaire reproductible
Depuis la racine, avec les bibliothèques L1 installées :
```powershell
.\.venv\Scripts\python.exe website/scripts/check-l1-local.py
```
Ce script documentaire a réussi le 2 décembre. Il compte les sources, charge les quatre CSV du kit dans une base temporaire, compare localement toutes les valeurs puis rejoue le batch. Il n’affiche que les volumes et statuts ; aucune base existante n’est modifiée. Le fichier réservé au L8 est seulement compté, jamais ingéré. Consulter `docs/site-documentaire-l0-l1.md` pour le bilan de cette livraison.

## Preuves historiques distinctes
[docs/piste-ia-consommateur.md](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/docs/piste-ia-consommateur.md), intégré par la PR #6, rapporte : 12 080 ajouts à la première lecture, zéro message à la reprise normale et 12 080 relectures pour zéro ajout au rejeu forcé. Les dates ont été comparées ; offsets suivants rapportés : 3 927, 4 076 et 4 077.

Le fichier local préexistant `docs/validation-l1.md` rapporte aussi des contrôles du 20 novembre. Il est resté non suivi et inchangé pendant cette tâche. Aucun de ces textes n’est présenté comme un contrôle Kafka effectué aujourd’hui.

## Checklist L0
- [x] Lire le dépôt, les consignes et les livrables existants.
- [ ] Confirmer dans GitHub la protection de main et la PR obligatoire.
- [x] Vérifier un Python utilisable et les dépendances nécessaires aux tests L1.
- [ ] Refaire l’installation complète sur un poste neuf si une preuve est demandée.
- [x] Constater la présence des six sources.
- [ ] Démarrer Kafka et vérifier le broker sur le poste de démonstration.
- [x] Identifier le livrable d’architecture cible et distinguer cible/exécution.
- [x] Vérifier les dix lignes de définition du succès et l’existence du journal IA.
- [ ] Mesurer la capacité des quatre enquêteurs et valider les objectifs métier.

## Checklist L1
- [ ] Décrire le topic réel : trois partitions avec leaders disponibles.
- [x] Expliquer la clé réelle id_sinistre et l’ordre par partition.
- [ ] Vérifier une publication initiale sans republication accidentelle.
- [x] Vérifier le schéma commun fichier/Kafka dans le code.
- [x] Exercer fichier complet, rejeu et scénarios de panne par les tests.
- [x] Vérifier l’écriture avant confirmation d’offsets dans le code et les simulations.
- [ ] Reproduire sur broker réel : 12 080 lignes, reprise sans ajout, rejeu forcé sans ajout.
- [x] Exercer valeurs brutes, snapshots, rollback et rejeu du batch dans les tests.
- [ ] Faire valider les preuves du kit et les limites par un autre membre.
- [ ] Attribuer et approuver la matrice RACI et les tickets.

## Clôturer la documentation
Faire relire le site et le journal ; suivre le bilan local pour compilation, liens et reproductibilité. Les contrôles techniques du site ne valident pas les affirmations métier. Aucun traitement Silver, Gold ou L8 n’est implémenté ici.

Besoin d’un terme ? Voir le [glossaire](glossaire.md). Pour reprendre les commandes, voir [L1](l1-ingestion/vue-ensemble.md).
