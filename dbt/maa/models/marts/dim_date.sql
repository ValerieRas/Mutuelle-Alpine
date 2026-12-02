with jours as (
    select unnest(generate_series(
        min(date_survenance),
        max(date_declaration),
        interval 1 day
    ))::date as date_jour
    from {{ ref('stg_sinistres') }}
    where motif_rejet is null
)

select
    date_jour,
    year(date_jour) as annee,
    quarter(date_jour) as trimestre,
    month(date_jour) as mois,
    day(date_jour) as jour_du_mois,
    isoyear(date_jour) as annee_iso,
    week(date_jour) as semaine_iso,
    isodow(date_jour) as jour_semaine_iso
from jours
