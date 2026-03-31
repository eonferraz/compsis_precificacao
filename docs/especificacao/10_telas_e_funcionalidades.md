# 10\. Telas e Funcionalidades

## Objetivo

Definir o catalogo de telas do sistema COMPSIS, descrevendo proposito, funcionalidades e operacoes esperadas para cada modulo.

Este documento complementa o modelo funcional e o dicionario de dados, servindo como referencia para desenho de interface, implementacao e validacao com negocio.

## Premissas gerais de experiencia e operacao

*   Toda tela deve respeitar RBAC (permissoes por funcao de usuario).
*   Operacoes criticas devem gerar trilha de auditoria.
*   Listagens devem ter busca, filtros, paginacao e ordenacao.
*   Cadastros de referencia devem adotar padrao de CRUD consistente.
*   Exclusao deve ser logica quando houver historico/relacionamento.
*   Campos obrigatorios e regras de validacao devem ser explicitos na interface.

## Mapa macro de navegacao

1.  Acesso e seguranca
2.  Dashboard e Kanban
3.  Clientes e oportunidades
4.  Cotacoes e versionamento
5.  Precificacao e regras
6.  Propostas e documentos
7.  Relatorios e analises
8.  Integracoes
9.  Administracao e auditoria

## Padrao de tela para CRUD de tabelas dimensao/mestre

Cada tabela dimensao deve ter, no minimo, tres visoes:

1.  Listagem: consulta, filtros e acoes por registro.
2.  Formulario: criacao e edicao.
3.  Detalhe/historico: visualizacao completa e trilha de alteracoes.

Funcionalidades minimas para todos os CRUDs:

*   Criar, visualizar, editar e excluir/inativar.
*   Validacao de unicidade para codigos de negocio.
*   Validacao de dependencias antes de excluir.
*   Controle de ativo/inativo quando aplicavel.
*   Registro de quem criou, alterou e quando alterou.

## Telas de cadastros de referencia (CRUD obrigatorio)

| Grupo | Tela | Tabela(s) | Funcionalidades principais |
| --- | --- | --- | --- |
| Geografia e fiscal | Cadastro de UFs | `ufs` | CRUD completo, filtro por sigla/regiao, bloqueio de exclusao com dependencia. |
| Geografia e fiscal | Cadastro NCM/TIPI (TIPI) | `ncm_tipi` | CRUD de classificacao fiscal com codigo NCM, codigo TIPI e aliquota de IPI correspondente. |
| Comercial | Grupos de Clientes | `grupos_clientes` | CRUD completo com codigo do grupo, segmento, CNPJ raiz, indicadores REIDI/SUFRAMA e observacoes. |
| Comercial | Modalidades/Tipos de Cotacao | `modalidades_pedagio` | CRUD, ativar para novas cotacoes, descricao de regra por modalidade. |
| Engenharia | Tipos de Material | `tipos_material` | CRUD, classificacao para calculo e relatorios. |
| Engenharia | Tipos de Agregacao | `tipos_agregacao` | CRUD, manutencao de tipos (`pista`, `faixa`, `trecho`, `estrutura`). |
| Fluxo | Status de Oportunidade | `status_oportunidade` | CRUD, ordem de exibicao, marcacao de status final. |
| Fluxo | Status de Cotacao | `status_cotacao` | CRUD, ordem de exibicao, marcacao de status final. |
| Fluxo | Status de Proposta | `status_proposta` | CRUD, ordem de exibicao, marcacao de status final. |
| Financeiro | Moedas | `moedas` | CRUD, codigo ISO, simbolo e ativacao para novas referencias. |
| Seguranca | Funcoes (Perfis) | `funcoes` | CRUD de perfis, definicao de funcao de sistema. |
| Seguranca | Permissoes | `permissoes` | CRUD de permissoes por modulo/acao. |
| Seguranca | Matriz Funcao x Permissao | `funcoes_permissoes` | Conceder/revogar permissoes por perfil em grade. |
| Seguranca | Vinculo Usuario x Funcao | `usuarios_funcoes` | Atribuir funcao com vigencia e historico de alteracoes. |
| Seguranca | Usuarios | `usuarios` | CRUD com bloqueio/desbloqueio, gestor, e-mail e politica de senha. |
| Custos | Funcoes HH | `funcoes_hh` | CRUD de funcoes de mao de obra para custo-hora. |
| Custos | Custos HH | `custos_hh` | CRUD com vigencia e referencia por UF/moeda. |
| Custos | Custos de Produto | `custos_produto` | CRUD, referencia temporal, origem (`erp`/`manual`). |
| Fiscal | Tabelas fiscais de impostos (Tabela ICMS, DIFAL e outros) | `impostos` | CRUD de tributos/tabelas fiscais por tipo, esfera, aliquota padrao e status ativo (exceto TIPI). |
| Fiscal | Regras de Imposto | `regras_impostos` | CRUD com vigencia, origem/destino UF e contexto fiscal. |
| Produto | Produtos | `produtos` | CRUD por tipo de produto (`insumo`, `servico`, `produto_acabado`), vinculo NCM/TIPI e status para cotacao. |
| Produto | Estruturas | `estruturas` | CRUD de BOM/revisoes para produtos acabados, com origem e publicacao. |
| Produto | Itens de Estrutura | `itens_estrutura` | CRUD de componentes por estrutura, sequencia e quantidade. |
| Produto | Itens Alternativos de Estrutura | `itens_alternativos` | CRUD de substitutos para insumos/componentes, prioridade e fator de conversao. |
| Precificacao | Pacotes de Regras | `pacotes_regras` | CRUD de pacote, revisao, status e publicacao. |
| Precificacao | Regras de Precificacao | `regras_precificacao` | CRUD de regra, tipo, expressao e ordem padrao. |
| Precificacao | Parametros de Regra | `parametros_regra` | CRUD de parametros tipados por regra. |
| Precificacao | Itens do Pacote de Regra | `itens_pacote_regra` | CRUD de composicao, ordem e sobrescrita de parametros. |

