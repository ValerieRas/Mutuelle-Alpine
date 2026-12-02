# L3 — Gouvernance et traçabilité

## Périmètre

Ce document couvre le catalogue, les responsabilités, les accès, la minimisation, la rétention, la lignée et le contrôle de rupture de schéma du pipeline MAA. Il ne prétend pas terminer L4 à L9.

## RACI

| Activité | Direction Indemnisation | Direction Clients / Produits | Cellule Anti-Fraude | Équipe Data | DPO |
|---|---|---|---|---|---|
| Définir la finalité et le seuil de revue | A/R | C | C | C | C |
| Recevoir et conserver les sources Bronze | A | C | C | R | C |
| Valider le catalogue et les classifications | A | R | R | R | C |
| Maintenir les modèles dbt et la lignée | C | C | C | A/R | I |
| Autoriser l'accès aux données C4 | A | R | R | C | C |
| Gérer les droits et demandes RGPD | C | C | C | I | A/R |
| Examiner un dossier signalé | A/R | I | R | I | I |
| Décider une indemnisation ou un refus | A/R | I | C | I | I |

Légende : A = accountable, R = réalise, C = consulté, I = informé.

## Matrice d'accès

| Rôle | Bronze sinistres | Bronze assurés | Bronze enquêtes | Gold | Features score |
|---|---:|---:|---:|---:|---:|
| Ingestion / Data engineering | R contrôlé | R restreint | R restreint | R/W | R |
| Gestionnaire sinistres | - | R habilité | - | R | - |
| Cellule anti-fraude | R habilité | R habilité | R/W | R | R audit |
| Analyste | agrégé | - | - | R pseudonymisé | R |
| Service de scoring | - | - | - | R nécessaire | R |
| IA distante | interdit | interdit | interdit | interdit par défaut | interdit si données personnelles |

Les accès sont accordés au moindre privilège, journalisés et révisés périodiquement. Les clés de pseudonymisation ne sont pas stockées dans Git.

## Lignée attendue

```text
Kafka / CSV
  -> bronze (brut, provenance, append-only)
  -> silver dbt (types, dédoublonnage, motifs de rejet)
  -> gold dbt (une ligne par sinistre valide, dimensions, quarantaine)
  -> ml features (label d'enquête séparé, attributs d'audit exclus du score)
  -> API / revue humaine
```

Le profil Docker `lineage` fournit Marquez. La preuve attendue est le graphe dbt généré depuis `manifest.json` et, lorsque le profil est démarré, la présence du run dans Marquez. L'absence de Marquez ne doit pas masquer la lignée dbt locale.

## Rupture de schéma

Le chargeur des référentiels compare les colonnes attendues avant insertion et refuse une modification de schéma sans migration explicite. Le test `tests/test_ingestion_referentiels.py::test_schema_change_is_rejected_without_partial_loading` vérifie le refus et l'absence de chargement partiel. La preuve L3 doit conserver la commande pytest et sa sortie.

## Limites et décisions à valider

- Les durées de conservation sont des propositions opérationnelles, à valider par le DPO et les obligations applicables.
- La qualification AI Act et l'AIPD nécessitent une validation juridique séparée sur les textes officiels.
- L3 documente la gouvernance ; il ne constitue pas une preuve de conformité réglementaire.
