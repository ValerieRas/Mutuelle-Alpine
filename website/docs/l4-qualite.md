---
title: L4 — Qualité des données
---
*Lot à venir dans notre parcours.*

## Pourquoi ajouter des contrôles ?
Un programme peut s’exécuter sans erreur et produire une table inutilisable. Nous devons vérifier à la fois les mécanismes logiciels et les propriétés des données. Dans notre projet, un chargement idempotent ne garantit pas qu’une jointure conserve un sinistre par ligne ou qu’une donnée arrive assez vite.

Nous cherchons à faire échouer les traitements qui violent une règle critique et à distinguer cet échec d’un simple avertissement. La revue assistée par IA nous aidera à lire les transformations, sans remplacer les tests.

## Étape 1 — Tester nos modèles dbt {#dbt}
Nous utilisons les dimensions de qualité pour choisir un contrôle au lieu de multiplier des tests sans but :

| Dimension | Exemple de question MAA | Contrôle envisagé |
| --- | --- | --- |
| Validité | Le type de sinistre est-il autorisé ? | accepted_values ou règle métier. |
| Complétude | La clé indispensable est-elle renseignée ? | not_null dans le périmètre approprié. |
| Unicité | Un sinistre apparaît-il une seule fois dans le fait ? | unique et contrôle du grain. |
| Cohérence | La référence jointe existe-t-elle ? | relationships et règle temporelle adaptée. |
| Fraîcheur | Le délai convenu est-il respecté ? | Horodatage comparé au SLA validé en L3. |

Un test **générique** applique une règle réutilisable à des colonnes. Un test **singulier** décrit une règle SQL métier et renvoie les lignes qui la violent. Dans le L2, nous avons déjà des fichiers de tests, notamment sur la répartition des occurrences et la projection sans attributs d’audit. Le L4 demande au moins **trois tests singuliers dont un en `severity: warn`** : leur nombre ne prouve pas que ce réglage et leur usage couvrent déjà tout le lot.

Un test logiciel simule par exemple un échec d’écriture ; un test de données demande si une table satisfait une règle. Nous avons besoin des deux. Depuis `dbt/maa/`, avec Bronze, les modèles et le venv prêts, dans PowerShell :
```powershell
..\..\.venv\Scripts\dbt.exe build --profiles-dir .
```
Nous attendons des contrôles réussis sur le cas conforme. Si une règle critique échoue, nous examinons les lignes en local et les agrégeons avant partage. Un avertissement n’est pas forcément bloquant : nous devons décider quelle règle interdit un traitement aval, notamment l’entraînement.

## Étape 2 — Contrôler l’entrée avec Great Expectations
**Great Expectations (GX)** vérifie des attentes sur les données. Nous allons construire une suite « contrat producteur » sur `bronze.sinistres_events`. Elle complète dbt : GX observe une frontière d’entrée ; dbt contrôle les modèles et relations produits ensuite.

Nous ne devons pas nettoyer silencieusement les anomalies intentionnelles du kit en Bronze. Le contrat doit préciser ce qui est accepté brut et ce qui empêche le traitement. Par exemple, conserver un montant textuel est cohérent avec Bronze ; perdre la provenance obligatoire serait un autre problème.

`quality/gx_bronze_sinistres.py` est un fichier à implémenter lors du lot. **Commande à adapter après implémentation**, depuis la racine avec GX installé :
```powershell
.\.venv\Scripts\python.exe quality/gx_bronze_sinistres.py
```
Nous attendons une réussite pour une entrée conforme et un échec exploité par le pipeline pour une violation critique construite. Un rapport qui signale un problème sans empêcher la suite ne démontre pas le blocage demandé.

## Étape 3 — Évaluer la revue par un LLM local
Un **LLM**, grand modèle de langage, génère une réponse plausible ; il peut manquer un défaut ou en inventer un, ce que nous appelons une hallucination. Nous allons utiliser Ollama sur le poste pour relire un diff autorisé avec une checklist : jointures, grain, données personnelles et tests.

Le fichier prévu `llm/review_dbt.py` n’est pas encore un programme disponible. **Commande à adapter après implémentation**, depuis la racine avec le modèle local prêt :
```powershell
.\.venv\Scripts\python.exe llm/review_dbt.py --base origin/main
```
Une erreur de connexion Ollama ne prouve pas un défaut SQL. Nous comparerons les avis aux six cas de `llm/eval_review_cases.md` : fan-out, donnée personnelle ajoutée, déduplication retirée, attribut d’audit utilisé pour prédire, test d’unicité manquant et rupture de colonne.

Nous noterons détections, défauts manqués et **faux positifs**, problèmes annoncés à tort. La qualité d’une explication ne garantit pas celle du diagnostic. Nous conserverons les corrections réelles dans `docs/USAGE-IA.TXT`, sans inventer des refus pour rendre le journal crédible. Aucune ligne de `bronze.assures` ou `bronze.enquetes` ne sera envoyée à une IA externe.

## Étape 4 — Déclencher les contrôles à chaque PR
La **CI**, intégration continue, exécute les contrôles associés à un changement. La **CD**, livraison ou déploiement continu, est une étape distincte : une CI verte ne signifie pas une mise en production autorisée.

```mermaid
flowchart TD
 P["PR et données de test"] -.-> G["GX : contrat d’entrée"]
 P -.-> D["dbt : modèles et tests"]
 P -.-> L["Ollama : avis à évaluer"]
 G -.-> R["Résultats CI"]
 D -.-> R
 R -.-> H["Relecture et décision humaine"]
 L -.-> H
```
Les pointillés décrivent le pipeline à mettre en place, pas un workflow déjà exécuté. L’avis du LLM reste une aide distincte des contrôles déterministes. Sans ces déclenchements, un membre pourrait intégrer un changement sans reproduire les vérifications sur le commit concerné.

Nous allons préparer GitHub Actions pour `dbt build` et GX à chaque PR. Nous vérifierons dans GitHub que la CI est verte sur le cas conforme et rouge sur une PR volontairement piégée, avec le tableau de revue rempli. Un fichier YAML présent ne prouve pas qu’un contrôle s’est déclenché. Les preuves devront citer le commit et la propriété vérifiée.

## Ce qu’il faut retenir
Nous choisissons chaque test pour une question précise, nous relions les échecs critiques à un blocage et nous évaluons aussi notre relecteur IA. Ces garanties rendent les variables du [L5](l5-modele.md) plus fiables, sans résoudre à elles seules le biais des labels d’enquête.
