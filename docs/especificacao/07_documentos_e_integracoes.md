# 07\. Documentos e Integrações

## Objetivo

Padronizar geração documental e troca de dados com sistemas externos, garantindo rastreabilidade operacional e evolução faseada.

## Geração de propostas

*   Propostas devem ser geradas em PDF com layout padrão Compsis.
*   Cada documento deve estar vinculado à cotação e à versão de origem.
*   Status operacional e histórico de revisão devem ser mantidos por proposta.

## Integridade de documentos

Para cada PDF gerado, registrar no mínimo:

*   identificador da proposta;
*   versão de cotação de origem;
*   hash do arquivo;
*   data/hora de geração;
*   situação atual do documento.

## Integração com ERP

A integração com Protheus deve ser faseável e iniciar pelos dados críticos de precificação:

*   estrutura de produto;
*   PN;
*   custos de referência.

A entrada pode ocorrer por integração automática e, quando necessário, por carga manual controlada.

## Governança de integração

Toda carga externa deve manter trilha de:

*   origem e protocolo;
*   data de referência;
*   status de processamento;
*   rejeições e motivo;
*   possibilidade de reprocessamento controlado.

## Evolução esperada

Após estabilização do fluxo inicial, ampliar integrações para reduzir trabalho manual e aumentar confiabilidade de dados mestres.