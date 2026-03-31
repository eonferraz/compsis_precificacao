# 03\. Segurança, Usuários e Acessos

## Objetivo

Estabelecer controles de identidade, acesso e auditoria compatíveis com operação corporativa e com requisitos de rastreabilidade do processo de precificação.

## Autenticação

*   Acesso inicial por login e senha.
*   Modelagem preparada para integração futura com SSO sem refatoração estrutural.
*   Políticas de senha e bloqueio devem ser aplicadas no backend.

## Autorização

*   Controle por função (RBAC), com permissões por ação de negócio.
*   Escopo mínimo de ações: visualizar, criar, editar, excluir, aprovar e exportar.
*   Permissões devem respeitar hierarquia organizacional e segregação de funções.

## Sessão e proteção operacional

*   Controle de expiração de sessão e invalidação de credenciais quando necessário.
*   Registro de tentativas de login, incluindo falhas.
*   Mecanismos de proteção contra abuso de autenticação.

## Auditoria e trilha

Toda ação crítica deve registrar:

*   usuário responsável;
*   data/hora;
*   entidade afetada;
*   alteração aplicada (antes/depois quando pertinente).

O requisito vale especialmente para cotações, versões, parâmetros de precificação, aprovações e integrações.

## Diretriz de dados sensíveis

*   Credenciais devem usar hash robusto com sal.
*   Dados sensíveis em trânsito e em repouso devem ser protegidos.
*   Logs devem preservar capacidade de investigação sem expor informação desnecessária.

## Critério mínimo para o MVP

*   Matriz RBAC publicada e validada com negócio.
*   Trilha de auditoria habilitada para entidades críticas.
*   Usuários ativos e funções administráveis pelo sistema.