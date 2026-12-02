---
title: L8 · Supervision, dérive et réentraînement
---
**À venir.** Des fichiers Prometheus, alertes et Grafana existent ; [monitoring/drift.py](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/monitoring/drift.py) est un TODO et le simulateur de trafic est absent. Une configuration ne prouve aucune métrique collectée.

## Quoi et pourquoi ?
La supervision observe l’état du service. L’observabilité relie mesures, journaux et traces pour comprendre ses causes. Un modèle peut répondre vite tout en orientant trop de dossiers vers les quatre enquêteurs. Le lot suit donc à la fois technique et métier.

Les [concepts d’observabilité](../concepts/observabilite.md) définissent débit, p95, erreurs, PSI et KS. La dérive des variables n’est pas à elle seule une preuve de perte de performance.

## Boucle cible
```mermaid
flowchart TD
 A["API et journaux à produire"] -.-> P["Prometheus : séries de métriques"]
 P -.-> G["Grafana : visualisation"]
 J["Janvier 2026 et référence"] -.-> D["Diagnostic de dérive : PSI, KS, scores"]
 D -.-> G
 P -.-> H["Alertes puis analyse humaine"]
 H -.-> C["Challenger évalué face au champion"]
 C -.-> S["Shadow puis canary après approbation"]
```
Ce cycle n’est pas déployé. **Shadow** : le candidat calcule en parallèle sans déterminer l’orientation. **Canary** : une fraction contrôlée reçoit la nouvelle version, avec mesures et retour arrière.

## Mettre en place ensuite
Entrées : prédictions versionnées, métriques et lot `sinistres_events_2026_01.jsonl` de 800 événements. Traitement : comparer une référence, expliquer les changements et vérifier les conséquences métier. Sorties : tableaux de bord, au moins **trois alertes dont une métier**, rapport de dérive et politique de réentraînement (cahier p. 6).

`monitoring/alerts.yml` comporte déjà des expressions : p95 au-dessus de 250 ms, taux d’erreur au-dessus de 2 %, taux de revue au-dessus de 15 %, PSI au-dessus de 0,25. Ce sont des valeurs du fichier fourni, **pas des seuils métier validés**. Vérifier la disponibilité des séries, les dénominateurs et l’effet d’un faible trafic avant de les retenir.

## Choix, contrôles et limites
Prometheus collecte des séries ; Grafana les présente. Les [commandes prévues L8](../verifications/l2-plus.md#l8-monitoring) comprennent les services et le futur script de dérive. Ne pas exécuter `make traffic` pour simplement vérifier : il ingère le lot réservé et appelle un simulateur absent.

Une politique de réentraînement définit déclencheur, fenêtre, qualité et labels nécessaires, comparaison champion/challenger, approbateur et retour arrière. Une alerte ne doit pas promouvoir automatiquement un modèle. Prévoir un budget de revue humain.

Option du cahier : Langfuse pour les traces du RAG. **FinOps** relie coût et valeur : mesurer coût énergétique/infrastructure et coût humain par requête d’un modèle local 1,5B avant comparaison à une API propriétaire ; ne pas affirmer que le local est gratuit. R : exploitation/ML ; A : métier pour les actions ; C : conformité, à nommer. L8 dépend de [L7](l7-api.md) et nourrit [L9](l9-ethique.md).
