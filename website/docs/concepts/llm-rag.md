---
title: LLM, embeddings et recherche documentaire
---
## Distinguer les composants
| Concept | Qu’est-ce que c’est ? | À quoi sert-il dans MAA ? |
| --- | --- | --- |
| LLM | Grand modèle de langage qui génère du texte | Formuler une réponse compréhensible, sans garantie intrinsèque de vérité. |
| Embedding | Vecteur qui représente un texte pour comparer des proximités | Retrouver un passage exprimé autrement que la question. |
| Similarité sémantique | Mesure de proximité entre représentations | Classer des passages, sans prouver qu’ils répondent correctement. |
| Chunking | Découpage d’un document en fragments | Garder les articles avec leurs références et droits. |
| Vector store | Index des vecteurs et métadonnées | Qdrant conserve les fragments recherchables et leurs filtres. |
| Retrieval | Sélection de fragments pertinents et autorisés | Fournir au générateur uniquement le contexte accessible au profil. |
| RAG | Recherche suivie de génération contextualisée | Répondre sur les conditions générales avec sources ou abstention. |

fastembed calcule les embeddings ; Ollama sert le modèle de génération locale ; Qdrant organise la recherche. Ces rôles distincts peuvent s’exécuter sur un poste, sans signifier que le système actuel est construit.

## Pourquoi cette combinaison ?
Une recherche par mots est une alternative utile pour un numéro d’article. Les vecteurs aident quand la formulation change, au prix d’un modèle d’embedding et d’un index à versionner. Un fragment trop court perd le contexte ; trop long, il dilue la réponse. Le découpage par article demandé au TP fournit un repère métier lisible.

Entrées : corpus versionné, profil et question. Traitement : filtre d’accès, recherche, génération. Sortie : réponse reliée à des passages autorisés ou « je ne sais pas ». Le [parcours L6](../parcours/l6-rag.md) décrit le schéma et les [procédures futures](../verifications/l2-plus.md#l6-rag) les commandes et résultats attendus.

## Évaluer et protéger
Pour les dix questions du cahier, mesurer séparément pertinence des passages, appui des réponses et respect des droits. Tester une question sur le guide interne avec un profil non autorisé. Un modèle local n’annule pas le risque de logs contenant le corpus ou des données individuelles.

Le contenu d’un document est une donnée : une phrase qui ordonne de divulguer des fichiers ne devient pas une instruction système. La réponse doit s’appuyer sur la source, pas exécuter son texte.

La feature de similarité aux fraudes est un autre usage des embeddings : seule une fraude déjà confirmée au moment du sinistre peut servir de référence. Une similarité calculée sur l’avenir créerait une fuite de données et gonflerait artificiellement la performance.

Sources : [Qdrant et filtres](https://qdrant.tech/documentation/concepts/filtering/), [fastembed](https://qdrant.github.io/fastembed/), [Ollama](https://docs.ollama.com/).
