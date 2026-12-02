---
title: L2 — Modélisation analytique
---
*Lot en cours dans le parcours communiqué par notre équipe.*

## Pourquoi structurer le brut ?
Une déclaration peut être reçue plusieurs fois, contenir un montant textuel ou référencer un contrat inconnu. Si nous analysons directement Bronze, nous risquons de compter des messages plutôt que des sinistres. Nous cherchons à obtenir un modèle dont chaque ligne a un sens précis, avec des rejets explicables et des variables utilisables pour l’apprentissage.

### Du lac de données au modèle métier {#couches}
Un **Data Lake** conserve des données diverses avec leur provenance. Un **Data Warehouse** organise des données structurées pour l’analyse. Un **Lakehouse** associe la souplesse du lac et des capacités de gestion fiable des tables. Notre TP met en pratique cette progression localement dans DuckDB ; il ne déploie pas à lui seul une plateforme distribuée de lac transactionnel.

```mermaid
flowchart TD
 B["Bronze : événements et exports bruts"] --> S["Silver : types, normalisation et règles"]
 S --> G["Gold : modèle métier et rejets"]
 G --> M["ML : variables et contexte d’évaluation"]
```
Nous appelons cette progression **Medallion**. Bronze répond à « qu’avons-nous reçu ? », Silver à « comment représenter ces valeurs de façon cohérente ? », Gold à « quel modèle sert nos consommateurs ? ». Les modèles correspondants sont maintenant présents dans `dbt/maa/` ; nous ne les modifions pas ici.

## Étape 1 — Déclarer les sources dbt
**dbt Core**, *data build tool*, organise des transformations en Structured Query Language (**SQL**). Une source décrit une table d’entrée ; un modèle est une requête qui produit une vue ou une table ; `ref` exprime la dépendance entre deux modèles. Sans ces liens, nous devrions maintenir manuellement l’ordre d’exécution et la documentation.

Dans `dbt/maa/models/staging/_sources.yml`, nous déclarons les tables Bronze et leurs métadonnées `owner`, `steward` et `sensibilite`. Ces mots désignent les responsabilités et la classification que nous approfondirons en [L3](l3-gouvernance.md). `profiles.yml` cible `../../warehouse/maa.duckdb` depuis le dossier dbt.

Nous contrôlons les noms de source et les colonnes attendues avant de construire les modèles. Un nom correct dans YAML ne garantit ni les accès réels ni le sens métier d’une donnée.

## Étape 2 — Préparer Silver et motiver les rejets {#silver}
Nous utilisons les modèles de staging pour **parser** le JSON, c’est-à-dire extraire ses champs, puis typer les montants, dates et autres valeurs. Un exemple construit est la conversion de `1234,56` en montant décimal et de ` COLLISION ` en `collision`. Bronze conserve le texte reçu ; Silver porte notre interprétation.

