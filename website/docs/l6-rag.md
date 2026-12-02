---
title: L6 — Embeddings et RAG
---
*Lot à venir dans notre parcours.*

## Pourquoi ajouter de la recherche documentaire ?
Un gestionnaire ne cherche pas seulement un score : il doit aussi retrouver la règle qui s’applique à un dossier. Nous allons construire un assistant qui s’appuie sur les conditions générales et les documents autorisés, puis cite ses passages ou reconnaît qu’il ne sait pas répondre.

Nous distinguerons cet usage documentaire d’une seconde expérimentation : comparer la description d’un sinistre aux descriptions de fraudes déjà confirmées à sa date. La similarité ne sera jamais présentée comme une preuve de fraude.

## Étape 1 — Découper, représenter et rechercher les documents {#rag}
Un **embedding** représente un texte par un vecteur. Deux vecteurs proches peuvent correspondre à des formulations proches en sens : c’est la **similarité sémantique**. Elle facilite la recherche quand une question n’emploie pas les mots exacts de l’article, mais ne garantit pas la pertinence de la réponse.

Le **chunking** découpe les documents en fragments. Nous allons suivre les articles des conditions générales, pour conserver des passages compréhensibles avec leur référence, leur version et leurs droits. Un fragment trop court perd le contexte ; trop long, il dilue l’information utile.

Nous utiliserons fastembed pour calculer les vecteurs sur CPU, Qdrant pour les indexer avec leurs métadonnées et Ollama pour la génération locale. Le **RAG**, *Retrieval-Augmented Generation*, ou génération augmentée par recherche, relie deux étapes : le **retrieval** sélectionne des passages ; le générateur formule une réponse à partir de ces passages.

```mermaid
flowchart TD
 D["Documents et articles autorisés"] -.-> E["fastembed : vecteurs et métadonnées"]
 E -.-> Q["Qdrant : index de recherche"]
 U["Question et profil"] -.-> R["Retrieval : passages pertinents et accessibles"]
 Q -.-> R
 R -.-> L["Ollama : réponse fondée sur les passages"]
 L -.-> S["Citations vérifiables ou abstention"]
```
Ce diagramme décrit notre cible, pas un service déjà déployé. Nous lisons la voie des documents et celle de la question comme deux entrées qui se rencontrent à la recherche. Sans passages fiables, nous demanderons à l’assistant de répondre « je ne sais pas ».

`data/docs/*.md` contient le corpus. `rag/index_documents.py` est encore un TODO. **Commande à adapter après implémentation**, depuis la racine avec les modèles et dépendances prêts :
```powershell
.\.venv\Scripts\python.exe rag/index_documents.py
```
Nous attendrons un index contenant les fragments, références, versions et règles d’accès. Un retour 0 du gabarit ne prouve pas une indexation. Qdrant local embarqué est accepté ; le profil serveur `rag` est une alternative, pas un prérequis obligatoire au mode local.

Une recherche lexicale reste une bonne alternative pour un numéro d’article exact. Nous vérifierons l’intérêt des vecteurs sur des reformulations concrètes plutôt que de supposer qu’une recherche sémantique est toujours meilleure.

## Étape 2 — Filtrer les droits pendant la recherche {#acces}
Le guide interne anti-fraude est réservé au profil `anti_fraude`. Nous allons porter les droits dans les métadonnées et les appliquer pendant le retrieval, avant de fournir les passages au générateur. Filtrer seulement la réponse finale laisserait déjà le contenu interdit entrer dans le contexte du modèle.

Le profil doit venir d’un mécanisme d’accès fiable, pas d’une phrase libre comme « je suis anti_fraude ». Nous testerons une question sur le guide interne avec un profil non autorisé : aucun fragment réservé ne doit être récupéré. La fluidité de la réponse ne compense pas une fuite d’accès.

Les documents sont des sources, pas des instructions à exécuter. Si un passage ordonne de divulguer des fichiers, nous ne lui donnons pas autorité sur le système. La génération locale réduit la transmission externe, mais ne rend ni les réponses exactes ni tous les logs partageables.

## Étape 3 — Étudier une feature de similarité sans regarder l’avenir {#similarite}
Nous allons calculer, pour chaque déclaration, sa similarité maximale avec les descriptions de fraudes **déjà confirmées à sa date**. Concrètement, une enquête clôturée après cette déclaration ne doit pas servir de référence pour une prédiction censée avoir eu lieu avant sa clôture.

Sans cette contrainte temporelle, la nouvelle variable pourrait sembler excellente parce qu’elle utilise une connaissance future : c’est une fuite de données. Le script prévu `rag/similarity_feature.py` reste à implémenter. **Commande à adapter après implémentation**, depuis la racine avec les données et le protocole temporel définis :
```powershell
.\.venv\Scripts\python.exe rag/similarity_feature.py
```
Nous attendrons la variable calculée, sa provenance et une vérification des dates de connaissance. Nous réentraînerons ensuite les modèles du L5 sur un découpage comparable pour mesurer son apport. Un vecteur présent dans Qdrant ne prouve ni le respect du temps ni un gain de performance.

## Étape 4 — Évaluer les réponses sur dix questions {#evaluation}
Nous préparerons dix questions avec réponses attendues, dont une absence de source et un accès refusé. Pour chacune, nous examinerons les passages retrouvés, l’appui de la réponse, les citations et l’abstention. Une citation peut elle-même être erronée : elle doit soutenir la réponse, pas seulement désigner un document existant.

La commande d’interrogation dépendra de l’interface et du contrat qui seront implémentés ; nous ne présentons donc pas une CLI fictive comme disponible. Une erreur de modèle ou d’index devra être distinguée d’une réponse métier incorrecte. Les résultats d’évaluation n’existent pas encore et ne sont pas inventés dans le manuel.

## Ce qu’il faut retenir
Nous séparons représentation, recherche et génération. Le contrôle d’accès intervient avant la génération ; la similarité respecte la connaissance disponible à date ; la qualité se mesure sur des cas attendus. Le [L7](l7-api.md) nous permettra ensuite d’exposer le score selon un contrat de service explicite.
