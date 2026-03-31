# 02\. Arquitetura Técnica

## Objetivo arquitetural

Definir uma base tecnológica simples de operar, segura e escalável para sustentar cálculo de precificação, governança de regras, rastreabilidade de alterações e integrações corporativas.

## Stack base proposta

*   Backend: Python com Flask.
*   Frontend: aplicação web definida pelo time interno.
*   Banco relacional: PostgreSQL.
*   Hospedagem: Microsoft Azure.
*   Repositório e CI/CD: GitHub e GitHub Actions (ou pipeline corporativo equivalente).

## Componentes macro da solução

1.  Camada web para operação comercial e técnica.
2.  API de aplicação com regras de negócio e orquestração de cálculo.
3.  Banco relacional para persistência transacional e auditoria.
4.  Módulo de documentos e integrações para PDF e cargas externas.
5.  Camada de extração para consumo analítico (BI).

## Princípios de arquitetura

*   Regra de negócio centralizada no servidor.
*   Separação clara entre apresentação, serviço e dados.
*   Persistência integral de dados relevantes de negócio.
*   Rastreabilidade por `audit log` para operações críticas.
*   Baixo acoplamento para permitir evolução de integração e escalabilidade.

## Requisitos não funcionais mínimos

*   Segurança: autenticação, autorização RBAC e proteção de dados sensíveis.
*   Confiabilidade: integridade transacional e consistência de cálculo.
*   Observabilidade: logs de aplicação, integração e auditoria de negócio.
*   Desempenho: resposta adequada para operação diária e consultas internas.
*   Evolutividade: capacidade de incluir novas modalidades e regras sem ruptura.

## Ambientes e entrega

*   Ambiente de desenvolvimento para implementação contínua.
*   Ambiente de homologação para validação com negócio.
*   Ambiente de produção com controle de versão e rastreio de deploy.
*   Esteira de entrega automatizada com validações mínimas de qualidade.

## Diretriz de evolução

A stack pode ser ajustada pelo time interno desde que os requisitos funcionais, de segurança, rastreabilidade e desempenho permaneçam preservados e documentados.