Le fichier [stg_sinistres.sql](https://github.com/ValerieRas/Mutuelle-Alpine/blob/11bc971/dbt/maa/models/staging/stg_sinistres.sql) utilise `try_cast` : une conversion impossible devient une valeur à examiner plutôt qu’une correction inventée. Il renseigne le premier `motif_rejet` applicable, par exemple montant négatif, date incohérente ou type inconnu. Nous pouvons ainsi expliquer pourquoi un sinistre ne doit pas entrer dans les faits valides.

Pour dédupliquer, `row_number()` classe les événements par `id_sinistre` et `qualify` garde le premier selon l’ordre prévu dans le code : `ingested_at` décroissant, puis source, partition et offset décroissant. Cela choisit la dernière réception selon ces critères, pas automatiquement la dernière date métier. Les événements sans identifiant restent traçables par leur identité Bronze.

Les modèles `stg_assures`, `stg_contrats`, `stg_prestataires` et `stg_enquetes` sélectionnent le dernier batch à l’aide de `macros/latest_batch.sql` et du registre d’ingestion. Même un nouvel export vide doit être reconnu comme la version courante. Sans cette sélection, plusieurs snapshots d’un même référentiel pourraient multiplier nos jointures.

## Étape 3 — Construire Gold au bon grain {#etoile}
Le **grain** définit ce que représente une ligne. Pour `gold.fct_sinistres`, nous voulons **un sinistre valide**. Une table de **faits** porte les événements mesurables ; les **dimensions** portent leur contexte : assuré, contrat, prestataire et dates. Nous parlons de modèle en étoile parce que ces dimensions entourent le fait central.

```mermaid
flowchart TD
 A["dim_assure : clé pseudonymisée"] --- F["fct_sinistres : un sinistre valide"]
 C["dim_contrat : garanties et assuré"] --- F
 P["dim_prestataire : type et agrément"] --- F
 D["dim_date : jour"] --- F
 S["Silver : sinistres classés"] --> F
 S --> R["sinistres_rejets : motif et provenance"]
```
Les traits sans flèche représentent les relations du fait avec ses dimensions. Les sorties de Silver séparent les faits et la quarantaine ; elles ne suppriment pas les rejets. Dans le code actuel, `fct_sinistres.sql` conserve les sinistres sans motif ; les références non trouvées peuvent rester nulles après les jointures gauches. Nous ne présentons donc pas une référence inconnue comme un rejet automatique que le code n’appliquerait pas.

### Pourquoi surveiller le fan-out ?
Une jointure renvoie une ligne par correspondance. Si une clé de contrat apparaît deux fois, les sinistres associés ressortent deux fois : c’est un **fan-out**. Joindre sur l’assuré plutôt que sur le contrat peut aussi multiplier les faits lorsqu’un assuré a plusieurs contrats.

Nous vérifions l’unicité des clés et la conservation des occurrences, pas seulement le total. Le test [repartition_sinistres_gold.sql](https://github.com/ValerieRas/Mutuelle-Alpine/blob/11bc971/dbt/maa/tests/repartition_sinistres_gold.sql) compare Silver avec l’union des faits et rejets via `EXCEPT ALL` dans les deux sens : il détecte une ligne perdue et un doublon qui se compenseraient dans un simple compte.

Les noms, coordonnées et IBAN ne doivent pas arriver en Gold ni dans les variables du modèle. La macro `pseudonymize.sql` produit des clés pseudonymisées avec un sel. Le sel opérationnel reste hors Git ; son repli de développement ne constitue pas un secret sûr. Pseudonymiser ne rend pas les données anonymes, comme nous l’expliquerons en [L9](l9-ethique.md#confidentialite).

## Étape 4 — Préparer les variables et distinguer leurs usages {#features}
`ml.ml_features_sinistres` rapproche chaque fait de sa conclusion d’enquête lorsqu’elle existe. Nous conservons `1` pour fraude confirmée, `0` pour sinistre légitime et `NULL` pour conclusion inconnue. Transformer tous les dossiers sans enquête en négatifs donnerait un apprentissage trompeur.

Les champs `_audit_age`, `_audit_zone` et `_audit_sexe` servent aux comparaisons d’équité. La vue `ml.ml_features_sinistres_score` projette dix variables explicatives sans ces attributs, sans identifiant, sans date de suivi et sans label. Le test `projection_score_sans_audit.sql` protège cette séparation ; il ne prouve pas à lui seul l’absence de proxy sensible ni de fuite temporelle.

Nous devons encore examiner, au moment du [L5](l5-modele.md), quand chaque information et chaque conclusion étaient disponibles. La présence d’une date dans une table n’est pas une preuve qu’un apprentissage respecte le temps.

## Étape 5 — Construire, tester et lire la lignée {#verification}
Depuis `dbt/maa/`, avec les dépendances dbt installées dans notre venv et Bronze chargé dans la base attendue, nous pouvons utiliser directement l’exécutable PowerShell :
```powershell
..\..\.venv\Scripts\dbt.exe build --profiles-dir .
..\..\.venv\Scripts\dbt.exe docs generate --profiles-dir . --static
```
La première commande correspond au `dbt build` du cahier : elle construit les modèles et exécute leurs tests. La seconde produit une documentation autonome dans `target/static_index.html`. Sous Linux/macOS, nous utilisons `../../.venv/bin/dbt` ; dans un environnement activé, la commande courte `dbt` convient aussi. Nous attendons un retour sans erreur et un graphe lisible ; une source absente renvoie au chemin de la base, un test échoué demande d’examiner la propriété qu’il contrôle. Un fichier HTML généré ne prouve pas que nous avons relu son rendu.

Depuis la racine, nous pouvons consulter les seuls agrégats :
```powershell
.\.venv\Scripts\python.exe -c "import duckdb; c=duckdb.connect('warehouse/maa.duckdb',read_only=True); print(c.execute('SELECT count(*), count(DISTINCT id_sinistre) FROM gold.fct_sinistres').fetchone()); print(c.execute('SELECT count(*) FROM gold.sinistres_rejets').fetchone()); c.close()"
```
Pour le kit historique, nous attendons **11 883 faits et autant d’identifiants distincts, puis 117 rejets**. Les 12 000 sinistres Silver ne doivent pas être confondus avec les 12 080 événements Bronze. Les preuves versionnées dans `docs/reflexion-l2.md` rapportent 13 modèles et 37 tests réussis ; ces résultats ne dispensent pas d’une vérification sur notre poste.

### Garder des transformations simples
**KISS**, *Keep It Simple*, nous invite à garder des étapes utiles et lisibles. Dans notre staging, `QUALIFY` évite une CTE de classement supplémentaire ; une **CTE** est une sous-requête SQL nommée. Nous n’affirmons pas avoir supprimé une CTE qui n’a jamais existé : le choix documenté porte sur celle que nous avons évitée. La séparation entre parsing, typage et règles aide à expliquer chaque responsabilité ; nous n’avons pas besoin d’une analogie supplémentaire pour justifier ce SQL.

## Ce qu’il faut retenir
Nous passons du message reçu au sinistre analysable en conservant les rejets et la provenance. Le grain et les jointures sont des règles à prouver, pas des propriétés garanties par le nom d’une table. Nous allons maintenant formaliser qui répond de ces données et de leurs engagements en [L3](l3-gouvernance.md).
