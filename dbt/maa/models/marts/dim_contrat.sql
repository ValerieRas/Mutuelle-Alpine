select
    {{ pseudonymize('id_contrat') }} as id_contrat_pseudo,
    case
        when id_assure is not null then {{ pseudonymize('id_assure') }}
    end as id_assure_pseudo,
    produit,
    formule,
    date_debut,
    date_fin,
    prime_annuelle,
    franchise,
    plafond_garantie
from {{ ref('stg_contrats') }}