## Telas funcionais do processo comercial e tecnico

### 1\. Login e recuperacao de acesso

**Objetivo**  
Permitir autenticacao segura e iniciar sessao conforme perfil.

**Funcionalidades**

*   Login por usuario e senha.
*   Mensagens de erro sem expor dados sensiveis.
*   Fluxo de recuperacao de acesso.
*   Registro de eventos em `acessos`.

### 2\. Dashboard executivo e operacional

**Objetivo**  
Consolidar visao rapida da operacao.

**Funcionalidades**

*   KPIs de oportunidades, cotacoes, propostas e conversao.
*   Filtros por periodo, modalidade, cliente e responsavel.
*   Atalhos para telas mais usadas.

### 3\. Kanban de oportunidades

**Objetivo**  
Gerenciar pipeline comercial por estagio.

**Funcionalidades**

*   Colunas por `status_oportunidade`.
*   Cards com cliente, valor estimado, responsavel e prazo.
*   Movimentacao entre colunas com validacoes de transicao.
*   Historico de mudanca de status.

### 4\. Tela de clientes

**Objetivo**  
Gerir base comercial e relacionamento.

**Funcionalidades**

*   Aba de grupos de clientes com CRUD para `grupos_clientes` (codigo, nome, segmento, CNPJ raiz, REIDI/SUFRAMA corporativo).
*   Listagem de clientes com busca por razao social, nome fantasia, CNPJ e grupo.
*   Cadastro e edicao de dados cadastrais e fiscais incluindo: `cnpj`, `razao_social`, `nome_fantasia`, `inscricao_estadual`, `regime_tributario`, `possui_reidi`, `possui_suframa`, `codigo_suframa`, `cep`, `logradouro`, `numero_endereco`, `complemento`, `bairro`, `cidade` e `uf`.
*   Gestao de contatos do cliente (`contatos_clientes`).
*   Acesso rapido as oportunidades vinculadas.

### 4.1 Tela de impostos e regras fiscais

**Objetivo**  
Gerir cadastro fiscal para calculo de impostos em precificacao.

**Funcionalidades**

*   CRUD de `ncm_tipi`, onde TIPI representa o cadastro de NCM com a aliquota de IPI correspondente.
*   CRUD de catalogo `impostos` com tipo de tabela fiscal (`TABELA_ICMS`, `DIFAL` e outros), esfera, aliquota e status.
*   CRUD de `regras_impostos` com vigencia, UF origem/destino, NCM/TIPI e opcional por cliente.
*   Busca e filtros por tipo de tabela fiscal, codigo e vigencia.

### 4.2 Tela de produtos e estruturas

**Objetivo**  
Gerir cadastro de produtos tecnicos e suas estruturas.

**Funcionalidades**

*   CRUD de `produtos` com classificacao por tipo (`insumo`, `servico`, `produto_acabado`).
*   Controle de publicacao e revisao em `estruturas` para produtos acabados.
*   CRUD de `itens_estrutura` com componente, sequencia, quantidade e perda percentual.

### 4.3 Tela de itens alternativos

**Objetivo**  
Permitir substituicao controlada de insumos/componentes.

**Funcionalidades**

*   CRUD de `itens_alternativos` vinculado ao item da estrutura original.
*   Parametrizacao de prioridade, fator de conversao e status ativo/inativo.
*   Consulta de alternativas por estrutura, componente e produto substituto.

