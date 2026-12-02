---
title: L6 · Embeddings, Qdrant et RAG
---
**À venir.** Le corpus est présent ; [rag/index_documents.py](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/rag/index_documents.py) est un TODO. Les scripts de question et de similarité sont absents de cette branche.

## Quoi, pourquoi et utilité MAA
Le **RAG**, génération augmentée par recherche (*Retrieval-Augmented Generation*), récupère des passages pertinents avant de demander une réponse au LLM. Un gestionnaire peut ainsi retrouver un article des conditions générales avec une citation. Sans passage autorisé suffisant, la réponse attendue est une abstention.

Les [concepts LLM, embeddings et RAG](../concepts/llm-rag.md) distinguent recherche sémantique et génération. Le système ne doit pas révéler le guide interne au profil gestionnaire ordinaire.

## Comment fonctionne la cible ?
```mermaid
flowchart TD
 D["Documents autorisés"] -.-> C["Découpage par article et métadonnées de droits"]
 C -.-> E["fastembed : vecteurs"]
 E -.-> Q["Qdrant : index"]
 U["Question et profil authentifié"] -.-> R["Retrieval filtré selon les droits"]
 Q -.-> R
 R -.-> L["Ollama local : génération à partir des passages"]
 L -.-> A["Réponse citée ou abstention"]
```
Ce schéma est une cible non déployée. Le filtrage doit avoir lieu **pendant la recherche**, pas après avoir exposé le passage au générateur. Le profil provient du contrôle d’accès, pas d’une phrase libre saisie dans la question.

Entrées : `data/docs/*.md`, question et droits. Traitements : découpage, calcul des embeddings, indexation et recherche. Sorties : passages référencés, réponse ou abstention, évaluation. Qdrant peut être local embarqué ; le serveur du profil Compose `rag` est une alternative, pas un prérequis obligatoire au mode local.

## Réaliser et vérifier plus tard
Conserver identifiant du document, article, version et droits dans chaque fragment. Utiliser fastembed sur CPU pour la représentation et Ollama pour la génération locale. Le cahier p. 5 demande **dix questions** avec réponses attendues : inclure passage absent et accès refusé. Les [commandes L6](../verifications/l2-plus.md#l6-rag) sont prévues, pas lancées.

La seconde partie du lot étudie une feature : similarité maximale avec les descriptions de fraudes **déjà confirmées à la date du sinistre**. Une fraude connue seulement plus tard ne peut entrer dans cet historique. Réentraîner et comparer l’apport sur un découpage identique ; aucun gain n’est revendiqué ici.

## Choix et risques
La recherche lexicale est une alternative simple pour un article exact ; les embeddings rapprochent des formulations différentes mais peuvent récupérer un passage hors sujet. Une citation peut elle-même être fausse : vérifier qu’elle appuie réellement la réponse. Prévoir une défense contre les instructions malveillantes présentes dans les documents ; un passage récupéré reste une source, pas une consigne d’exécution.

Ne transmettre aucune ligne d’assuré ou d’enquête à une IA externe. R : ingénierie data/ML ; A : owner du corpus ; C : conformité et gestionnaires, à nommer. Le lot dépend du corpus autorisé et rejoint [L5](l5-modele.md), [L7](l7-api.md) et [L9](l9-ethique.md).
