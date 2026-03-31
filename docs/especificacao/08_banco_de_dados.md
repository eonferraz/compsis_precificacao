# 08\. Banco de Dados

## Objetivo

Definir diretrizes de persistência para garantir integridade, rastreabilidade e desempenho do sistema de precificação.

## Plataforma

O banco relacional adotado é PostgreSQL, com armazenamento de dados de clientes, oportunidades, cotações, versões, resultados, integrações e auditoria.

O modelo contempla também:

*   cadastro fiscal com `ncm_tipi` (NCM + aliquota de IPI/TIPI) e tabelas de impostos por tipo (`TABELA_ICMS`, `DIFAL`);
*   cadastro de produtos por tipo (`insumo`, `servico`, `produto_acabado`);
*   estruturas técnicas (`BOM`) e tabela de substituição por `itens_alternativos`.

## Princípios de modelagem

*   Modelagem orientada ao processo de negócio.
*   Chaves e relacionamentos explícitos entre entidades.
*   Persistência completa dos dados relevantes para operação e auditoria.
*   Separação entre estado atual e histórico de alterações.

## Rastreabilidade histórica

As tabelas transacionais mantêm o estado atual. O histórico de alterações deve ser registrado em `audit log`, contendo entidade, chave, usuário, data/hora e snapshots antes/depois quando aplicável.

## Integridade e desempenho

*   Definir constraints de unicidade para códigos de negócio.
*   Definir chaves estrangeiras para garantir consistência relacional.
*   Indexar filtros frequentes de operação e análise.
*   Monitorar crescimento de tabelas de auditoria e integração.

## Governança de mudança de schema

*   Toda alteração estrutural deve ser versionada e rastreável.
*   Evoluções devem preservar compatibilidade com consultas e integrações ativas.
*   Ajustes de tipos e precisão numérica devem ser validados com negócio.

## Referência complementar

O detalhamento completo de tabelas, campos e relacionamentos está em `docs/dados/dicionario_dados.md`.