---
title: Gouvernance, minimisation et responsabilités
---
## Pourquoi dès l’ingestion ?
Si une déclaration ne peut pas être reliée à sa source, une correction ultérieure devient difficile à expliquer. Si ses copies circulent sans contrôle, le caractère synthétique ne dispense pas de prudence. Le TP demande de protéger ces données comme des données personnelles.

**Gouvernance des données** : définir qui décide de leur sens, de leurs usages, de leurs accès et de leur qualité. **Minimisation** : limiter les données et copies à ce qui sert une finalité. **Provenance** : origine d’une donnée. **Traçabilité** : capacité à suivre ses étapes et transformations.

Pour MAA : garder les anomalies dans Bronze pour expliquer les corrections, limiter l’accès au brut, partager des agrégats de validation et conserver les preuves de reprise. Les durées de conservation et habilitations effectives ne sont pas validées par cet audit.

## Concepts Data Mesh et état réel
Le **Data Mesh** propose une organisation distribuée de la responsabilité des données. Ce n’est pas un logiciel que l’on active en nommant un schéma.

| Principe étudié | Exemple proposé pour MAA | Réalité L0/L1 |
| --- | --- | --- |
| Domaines | Sinistres et enquêtes ont des responsables métier | Aucune équipe de domaine formellement attribuée. |
| Data as product | Définir schéma, fraîcheur et contact d’un flux | Topic et schémas présents ; engagements de service à valider. |
| Self-service | Procédure reproductible pour ingérer et vérifier | Scripts et guide présents ; pas de portail de plateforme déployé. |
| Gouvernance fédérée | Règles communes, décisions proches des domaines | Consignes communes ; mécanisme fédéré non établi. |

La [matrice RACI](../organisation/responsabilites.md) propose des responsabilités, sans prétendre qu’elles sont affectées aux trois membres.

## IA et décision humaine
Le **DPO**, délégué à la protection des données (*Data Protection Officer*), aide à examiner finalités et protections. Aucun DPO réel n’est identifié ici. La personne qui réalise un script n’acquiert pas automatiquement le pouvoir de valider son usage métier.

Ne jamais envoyer les lignes de `bronze.assures` ou `bronze.enquetes` vers une IA externe, même synthétiques. Les chemins `_source_file` peuvent identifier un utilisateur du poste : expurger aussi les métadonnées des captures. Les exemples de tests doivent être construits ; les publications contiennent uniquement des schémas ou agrégats.

Le [journal IA](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/docs/USAGE-IA.TXT) est conservé et complété à chaque demande. Il distingue production assistée, correction, test par l’assistant et acceptation humaine. Ne pas inscrire « accepté » sans retour du membre.

Un futur score devra être explicable et traçable et ne devra pas pénaliser des catégories d’assurés sans justification. Les labels d’enquête ont un biais de sélection potentiel : les dossiers non enquêtés gardent une conclusion inconnue. L0/L1 ne prouvent ni l’équité d’un modèle ni sa conformité réglementaire ; ils préparent des données examinables.
