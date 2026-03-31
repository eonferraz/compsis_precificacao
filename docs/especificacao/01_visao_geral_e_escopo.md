# 01\. Visão Geral e Escopo

## Contexto de negócio

A Compsis executa precificação de projetos de pedágio com apoio de planilhas e controles descentralizados. Esse cenário dificulta rastreabilidade, gera retrabalho e aumenta o risco de divergência entre versões comerciais.

## Problema que a solução resolve

*   Falta de processo único para cliente, oportunidade, cotação e versão.
*   Dependência de arquivos locais sem trilha consistente de alterações.
*   Dificuldade para auditar decisões de preço, regras aplicadas e documentos emitidos.
*   Baixa previsibilidade para integração com ERP e consumo analítico em BI.

## Objetivo do sistema

Implantar uma aplicação web corporativa de precificação, com comportamento próximo a um CRM orientado ao ciclo comercial de pedágio, iniciando por Sicat e Free Flow e preparada para futuras modalidades.

## Escopo incluído nesta fase

*   Cadastro e gestão de clientes, oportunidades, cotações e versões.
*   Execução de precificação no servidor, com governança de regras.
*   Histórico de versões e trilha de auditoria para eventos críticos.
*   Geração e controle de propostas comerciais em PDF.
*   Estrutura de dados pronta para integração com ERP e extração para BI.

## Fora de escopo nesta fase

*   Substituição completa do ERP corporativo.
*   Automação de todos os fluxos legados de uma única vez.
*   Motor analítico avançado fora dos indicadores operacionais e executivos definidos.

## Stakeholders principais

*   Negócio: comercial, engenharia, controladoria e liderança da unidade.
*   Produto: Product Owner e responsáveis pela priorização funcional.
*   Tecnologia: arquitetura, desenvolvimento, dados, segurança e QA.

## Critérios de sucesso do MVP

*   Processo de precificação executado integralmente no sistema para o recorte definido.
*   Versionamento de cotações com comparação rastreável entre versões.
*   Regras de precificação publicadas e aplicadas de forma controlada.
*   Propostas emitidas com vínculo claro à versão de origem.
*   Dados mínimos disponíveis para relatórios internos e integração posterior.