### 5\. Tela de oportunidades

**Objetivo**  
Registrar e acompanhar demanda comercial ate fechamento.

**Funcionalidades**

*   Cadastro de oportunidade vinculada a cliente.
*   Definicao de responsavel, status, probabilidade e valor estimado.
*   Timeline de evolucao.
*   Conversao da oportunidade em cotacao.

### 6\. Tela de cotacoes (listagem)

**Objetivo**  
Centralizar consulta e acoes das cotacoes.

**Funcionalidades**

*   Filtros por cliente, oportunidade, modalidade, status e periodo.
*   Indicador de versao vigente.
*   Acoes rapidas: abrir em tela inteira (workspace), duplicar, gerar nova versao e gerar proposta.

### 7\. Workspace de cotacao (detalhe e edicao da versao)

**Objetivo**  
Executar o ciclo completo de montagem e calculo da versao.

**Funcionalidades**

*   Workspace sempre em tela inteira (sem drawer lateral para edicao/detalhe da cotacao).
*   Dados gerais da cotacao e da versao.
*   Manutencao de itens da cotacao (`itens_cotacao`).
*   Selecao de pacote de regras e premissas.
*   Execucao do calculo de precificacao no servidor.
*   Exibicao de resultado consolidado (`resultados_cotacao`).
*   Gravacao de memoria de calculo e metadados.

### 8\. Comparador de versoes de cotacao

**Objetivo**  
Permitir analise de impacto entre versoes.

**Funcionalidades**

*   Selecao de duas versoes da mesma cotacao.
*   Diferencas de premissas, itens, custos, precos e margem.
*   Destaque de alteracoes criticas para aprovacao.

### 9\. Aprovacao e publicacao de versao

**Objetivo**  
Controlar governanca da versao antes do envio ao cliente.

**Funcionalidades**

*   Fluxo por status de cotacao.
*   Registro de aprovador, data/hora e justificativa.
*   Bloqueio de edicao apos publicacao (quando definido).

### 10\. Gestao de propostas (PDF)

**Objetivo**  
Gerar e controlar documentos comerciais.

**Funcionalidades**

*   Geracao de proposta PDF a partir de versao especifica.
*   Controle de revisao, status e historico de envio.
*   Armazenamento de hash, caminho e metadados do arquivo.

### 11\. Relatorios e analises

**Objetivo**  
Fornecer leitura gerencial e operacional da operacao.

**Funcionalidades**

*   Relatorios prontos por cliente, modalidade, status e periodo.
*   Visoes de conversao, tempo de ciclo e margem.
*   Filtros avancados e exportacao.

### 12\. Importacoes e integracao com ERP

**Objetivo**  
Controlar entrada de dados externos com rastreabilidade.

**Funcionalidades**

*   Registro de lote de importacao (`importacoes`).
*   Acompanhamento de itens processados/rejeitados (`itens_importacao`).
*   Reprocessamento controlado de cargas com erro.
*   Logs de origem, protocolo e status tecnico.

### 13\. Auditoria operacional

**Objetivo**  
Permitir investigacao de alteracoes criticas.

**Funcionalidades**

*   Consulta de eventos em `auditoria_eventos`.
*   Filtros por entidade, usuario, acao, data e `rastreio_id`.
*   Visualizacao de snapshots antes/depois.

### 14\. Administracao de acesso

**Objetivo**  
Gerenciar identidade e autorizacao no sistema.

**Funcionalidades**

*   Administracao de usuarios, funcoes e permissoes.
*   Gestao de vinculos com vigencia.
*   Bloqueio/desbloqueio e trilha de alteracoes de acesso.

## Regras transversais para todas as telas

*   Estados de carregamento, erro e vazio devem ser tratados.
*   Acoes destrutivas exigem confirmacao explicita.
*   Operacoes assincronas devem retornar feedback claro.
*   Logs funcionais e tecnicos devem ser correlacionaveis.

## Criterios minimos de aceite por tela

1.  Permissoes corretas por perfil.
2.  Campos obrigatorios e validacoes implementados.
3.  Regras de negocio criticas aplicadas no backend.
4.  Auditoria habilitada para acoes sensiveis.
5.  Filtros e consultas com desempenho adequado ao uso diario.

## Relacao com outros documentos

*   Escopo do produto: `01_visao_geral_e_escopo.md`
*   Modelo funcional: `04_modelo_funcional.md`
*   Precificacao: `05_precificacao.md`
*   Relatorios: `06_relatorios_e_analises.md`
*   Banco e dicionario: `08_banco_de_dados.md` e `../dados/dicionario_dados.md`