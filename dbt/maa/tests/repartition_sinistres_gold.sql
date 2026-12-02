with silver as (
    select id_sinistre, source, "partition", "offset", motif_rejet
    from {{ ref('stg_sinistres') }}
),

gold as (
    select id_sinistre, source, "partition", "offset", cast(null as varchar) as motif_rejet
    from {{ ref('fct_sinistres') }}
    union all
    select id_sinistre, source, "partition", "offset", motif_rejet
    from {{ ref('sinistres_rejets') }}
)

-- EXCEPT ALL compare aussi les occurrences : toute ligne perdue ou multipliée fait échouer le test.
(select * from silver except all select * from gold)
union all
(select * from gold except all select * from silver)
