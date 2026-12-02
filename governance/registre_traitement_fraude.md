# Fiche registre des traitements (art. 30 RGPD) — Détection de la fraude aux sinistres
| Rubrique | Contenu |
|---|---|
| Responsable de traitement | Mutuelle Alpine Assurances (fictive) |
| Finalité | Détecter les déclarations de sinistres présentant un risque de fraude afin d'orienter vers une revue humaine |
| Base légale | Intérêt légitime (art. 6.1.f) — à justifier (mise en balance) |
| Personnes concernées | Assurés déclarant un sinistre |
| Catégories de données | Identifiant pseudonymisé du sinistre, dates, produit/formule, montant, commune/code postal, description structurée, contrat, prestataire et statut d'enquête. Les coordonnées directes et le texte libre ne sont pas exposés au score. |
| Données exclues | Nom, email, téléphone, IBAN ; âge exact ; sexe et zone comme features |
| Destinataires | Gestionnaires sinistres, cellule anti-fraude |
| Durées de conservation | Bronze : 12 mois après clôture pour rejeu et traçabilité. Gold et traces de score : durée de conservation du dossier, puis purge selon la politique validée. Enquêtes : durée de la procédure puis purge documentée. Ces durées sont à confirmer par le DPO et les obligations sectorielles. |
| Mesures de sécurité | Pseudonymisation (SHA-256 salé, sel en coffre-fort), contrôle d'accès par rôle, journalisation |
| Décision automatisée (art. 22) ? | Non : le score oriente, un humain décide. Le démontrer (circuit, traces). |
| AIPD requise ? | À réaliser avant mise en production : le scoring systématique et l'évaluation de dossiers peuvent déclencher plusieurs critères CNIL. La présente fiche ne vaut pas AIPD. |

## Minimisation et circuit de décision

- Le score sert uniquement à orienter vers une revue standard ou renforcée.
- La décision d'indemnisation et tout refus restent humains.
- `age`, `zone` et `sexe` sont conservés séparément pour l'audit d'équité et exclus de la vue de score.
- `bronze.assures` et `bronze.enquetes` restent dans l'environnement contrôlé et ne sont pas envoyés à une IA distante.
- Chaque score doit conserver la version du modèle, la version des données et un identifiant de trace.
