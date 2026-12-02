{% macro latest_batch(dataset) %}
(
    select batch_id
    from {{ source('bronze', 'ingestion_batches') }}
    where dataset = '{{ dataset }}'
    order by ingested_at desc, batch_id desc
    limit 1
)
{% endmacro %}
