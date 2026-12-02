---
title: L7 · API de scoring et revue humaine
---
**À venir.** [api/main.py](https://github.com/ValerieRas/Mutuelle-Alpine/blob/56d009a/api/main.py) est un TODO. Le service Compose existe comme configuration, mais `api/Dockerfile` est absent ; ne pas annoncer un service déployable.

## Qu’est-ce que c’est et pourquoi ?
Une **API**, interface de programmation, donne accès au modèle selon un contrat de requête et réponse. Une API **REST** s’appuie sur les ressources et méthodes HTTP ; FastAPI permet de construire ces routes en Python. Pydantic valide les types et contraintes déclarés, sans prouver la vérité d’une déclaration.

Pour MAA, `/score` doit retourner score, orientation `revue_renforcee` ou `circuit_standard`, version de modèle et `trace_id`, identifiant qui relie requête et journal. `/health` informe sur l’état ; `/metrics` expose les mesures prévues pour Prometheus.

## Cible de fonctionnement
```mermaid
flowchart TD
 D["Requête autorisée"] -.-> V["Validation Pydantic"]
 V -.-> M["Modèle versionné et seuil validé"]
 M -.-> O["Score, orientation, version et trace_id"]
 O -.-> H["Revue et décision humaine"]
 M -.-> J["Journal minimisé pour provenance et dérive"]
 M -.-> P["Métriques Prometheus"]
```
Ce circuit reste à implémenter. Le seuil ne décide jamais d’un refus d’indemnisation. Journaliser les variables utiles au diagnostic sans diffuser les identifiants directs ou les attributs interdits.

## Pourquoi FastAPI ?
| Solution conceptuelle | Atout | Arbitrage dans ce TP |
| --- | --- | --- |
| FastAPI | Contrats Python et accès HTTP simples | Choix demandé ; adapté à une équipe qui maîtrise Python. |
| gRPC | Appels typés entre services | Exige contrat Protocol Buffers et clients adaptés. |
| BentoML | Organisation du serving et des modèles | Abstraction supplémentaire à justifier par l’exploitation. |
| Triton | Serving spécialisé, notamment sur accélérateurs | Intérêt à évaluer selon GPU, débit et modèles ; pas un besoin démontré ici. |

Aucune comparaison de latence ou débit n’a été effectuée. Un appel de scoring plus rapide ne compense pas une absence de contrôle d’accès ou de provenance.

## Préparer puis vérifier
Définir schémas de requête/réponse, chargement de la version MLflow, gestion d’erreur et journal. Prévoir un Dockerfile slim, utilisateur non root et healthcheck. Le cahier p. 5–6 demande **au moins quatre tests pytest**. Les [commandes L7](../verifications/l2-plus.md#l7-api) ne sont utilisables qu’après ces implémentations.

Un HTTP 200 ne suffit pas : vérifier contrat, valeurs et version réellement servie. Contrôler les entrées invalides, le modèle absent, la minimisation des logs et le comportement de `/health`. R : ML/backend ; A : relecteur technique ; C : métier et conformité, à nommer. Le modèle vient de [L5](l5-modele.md), et ses mesures alimentent [L8](l8-monitoring.md).
