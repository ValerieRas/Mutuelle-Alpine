with faits as (
    select id_sinistre from {{ ref('fct_sinistres') }}
),

features as (
    select id_sinistre from {{ ref('ml_features_sinistres') }}
)

(select id_sinistre from faits except all select id_sinistre from features)
union all
(select id_sinistre from features except all select id_sinistre from faits)
