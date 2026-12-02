---
title: L1 — Ingestion des données
---
*Lot réalisé selon l’avancement communiqué par notre équipe.*

## Pourquoi ingérer avant de transformer ?
Dans notre projet, les déclarations de sinistre arrivent sous forme d’événements. Nous utilisons Kafka pour transmettre ces messages entre producteur et consommateur sans imposer qu’ils travaillent exactement au même moment. Les référentiels arrivent, eux, sous forme d’exports CSV.

Nous cherchons à faire arriver ces deux types de sources dans **Bronze**, la couche brute, avec leur provenance. Nous conservons les anomalies pour comprendre ce qui a été reçu et rejouer les traitements. Le nettoyage métier appartient au [L2](l2-modelisation.md), pas à cette étape.

```mermaid
flowchart TD
 J["Déclarations JSONL"] --> P["producer.py : publication"]
 P --> K["Topic Kafka : 3 partitions"]
 K --> C["consumer_to_lake.py : lecture puis écriture"]
 C --> B["DuckDB : Bronze et provenance"]
 R["4 CSV de référence"] --> L["load_referentiels.py : batch"]
 L --> B
```
Nous lisons ce schéma de haut en bas : une voie transporte les événements, l’autre charge les exports. Les deux aboutissent à DuckDB. Les scripts sont présents dans [ingestion/](https://github.com/ValerieRas/Mutuelle-Alpine/tree/11bc971/ingestion) ; leur présence ne remplace pas les vérifications décrites ci-dessous.

## Étape 1 — Créer le topic à trois partitions {#topic}
Un **broker** est le serveur Kafka qui conserve et sert les messages. Un **topic** est un flux nommé ; une **partition** est un journal ordonné à l’intérieur de ce flux. Dans le starter, Kafka fonctionne en mode KRaft, avec gestion intégrée des métadonnées sans ZooKeeper.

Nous créons `maa.sinistres.declares.v1` avec trois partitions. Cela permet de répartir les messages ; dans un même groupe, au plus trois consommateurs peuvent traiter simultanément les partitions de ce topic. Ajouter des consommateurs au-delà ne crée pas de partitions supplémentaires.

Depuis la racine, avec le broker préparé en L0, nous examinons d’abord l’existant :
```powershell
docker compose exec -T kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --list
```
Si le topic est absent, nous le créons puis le décrivons :
```powershell
docker compose exec -T kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --create --topic maa.sinistres.declares.v1 --partitions 3
docker compose exec -T kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic maa.sinistres.declares.v1
```
Nous attendons `PartitionCount: 3` et un leader disponible par partition. `-T` évite un terminal interactif. « Topic already exists » appelle une description, pas une suppression. Le nombre de partitions configuré par défaut dans Compose ne prouve pas celui du topic réel.

## Étape 2 — Publier les déclarations et comprendre leur clé {#producer}
Un **producteur** publie des messages. Notre `ingestion/producer.py` lit chaque ligne de `sinistres_events.jsonl`, extrait `id_sinistre` comme **clé**, puis publie la ligne originale en UTF-8. Il ajoute les en-têtes `schema_version` et `producer`.

À partitionneur et nombre de partitions constants, une même clé rejoint la même partition. Concrètement, une déclaration puis une précision concernant le même sinistre restent ordonnées dans cette partition. Cela ne crée ni ordre global entre tous les dossiers ni remise en ordre par date métier.

Avant une première publication, nous relevons les bornes du topic :
```powershell
docker compose exec -T kafka /opt/kafka/bin/kafka-get-offsets.sh --bootstrap-server localhost:9092 --topic maa.sinistres.declares.v1 --time -2
docker compose exec -T kafka /opt/kafka/bin/kafka-get-offsets.sh --bootstrap-server localhost:9092 --topic maa.sinistres.declares.v1 --time -1
```
Sur un topic neuf du TP sans compaction ni suppression, la somme des écarts entre fin et début donne le volume publié. Nous gardons cet état initial pour éviter une republication accidentelle.

**Cette commande ajoute des messages.** Depuis la racine, avec le topic prêt et une publication initiale volontaire :
```powershell
.\.venv\Scripts\python.exe ingestion/producer.py --file data/raw/sinistres_events.jsonl --topic maa.sinistres.declares.v1 --bootstrap localhost:19092 --rate 200
```
`--rate 200` temporise les envois ; ce n’est pas une garantie de débit de bout en bout. Le producteur active l’idempotence Kafka et `acks=all`, puis attend les envois en attente avec `flush()`. Avec un seul broker, l’acquittement ne crée pas de redondance matérielle. Son compteur compte les appels de publication : nous le complétons par les bornes et la consommation, car il n’exploite pas de callback confirmant chaque livraison.

Relancer tout le producteur crée de nouveaux offsets. Nous ne le relançons donc pas pour démontrer la reprise du consommateur.

Le raccourci `make bronze` recharge les CSV puis appelle le producteur et le consommateur. Nous utilisons donc les commandes détaillées ci-dessous pour vérifier une reprise : ce raccourci republierait les événements au lieu de simplement les relire.

Pour observer quelques messages sans afficher leur clé ou leur contenu, depuis la racine avec le topic alimenté :
```powershell
docker compose exec -T kafka /opt/kafka/bin/kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic maa.sinistres.declares.v1 --from-beginning --max-messages 3 --timeout-ms 10000 --property print.value=false --property print.key=false --property print.partition=true --property print.offset=true
```
Nous attendons jusqu’à trois positions partition/offset. Ce consommateur console est distinct du groupe Bronze. Un timeout peut signaler un topic vide ou une lecture indisponible ; quelques positions lisibles ne prouvent pas la réception complète des 12 080 contenus. Nous gardons les options de masquage dans les captures partagées.

## Étape 3 — Écrire le brut avant de confirmer la lecture {#consumer}
Un **offset** est une position dans une partition, pas un identifiant métier global. Un **groupe de consommateurs** conserve ses positions de reprise. Notre groupe par défaut est `maa-bronze-v1`.

Le fichier `ingestion/consumer_to_lake.py` écrit dans `warehouse/maa.duckdb`. DuckDB est un moteur analytique embarqué : nous pouvons travailler dans un fichier local. Nous appliquons ici l’organisation d’un Lakehouse en couches ; cela ne signifie pas que nous avons déployé un lac distribué ou un format de table de lac transactionnel.

| Colonne de bronze.sinistres_events | Rôle |
| --- | --- |
| payload, VARCHAR | Texte brut du message, sans nettoyage métier. |
| partition, INTEGER | Partition Kafka, ou 0 en mode fichier. |
| offset, BIGINT | Position Kafka, ou numéro de ligne à partir de zéro. |
| ingested_at, TIMESTAMPTZ | Horodatage d’insertion dans DuckDB. |
| source, VARCHAR | Topic préfixé par kafka:, ou empreinte de fichier préfixée par file:. |

La clé primaire `(source, partition, offset)` reconnaît une livraison technique. Un conflit laisse la ligne et son horodatage inchangés. Deux messages au même contenu mais à des positions différentes restent présents : nous ne dédupliquons pas encore les sinistres métier. La clé Kafka et ses en-têtes ne sont pas copiés par ce consommateur dans Bronze.

### Pourquoi cet ordre de commit ?
```mermaid
sequenceDiagram
 participant K as Kafka
 participant C as Consommateur
 participant B as DuckDB Bronze
 K->>C: Lot de messages
 C->>B: Transaction et insertions
 B-->>C: COMMIT durable
 C->>K: Confirmation des prochains offsets
 Note over C,K: Une panne entre les deux confirmations peut provoquer une relecture
```
Nous validons DuckDB avant de confirmer Kafka. Sinon, une panne pourrait faire avancer le groupe alors que les données ne sont pas écrites. Le consommateur désactive les validations automatiques et confirme de façon synchrone le prochain offset, donc le maximum reçu plus un par partition.

Cette livraison **at-least-once**, au moins une fois, accepte une répétition après panne. Notre écriture est **idempotente** pour une identité stable : relire la même source, partition et position n’ajoute rien. Ce mécanisme ne promet pas une transaction distribuée « exactement une fois ». Un refus de commit sur une partition est signalé, même si d’autres ont accepté.

### Consommer, reprendre et rejouer
Depuis la racine, avec un topic déjà alimenté :
```powershell
.\.venv\Scripts\python.exe ingestion/consumer_to_lake.py --database warehouse/maa.duckdb
```
Nous attendons les compteurs lus/ajoutés/total. Le lot par défaut contient au plus 500 messages ; après attribution, cinq secondes sans messages arrêtent la lecture. `--idle-timeout 0` écoute en continu. Ctrl+C ou SIGTERM demande de finir le lot déjà reçu puis de fermer les ressources. Sans attribution pendant trente secondes, le script échoue plutôt que de présenter un succès vide.

Pour examiner les colonnes et le volume sans afficher de dossier individuel :
```powershell
.\.venv\Scripts\python.exe -c "import duckdb; c=duckdb.connect('warehouse/maa.duckdb',read_only=True); print(c.execute('DESCRIBE bronze.sinistres_events').fetchall()); print(c.execute('SELECT source, count(*) FROM bronze.sinistres_events GROUP BY source').fetchall()); c.close()"
```
Nous attendons le schéma ci-dessus et **12 080 lignes** pour le seul historique Kafka. Une table absente peut signaler une mauvaise base ; un verrou, une connexion concurrente. Le compte seul ne prouve pas que tous les contenus sont corrects.

Pour vérifier la reprise, sans nouveaux messages entre les commandes, nous relançons le consommateur normal puis décrivons son groupe :
```powershell
.\.venv\Scripts\python.exe ingestion/consumer_to_lake.py --database warehouse/maa.duckdb
docker compose exec -T kafka /opt/kafka/bin/kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group maa-bronze-v1
```
Nous attendons zéro ajout et un retard `LAG` nul. Pour forcer une relecture des positions conservées :
```powershell
.\.venv\Scripts\python.exe ingestion/consumer_to_lake.py --from-beginning --database warehouse/maa.duckdb
```
Le total doit rester inchangé. Cette commande confirme les positions du groupe après lecture ; nous évitons les exécutions concurrentes pendant ce contrôle. Si la base a disparu mais que les offsets existent, une reprise normale ne reconstruit pas l’historique : il faut un rejeu, limité par la rétention Kafka.

Le réglage `auto.offset.reset=earliest` ne force pas chaque lancement à revenir au début : il s’applique sans position valide à reprendre. Une transaction protège un lot, pas le fichier entier ; après une panne tardive, les lots déjà validés restent durables.

### Utiliser le plan B sans Kafka
Nous choisissons une base alternative initialement absente et exécutons deux fois :
```powershell
.\.venv\Scripts\python.exe ingestion/consumer_to_lake.py --from-file data/raw/sinistres_events.jsonl --database warehouse/file-check.duckdb
```
Le premier passage doit ajouter 12 080 lignes, le second zéro. Le schéma reste le même ; l’identité devient l’empreinte SHA-256 du fichier et le numéro de ligne. Modifier les octets du fichier crée une nouvelle source. Nous ne changeons pas le fichier entre calcul d’empreinte et lecture.

Nous ne mélangeons pas les deux voies dans une même base : leurs sources différentes cumuleraient les lignes. Le texte lu n’est pas une archive binaire des octets. Pour comparer les voies, nous comparons localement le schéma et les multiplicités des payloads, sans les afficher ; nous n’attendons pas des offsets ou dates identiques entre fichier et Kafka.

`make bronze-file` utilise la base par défaut. Nous vérifions donc son contenu avant de choisir ce raccourci ; la commande explicite avec `--database` nous permet de garder notre contrôle fichier séparé de Kafka.

Avec les deux bases complètes et sans écriture concurrente, cette lecture locale nous donne uniquement deux statuts :
```powershell
.\.venv\Scripts\python.exe -c "import duckdb; from collections import Counter; a=duckdb.connect('warehouse/maa.duckdb',read_only=True); b=duckdb.connect('warehouse/file-check.duckdb',read_only=True); print('Schema identique:',a.execute('DESCRIBE bronze.sinistres_events').fetchall()==b.execute('DESCRIBE bronze.sinistres_events').fetchall()); x=Counter(r[0] for r in a.execute('SELECT payload FROM bronze.sinistres_events').fetchall()); y=Counter(r[0] for r in b.execute('SELECT payload FROM bronze.sinistres_events').fetchall()); print('Contenus et repetitions identiques:',x==y); a.close(); b.close()"
```
Nous attendons deux valeurs `True` si la base Kafka contient seulement l’historique concerné et les fins de ligne décodées correspondent. Un `False` nous fait examiner les sources, les republications ou le texte, sans publier les payloads. Ce contrôle ne compare pas des métadonnées qui doivent justement différer entre les voies.

## Étape 4 — Charger les quatre référentiels en batch {#batch}
Un **batch** traite un ensemble fini ; un **snapshot** est une photographie complète de la source. Nous utilisons `ingestion/load_referentiels.py` car le kit fournit des exports CSV. Sans ce chargement, les sinistres n’auraient pas leur contexte de contrat, d’assuré ou d’enquête pour la modélisation.

Depuis la racine, avec les quatre CSV présents :
```powershell
.\.venv\Scripts\python.exe ingestion/load_referentiels.py --data-dir data/raw --database warehouse/maa.duckdb
```
Dans une base neuve, nous attendons 4 000 / 4 909 / 120 / 2 841 ajouts dans `bronze.assures`, `bronze.contrats`, `bronze.prestataires`, `bronze.enquetes`. Rejouer des CSV inchangés doit ajouter zéro ligne partout.

Les valeurs restent en texte : zéros initiaux, montants mal formés, champs vides et doublons sont conservés. Le parseur conserve les valeurs des champs, pas la présentation binaire du CSV. Nous ajoutons `_batch_id` (empreinte SHA-256), `_row_number`, `_source_file` et `_ingested_at`. `bronze.ingestion_batches` suit les versions, même pour un export vide avec en-tête.

SHA-256 reconnaît un contenu ; ce n’est pas un chiffrement. `_source_file` contient un chemin absolu qui peut révéler le nom d’un utilisateur du poste : nous limitons aussi le partage de ces métadonnées dans les captures et journaux.

Une nouvelle empreinte ajoute tout le snapshot sans remplacer l’ancien. Les quatre imports partagent une transaction : un échec annule le lot courant. En-tête invalide ou schéma modifié demandent un diagnostic ou une migration explicite, pas la suppression d’une table. Le total peut dépasser celui d’un export si plusieurs versions sont conservées ; nous sélectionnerons le snapshot pertinent en L2.

### Batch quotidien, streaming ou CDC ? {#modes}
```mermaid
flowchart TD
 E["Déclaration produite comme événement"] --> K["Streaming Kafka"]
 C["Export de référence"] --> B["Batch Python"]
 S["Base transactionnelle éventuelle"] -.-> D["CDC Debezium : alternative étudiée"]
 D -.-> K
 K --> R["Réception brute et provenance"]
 B --> R
```
Les traits pleins décrivent les voies du projet ; les pointillés représentent le **CDC**, *Change Data Capture*, capture des changements, non déployé ici. Debezium lit les changements d’une base supportée ; Kafka les transporte. Ce ne sont pas deux noms pour la même fonction.

Nous pouvons envisager un batch quotidien si le métier accepte ce délai de fraîcheur. Une base transactionnelle et un besoin plus rapide pourraient justifier Debezium, avec ses connecteurs et leur exploitation. Aucun ordonnanceur quotidien n’est fourni par le chargeur CSV lui-même.

## Vérifier sans perdre la provenance {#verification}
Depuis la racine, avec les dépendances Python et les sources :
```powershell
.\.venv\Scripts\python.exe -m pytest tests/test_ingestion_consumer.py tests/test_ingestion_referentiels.py -q
```
Les tests existants couvrent notamment le fichier complet, le rejeu, le rollback, les commits partiels et l’arrêt. Nous devons lire ce qui est réellement exercé : des scénarios Kafka simulés ne prouvent pas une panne sur broker réel. Les comptes rendus versionnés `docs/validation-l1.md` et `docs/piste-ia-consommateur.md` conservent des preuves antérieures ; nous devons compléter ces preuves par une vérification sur le poste qui servira à la démonstration.

Un total supérieur à 12 080 demande de rechercher une republication, une autre source ou un mélange des voies. Une recréation de topic peut réutiliser les mêmes offsets avec d’autres messages : notre identité actuelle ne distingue pas deux clusters ou générations de topic. Nous ne la réutilisons pas comme si l’historique n’avait pas changé. Les exceptions peuvent contenir des valeurs ; nous relisons les logs localement avant de les partager.

## Ce qu’il faut retenir
Nous séparons transport, écriture et nettoyage métier. Bronze conserve le brut et son origine ; l’écriture précède la confirmation Kafka ; le rejeu technique n’efface pas les doublons métier. Nous pouvons maintenant construire un modèle cohérent en [L2](l2-modelisation.md).
