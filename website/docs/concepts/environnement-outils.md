---
title: Reproductibilité, Git et conteneurs
---
## Chaque outil isole un problème différent
| Outil ou notion | Définition simple | Utilité MAA et limite |
| --- | --- | --- |
| Git | Historique versionné de fichiers | Retrouver le code d’un résultat ; ne transporte pas les messages Kafka. |
| Branche | Ligne de travail isolée dans Git | Proposer une évolution sur docs sans modifier main. |
| Commit signé | Version accompagnée d’une signature de son auteur configuré | Trace d’auteur prévue par le cours ; pas une validation métier. |
| PR | Pull request, proposition de modification à relire | Expliquer diff et preuves ; les règles de protection doivent être configurées séparément. |
| Venv Python | Environnement de bibliothèques Python | Éviter les mélanges ; il dépend encore du Python du poste. |
| Image Docker | Modèle de système de fichiers et configuration d’exécution | Distribuer un service ; image présente ne signifie pas service sain. |
| Conteneur | Instance d’une image avec processus et stockage associé | Lancer Kafka ; sa suppression peut perdre le stockage non persistant. |
| Docker Compose | Description et lancement de plusieurs services | Partager adresses, ports, profils et dépendances du TP. |
| Lockfile npm | Versions résolues des dépendances du site | Réinstaller le même arbre avec npm ci ; ne prouve pas son absence de vulnérabilités. |

## Reproductible veut dire démontrable
Entrées : code versionné, versions d’outils, dépendances, sources et paramètres autorisés. Traitement : suivre une procédure depuis un environnement propre. Sorties : mêmes propriétés observables et traces de version. Les secrets ne font jamais partie des entrées publiques du dépôt.

Dans MAA, `localhost:19092` appartient au poste et `kafka:9092` au réseau Compose. Un autre membre qui clone le dépôt doit créer ou alimenter son propre broker : Git ne copie ni ses messages ni les offsets de groupe.

La simplicité est utile : un venv et un seul broker suffisent pour étudier L1 ; les profils supplémentaires répondent aux besoins futurs. Les [étapes L0](../l0-cadrage/environnement.md) fournissent les commandes du poste et les [vérifications manuelles](../verifications/l0-l1.md) expliquent les preuves et limites.

## Métier avant indicateur technique
Un **KPI**, indicateur clé de performance, relie une mesure à une décision. Pour les quatre enquêteurs, le nombre de revues clôturées, leur délai et les fraudes confirmées par heure sont plus proches de l’usage que la seule vitesse d’un script. Les objectifs chiffrés restent à établir dans la [définition du succès](../l0-cadrage/succes.md).
