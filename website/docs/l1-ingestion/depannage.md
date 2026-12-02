---
title: Diagnostiquer les écarts
---
Commencer par la [validation](validation.md). Conserver le code retour et les agrégats sans données individuelles. Ne pas vider une base ni supprimer un topic pour obtenir le nombre attendu.

| Symptôme | Cause à examiner | Action adaptée |
| --- | --- | --- |
| Tube Docker absent | Moteur arrêté ou contexte inadéquat | Démarrer le moteur Linux ; docker context show puis docker compose ps. |
| Python refusé sur 9092 | Port interne utilisé sur le poste | Utiliser localhost:19092 ; localhost:9092 dans kafka. |
| Aucune partition après 30 s | Topic absent, broker inaccessible ou attribution bloquée | Décrire topic et groupe, vérifier les adresses. |
| Reprise à zéro dans une base vide | Le groupe a déjà confirmé ses offsets | Décider d’un rejeu --from-beginning, sous réserve de rétention. |
| Total supérieur à 12 080 | Producteur relancé, mélange fichier/Kafka ou nouveau fichier | Grouper par source, consulter les bornes, conserver les données. |
| Même contenu à deux positions | Répétitions intentionnelles ou nouvelle publication | Garder en Bronze ; nettoyage métier hors L1. |
| Erreur après écriture | Commit refusé, éventuellement sur une seule partition | Reprendre ; les mêmes positions seront ignorées grâce à la clé. |
| Erreur CSV ou schéma | Structure invalide ou export modifié | Vérifier les en-têtes ; migration explicite si nécessaire. |
| DuckDB verrouillé | Autre processus utilisant le fichier | Fermer la connexion concurrente, ne pas effacer le fichier. |
| CSV au-dessus du volume du kit | Plusieurs snapshots | Compter les versions dans ingestion_batches. |
| Arrêt avant la fin | Signal ou panne après plusieurs lots | Relancer la même source ; le total seul ne garantit pas la complétude. |

## Points de vigilance du code réel
Le consommateur affiche le texte des exceptions. Certaines erreurs SQL peuvent inclure des valeurs : expurger les logs localement avant partage. Le chargeur CSV affiche seulement le type d’exception. Aucun de ces comportements n’a été modifié ici.

Le Compose de développement annonce des listeners en texte clair et un seul broker. Cela ne démontre ni accès finement contrôlé ni disponibilité de production. Les protections restent à établir avant un autre usage.

`make clean`, `make all`, `make traffic` et les services des autres lots ne font pas partie du parcours L0/L1. Revenir à la [synthèse](../synthese.md) après correction et garder la preuve du problème rencontré.
