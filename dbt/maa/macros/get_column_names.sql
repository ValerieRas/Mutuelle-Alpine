{% macro get_column_names() -%}
    {# dbt-duckdb 1.10 ignore quote: true dans la liste des colonnes de l'INSERT.
       Le correctif est intégré à dbt-duckdb 1.11.1. #}
    ({{ dbt.default__get_column_names() }})
{%- endmacro %}
