with evenements as (
    select
        try_cast(payload as json) as evenement,
        source,
        "partition",
        "offset",
        ingested_at
    from {{ source('bronze', 'sinistres_events') }}
),

sinistres_types as (
    select
        json_type(evenement) is distinct from 'OBJECT' as json_invalide,
        nullif(trim(evenement ->> 'id_sinistre'), '') as id_sinistre,
        nullif(trim(evenement ->> 'id_contrat'), '') as id_contrat,
        nullif(trim(evenement ->> 'id_prestataire'), '') as id_prestataire,
        try_cast(evenement ->> 'date_survenance' as date) as date_survenance,
        try_cast(evenement ->> 'heure_survenance' as integer) as heure_survenance,
        try_cast(evenement ->> 'date_declaration' as date) as date_declaration,
        nullif(lower(trim(evenement ->> 'type_sinistre')), '') as type_sinistre,
        try_cast(replace(evenement ->> 'montant_declare', ',', '.') as decimal(18, 2)) as montant_declare,
        evenement ->> 'canal_declaration' as canal_declaration,
        evenement ->> 'description' as description,
        try_cast(evenement ->> 'nb_tiers' as integer) as nb_tiers,
        try_cast(evenement ->> 'temoins' as boolean) as temoins,
        try_cast(evenement ->> 'photos_jointes' as integer) as photos_jointes,
        try_cast(evenement ->> 'constat_amiable' as boolean) as constat_amiable,
        source,
        "partition",
        "offset",
        ingested_at
    from evenements
)

select
    sinistres_types.* exclude (json_invalide),
    case
        when json_invalide then 'json_invalide'
        when id_sinistre is null then 'id_sinistre_manquant'
        when id_contrat is null then 'id_contrat_manquant'
        when date_survenance is null or date_declaration is null then 'date_manquante_ou_invalide'
        when date_declaration < date_survenance then 'declaration_avant_survenance'
        when montant_declare is null then 'montant_manquant_ou_invalide'
        when montant_declare < 0 then 'montant_negatif'
        when type_sinistre is null or type_sinistre not in (
            'collision', 'bris_de_glace', 'vol', 'vandalisme', 'incendie_vehicule',
            'degat_des_eaux', 'cambriolage', 'incendie', 'bris_de_glace_hab', 'tempete_grele'
        ) then 'type_sinistre_inconnu'
    end as motif_rejet
from sinistres_types
-- Chaque événement sans identifiant reste traçable avec sa clé technique Bronze.
qualify id_sinistre is null or row_number() over (
    partition by id_sinistre
    order by ingested_at desc, source, "partition", "offset" desc
) = 1
