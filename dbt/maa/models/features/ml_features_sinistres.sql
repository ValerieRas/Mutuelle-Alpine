select
    sinistre.id_sinistre,
    sinistre.date_declaration,
    sinistre.montant_declare,
    sinistre.type_sinistre,
    sinistre.canal_declaration,
    date_diff('day', sinistre.date_survenance, sinistre.date_declaration) as delai_declaration_jours,
    month(sinistre.date_survenance) as mois_survenance,
    sinistre.heure_survenance,
    sinistre.nb_tiers,
    sinistre.temoins,
    sinistre.photos_jointes,
    sinistre.constat_amiable,
    cast(case enquete.conclusion
        when 'fraude_confirmee' then 1
        when 'sinistre_legitime' then 0
    end as tinyint) as label,
    assure.age as _audit_age,
    assure.zone as _audit_zone,
    assure.sexe as _audit_sexe
from {{ ref('fct_sinistres') }} as sinistre
left join {{ ref('stg_enquetes') }} as enquete
    on enquete.id_sinistre = sinistre.id_sinistre
left join {{ ref('dim_assure') }} as assure
    on assure.id_assure_pseudo = sinistre.id_assure_pseudo
