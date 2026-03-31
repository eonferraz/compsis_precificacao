# Dicionário de Dados - COMPSIS

## 0\. Como usar este documento/

Este dicionário deve ser lido como referência oficial de estrutura de dados do projeto.

*   As seções iniciais explicam premissas de modelagem e governança.
*   O mapa de tabelas ajuda na visão macro por domínio.
*   O dicionário por tabela detalha campos funcionais e tipos PostgreSQL.

## 1\. Objetivo

Este documento define o racional de modelagem e o dicionário de dados do sistema de precificação.

A proposta foi estruturada para sustentar o fluxo comercial completo, a engenharia de produtos, o cálculo de custos e impostos, o controle de acesso e o histórico de alterações, com foco em consistência operacional e rastreabilidade.

## 2\. Convenções de nomenclatura

*   Nomes de tabelas e campos em `snake_case`, em português.
*   Tabelas sem prefixos técnicos (`seg_`, `dom_`, `cad_` etc.).
*   Nomes simples e curtos, mantendo clareza funcional.
*   Tabelas no plural quando representarem conjuntos de negócio.
*   Chaves primárias de negócio com sufixo `_id` (UUID).

## 3\. Rastreabilidade por Audit Log

O histórico de alterações será controlado por `audit log`, centralizado na tabela `auditoria_eventos`. Assim, as tabelas de negócio mantêm apenas o estado atual, enquanto o histórico de mudanças (quem alterou, quando alterou e o que mudou) fica consolidado no log de auditoria.

### 3.1 Campos operacionais padrão (tabelas de negócio)

| Campo | Tipo PostgreSQL | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `*_id` | `uuid` | Sim | Identificador do registro de negócio |
| `criado_em` | `timestamptz` | Sim | Data/hora de criação |
| `atualizado_em` | `timestamptz` | Sim | Data/hora da última atualização |
| `criado_por_usuario_id` | `uuid` | Não | Usuário que criou o registro |
| `atualizado_por_usuario_id` | `uuid` | Não | Usuário que atualizou o registro |
| `excluido_em` | `timestamptz` | Não | Data/hora de exclusão lógica (quando aplicável) |
| `excluido_por_usuario_id` | `uuid` | Não | Usuário responsável pela exclusão lógica |

### 3.2 Regras operacionais de audit log

*   Toda operação de `insert`, `update` e `delete` em tabelas de negócio deve gerar evento em `auditoria_eventos`.
*   Eventos devem registrar entidade, chave do registro, usuário, data/hora, payload anterior e payload posterior.
*   A captura pode ser feita por trigger no banco, por camada de serviço da API, ou por abordagem híbrida.
*   Alterações em massa devem manter `rastreio_id` para correlação.

## 4\. Racional de tabelas

### 4.1 Comercial

O núcleo comercial usa `grupos_clientes`, `clientes`, `oportunidades`, `cotacoes`, `versoes_cotacao` e `propostas`. Essa sequência espelha o processo real de venda e garante rastreabilidade desde a origem da demanda até o documento entregue.

### 4.2 Produtos e estrutura técnica

`produtos`, `estruturas`, `itens_estrutura` e `itens_alternativos` suportam lista técnica, composição e reaproveitamento de componentes em diferentes cotações. Produtos podem ser do tipo `insumo`, `servico` ou `produto_acabado` (com estrutura técnica/BOM). O vínculo com `ncm_tipi` e `ufs` permite cálculo tributário e logístico consistente.

### 4.3 Custos e impostos

`custos_produto` e `custos_hh` tratam custos de material e mão de obra de forma separada, facilitando atualização independente. `ncm_tipi` concentra a classificação fiscal (NCM/TIPI) com alíquota de IPI. `impostos` e `regras_impostos` tratam demais tabelas fiscais por combinação de UF, classificação fiscal e contexto comercial, como `TABELA_ICMS` e `DIFAL`.

### 4.4 Segurança e acessos

`usuarios`, `funcoes`, `permissoes`, `funcoes_permissoes`, `usuarios_funcoes` e `acessos` suportam autenticação, autorização e trilha de acesso. Essa estrutura permite governança por perfil e auditoria operacional.

### 4.5 Precificação e execução

`itens_cotacao` e `resultados_cotacao` consolidam o cálculo efetivo por versão, preservando memória de cálculo e resultado final. Regras de cálculo ficam em `pacotes_regras`, `regras_precificacao`, `parametros_regra` e `itens_pacote_regra`.

### 4.6 Integração e auditoria

`importacoes` e `itens_importacao` registram cargas de ERP (como Protheus) com status e rastreio. `auditoria_eventos` centraliza evidências de operações críticas para investigação e conformidade.

## 5\. Mapa de tabelas

| Tabela | Finalidade principal |
| --- | --- |
| `ufs` | Referência geográfica para logística e tributação |
| `ncm_tipi` | Classificação fiscal de produtos |
| `modalidades_pedagio` | Modalidades funcionais de precificação |
| `tipos_material` | Classificação de material (terceiros, cliente, compsis) |
| `tipos_agregacao` | Tipos de agregação técnica (pista, faixa, trecho, estrutura) |
| `status_oportunidade` | Catálogo de status da oportunidade |
| `status_cotacao` | Catálogo de status da cotação/versão |
| `status_proposta` | Catálogo de status da proposta |
| `moedas` | Catálogo de moedas de referência |
| `grupos_clientes` | Segmentação comercial de clientes |
| `clientes` | Cadastro principal de clientes |
| `contatos_clientes` | Contatos comerciais por cliente |
| `usuarios` | Usuários do sistema |
| `funcoes` | Funções/perfis de acesso |
| `permissoes` | Permissões atômicas do sistema |
| `funcoes_permissoes` | Matriz de permissões por função |
| `usuarios_funcoes` | Vínculo usuário x função |
| `acessos` | Log de acesso e autenticação |
| `funcoes_hh` | Funções de mão de obra para custo hora |
| `custos_hh` | Custo de hora por função |
| `produtos` | Cadastro de produto/serviço técnico |
| `estruturas` | Estruturas técnicas (BOM) por produto |
| `itens_estrutura` | Componentes de cada estrutura |
| `itens_alternativos` | Substitutos possíveis para itens de estrutura |
| `custos_produto` | Histórico de custos por produto |
| `impostos` | Catálogo de impostos e tributos |
| `regras_impostos` | Regras tributárias por contexto |
| `oportunidades` | Processo comercial antes da cotação |
| `cotacoes` | Cabeçalho da cotação |
| `versoes_cotacao` | Histórico de versões da cotação |
| `itens_cotacao` | Itens calculados da versão |
| `resultados_cotacao` | Totais e margens da versão |
| `pacotes_regras` | Pacotes versionados de regras |
| `regras_precificacao` | Regras individuais de cálculo |
| `parametros_regra` | Parâmetros de cada regra |
| `itens_pacote_regra` | Ordem e composição do pacote |
| `propostas` | Documentos gerados (PDF) por versão |
| `importacoes` | Controle de lotes de integração |
| `itens_importacao` | Itens processados por lote |
| `auditoria_eventos` | Log de auditoria de ações críticas |

## 6\. Dicionário por tabela

Os campos operacionais padrão descritos na seção 3.1 se aplicam a todas as tabelas de negócio abaixo.  
Cada tabela desta seção apresenta seus campos funcionais com tipo de dado PostgreSQL.

### 6.1 Referências

#### `ufs`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `uf_id` | `uuid` | Sim | Identificador de negócio da UF |
| `sigla` | `char(2)` | Sim | Sigla da UF |
| `nome` | `varchar(60)` | Sim | Nome da unidade federativa |
| `regiao` | `varchar(20)` | Não | Região geográfica |
| `codigo_ibge` | `varchar(2)` | Não | Código oficial |

#### `ncm_tipi`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `ncm_tipi_id` | `uuid` | Sim | Identificador da classificação |
| `codigo_ncm` | `varchar(10)` | Sim | Código NCM |
| `codigo_tipi` | `varchar(10)` | Não | Código TIPI |
| `descricao` | `text` | Sim | Descrição fiscal |
| `aliquota_ipi_padrao` | `numeric(7,4)` | Não | Alíquota padrão de IPI |

#### `modalidades_pedagio`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `modalidade_pedagio_id` | `uuid` | Sim | Identificador da modalidade |
| `codigo` | `varchar(30)` | Sim | Código curto (`sicat`, `free_flow`) |
| `nome` | `varchar(100)` | Sim | Nome da modalidade |
| `descricao` | `text` | Não | Descrição funcional |
| `ativa_para_novas_cotacoes` | `boolean` | Sim | Uso para novas cotações |

#### `tipos_material`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `tipo_material_id` | `uuid` | Sim | Identificador do tipo |
| `codigo` | `varchar(30)` | Sim | Código do tipo |
| `nome` | `varchar(80)` | Sim | Nome de exibição |
| `descricao` | `text` | Não | Descrição complementar |

#### `tipos_agregacao`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `tipo_agregacao_id` | `uuid` | Sim | Identificador do tipo |
| `codigo` | `varchar(30)` | Sim | Código (`pista`, `faixa`, `trecho`, `estrutura`) |
| `nome` | `varchar(80)` | Sim | Nome de exibição |
| `descricao` | `text` | Não | Descrição complementar |

#### `status_oportunidade`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `status_oportunidade_id` | `uuid` | Sim | Identificador do status |
| `codigo` | `varchar(30)` | Sim | Código do status |
| `nome` | `varchar(80)` | Sim | Nome do status |
| `ordem_exibicao` | `smallint` | Sim | Ordem de exibição |
| `status_final` | `boolean` | Sim | Indica estado terminal |

#### `status_cotacao`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `status_cotacao_id` | `uuid` | Sim | Identificador do status |
| `codigo` | `varchar(30)` | Sim | Código do status |
| `nome` | `varchar(80)` | Sim | Nome do status |
| `ordem_exibicao` | `smallint` | Sim | Ordem de exibição |
| `status_final` | `boolean` | Sim | Indica estado terminal |

#### `status_proposta`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `status_proposta_id` | `uuid` | Sim | Identificador do status |
| `codigo` | `varchar(30)` | Sim | Código do status |
| `nome` | `varchar(80)` | Sim | Nome do status |
| `ordem_exibicao` | `smallint` | Sim | Ordem de exibição |
| `status_final` | `boolean` | Sim | Indica estado terminal |

#### `moedas`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `moeda_id` | `uuid` | Sim | Identificador da moeda |
| `codigo_iso` | `char(3)` | Sim | Código ISO da moeda |
| `nome` | `varchar(40)` | Sim | Nome da moeda |
| `simbolo` | `varchar(5)` | Não | Símbolo de exibição |

### 6.2 Comercial

#### `grupos_clientes`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `grupo_cliente_id` | `uuid` | Sim | Identificador do grupo |
| `codigo_grupo` | `varchar(30)` | Sim | Código interno do grupo |
| `nome_grupo` | `varchar(120)` | Sim | Nome comercial do grupo |
| `segmento` | `varchar(80)` | Não | Segmentação de mercado |
| `cnpj_raiz` | `char(8)` | Não | CNPJ raiz para consolidação econômica |
| `reidi_corporativo` | `boolean` | Sim | Indica benefício REIDI no nível do grupo |
| `suframa_corporativo` | `boolean` | Sim | Indica inscrição SUFRAMA no nível do grupo |
| `observacoes` | `text` | Não | Observações do grupo |

#### `clientes`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `cliente_id` | `uuid` | Sim | Identificador do cliente |
| `grupo_cliente_id` | `uuid` | Não | FK para `grupos_clientes.grupo_cliente_id` |
| `codigo_cliente` | `varchar(40)` | Sim | Código interno do cliente |
| `razao_social` | `varchar(180)` | Sim | Razão social |
| `nome_fantasia` | `varchar(180)` | Não | Nome fantasia |
| `cnpj` | `char(14)` | Sim | CNPJ do cliente (somente números) |
| `inscricao_estadual` | `varchar(20)` | Não | Inscrição estadual do cliente |
| `regime_tributario` | `varchar(30)` | Não | Regime tributário do cliente |
| `possui_reidi` | `boolean` | Sim | Indica se cliente possui benefício REIDI |
| `possui_suframa` | `boolean` | Sim | Indica se cliente possui inscrição SUFRAMA |
| `codigo_suframa` | `varchar(20)` | Não | Número/código de inscrição SUFRAMA |
| `cep` | `char(8)` | Não | CEP do endereço (somente números) |
| `logradouro` | `varchar(180)` | Não | Logradouro do cliente |
| `numero_endereco` | `varchar(20)` | Não | Número do endereço |
| `complemento` | `varchar(120)` | Não | Complemento do endereço |
| `bairro` | `varchar(120)` | Não | Bairro do endereço |
| `cidade` | `varchar(120)` | Não | Cidade do endereço |
| `uf_id` | `uuid` | Não | FK para `ufs.uf_id` |
| `observacoes` | `text` | Não | Observações gerais |

#### `contatos_clientes`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `contato_cliente_id` | `uuid` | Sim | Identificador do contato |
| `cliente_id` | `uuid` | Sim | FK para `clientes.cliente_id` |
| `nome_contato` | `varchar(150)` | Sim | Nome do contato |
| `email` | `varchar(150)` | Não | E-mail do contato |
| `telefone` | `varchar(30)` | Não | Telefone do contato |
| `cargo` | `varchar(80)` | Não | Cargo da pessoa no cliente |
| `contato_principal` | `boolean` | Sim | Indica contato principal |

#### `oportunidades`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `oportunidade_id` | `uuid` | Sim | Identificador da oportunidade |
| `cliente_id` | `uuid` | Sim | FK para `clientes.cliente_id` |
| `status_oportunidade_id` | `uuid` | Sim | FK para `status_oportunidade.status_oportunidade_id` |
| `codigo_oportunidade` | `varchar(40)` | Sim | Código interno |
| `nome_oportunidade` | `varchar(180)` | Sim | Nome comercial |
| `descricao` | `text` | Não | Descrição da oportunidade |
| `responsavel_usuario_id` | `uuid` | Sim | FK para `usuarios.usuario_id` |
| `probabilidade_fechamento` | `numeric(5,2)` | Não | Probabilidade (%) |
| `valor_estimado` | `numeric(18,2)` | Não | Valor estimado |
| `data_abertura` | `date` | Sim | Data de abertura |
| `data_fechamento_prevista` | `date` | Não | Data prevista |
| `data_fechamento_real` | `date` | Não | Data real |

#### `cotacoes`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `cotacao_id` | `uuid` | Sim | Identificador da cotação |
| `oportunidade_id` | `uuid` | Sim | FK para `oportunidades.oportunidade_id` |
| `modalidade_pedagio_id` | `uuid` | Sim | FK para `modalidades_pedagio.modalidade_pedagio_id` |
| `codigo_cotacao` | `varchar(40)` | Sim | Código da cotação |
| `nome_cotacao` | `varchar(180)` | Sim | Nome de exibição |
| `responsavel_usuario_id` | `uuid` | Sim | FK para `usuarios.usuario_id` |
| `versao_vigente_numero` | `integer` | Sim | Número da versão vigente |
| `data_base_referencia` | `date` | Não | Data base comercial/técnica |
| `observacoes` | `text` | Não | Observações gerais |

#### `versoes_cotacao`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `versao_cotacao_id` | `uuid` | Sim | Identificador da versão |
| `cotacao_id` | `uuid` | Sim | FK para `cotacoes.cotacao_id` |
| `status_cotacao_id` | `uuid` | Sim | FK para `status_cotacao.status_cotacao_id` |
| `numero_versao` | `integer` | Sim | Sequencial da versão |
| `pacote_regra_id` | `uuid` | Sim | FK para `pacotes_regras.pacote_regra_id` |
| `origem_custo` | `varchar(30)` | Sim | Origem dos custos |
| `data_referencia_custo` | `date` | Não | Referência de custo |
| `premissas_json` | `jsonb` | Não | Premissas aplicadas |
| `observacoes` | `text` | Não | Observações da versão |

#### `propostas`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `proposta_id` | `uuid` | Sim | Identificador da proposta |
| `versao_cotacao_id` | `uuid` | Sim | FK para `versoes_cotacao.versao_cotacao_id` |
| `status_proposta_id` | `uuid` | Sim | FK para `status_proposta.status_proposta_id` |
| `numero_proposta` | `varchar(50)` | Sim | Número da proposta |
| `revisao_proposta` | `integer` | Sim | Revisão do documento |
| `nome_arquivo_pdf` | `varchar(255)` | Sim | Nome do arquivo |
| `caminho_arquivo_pdf` | `text` | Sim | Caminho/URI do arquivo |
| `hash_arquivo_pdf` | `char(64)` | Sim | Hash do arquivo |
| `tamanho_arquivo_bytes` | `bigint` | Sim | Tamanho em bytes |
| `gerado_em` | `timestamptz` | Sim | Data/hora de geração |
| `enviado_em` | `timestamptz` | Não | Data/hora de envio |

### 6.3 Segurança e acessos

#### `usuarios`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `usuario_id` | `uuid` | Sim | Identificador do usuário |
| `login` | `varchar(60)` | Sim | Login único |
| `nome_completo` | `varchar(150)` | Sim | Nome completo |
| `email` | `varchar(150)` | Sim | E-mail corporativo |
| `senha_hash` | `varchar(255)` | Sim | Hash da senha |
| `senha_algoritmo` | `varchar(30)` | Sim | Algoritmo de hash |
| `usuario_gestor_id` | `uuid` | Não | FK para `usuarios.usuario_id` |
| `ultimo_login_em` | `timestamptz` | Não | Último login |
| `bloqueado` | `boolean` | Sim | Bloqueio do usuário |

#### `funcoes`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `funcao_id` | `uuid` | Sim | Identificador da função/perfil |
| `codigo_funcao` | `varchar(40)` | Sim | Código da função |
| `nome_funcao` | `varchar(80)` | Sim | Nome da função |
| `descricao` | `text` | Não | Descrição da função |
| `funcao_sistema` | `boolean` | Sim | Indica função interna |

#### `permissoes`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `permissao_id` | `uuid` | Sim | Identificador da permissão |
| `codigo_permissao` | `varchar(120)` | Sim | Código único da permissão |
| `modulo` | `varchar(50)` | Sim | Módulo funcional |
| `acao` | `varchar(30)` | Sim | Ação permitida |
| `descricao` | `text` | Não | Detalhe da permissão |

#### `funcoes_permissoes`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `funcao_permissao_id` | `uuid` | Sim | Identificador do vínculo |
| `funcao_id` | `uuid` | Sim | FK para `funcoes.funcao_id` |
| `permissao_id` | `uuid` | Sim | FK para `permissoes.permissao_id` |
| `permitido` | `boolean` | Sim | Concessão da permissão |

#### `usuarios_funcoes`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `usuario_funcao_id` | `uuid` | Sim | Identificador do vínculo |
| `usuario_id` | `uuid` | Sim | FK para `usuarios.usuario_id` |
| `funcao_id` | `uuid` | Sim | FK para `funcoes.funcao_id` |
| `data_inicio` | `date` | Sim | Início da vigência do vínculo |
| `data_fim` | `date` | Não | Fim da vigência do vínculo |

#### `acessos`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `acesso_id` | `uuid` | Sim | Identificador do evento de acesso |
| `usuario_id` | `uuid` | Não | FK para `usuarios.usuario_id` |
| `tipo_evento` | `varchar(30)` | Sim | Tipo (`login`, `logout`, `falha_login`) |
| `sucesso` | `boolean` | Sim | Resultado do evento |
| `ip_origem` | `inet` | Não | IP de origem |
| `agente_usuario` | `text` | Não | User-agent da sessão |
| `ocorrido_em` | `timestamptz` | Sim | Data/hora do evento |

### 6.4 Produtos, estrutura e custos

#### `produtos`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `produto_id` | `uuid` | Sim | Identificador do produto |
| `codigo_produto` | `varchar(60)` | Sim | Código interno |
| `codigo_externo` | `varchar(60)` | Não | Código no ERP |
| `pn` | `varchar(80)` | Não | Part Number |
| `descricao` | `text` | Sim | Descrição técnica/comercial |
| `tipo_produto` | `varchar(20)` | Sim | Tipo (`insumo`, `servico`, `produto_acabado`) |
| `ncm_tipi_id` | `uuid` | Não | FK para `ncm_tipi.ncm_tipi_id` |
| `unidade_medida` | `varchar(20)` | Sim | Unidade padrão |
| `permite_estrutura` | `boolean` | Sim | Se aceita estrutura técnica/BOM (`true` para produto acabado) |
| `ativo_para_cotacao` | `boolean` | Sim | Disponível para uso |

#### `estruturas`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `estrutura_id` | `uuid` | Sim | Identificador da estrutura |
| `produto_id` | `uuid` | Sim | FK para `produtos.produto_id` |
| `codigo_estrutura` | `varchar(60)` | Sim | Código da estrutura |
| `nome_estrutura` | `varchar(120)` | Sim | Nome da estrutura |
| `revisao_estrutura` | `varchar(20)` | Sim | Revisão da estrutura |
| `origem_estrutura` | `varchar(30)` | Sim | Origem (`erp`, `manual`) |
| `publicada` | `boolean` | Sim | Estrutura liberada para uso |

#### `itens_estrutura`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `item_estrutura_id` | `uuid` | Sim | Identificador do componente |
| `estrutura_id` | `uuid` | Sim | FK para `estruturas.estrutura_id` |
| `produto_componente_id` | `uuid` | Sim | FK para `produtos.produto_id` |
| `sequencia` | `integer` | Sim | Ordem do componente |
| `quantidade` | `numeric(18,6)` | Sim | Quantidade do componente |
| `unidade_medida` | `varchar(20)` | Sim | Unidade da quantidade |
| `perda_percentual` | `numeric(7,4)` | Não | Perda técnica prevista |

#### `itens_alternativos`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `item_alternativo_id` | `uuid` | Sim | Identificador do item alternativo |
| `item_estrutura_id` | `uuid` | Sim | FK para `itens_estrutura.item_estrutura_id` |
| `produto_alternativo_id` | `uuid` | Sim | FK para `produtos.produto_id` (substituto homologado) |
| `prioridade_substituicao` | `smallint` | Sim | Ordem de tentativa de substituição |
| `fator_conversao` | `numeric(18,6)` | Sim | Fator de conversão do alternativo para o item original |
| `ativo` | `boolean` | Sim | Indica se alternativa está habilitada |
| `observacao` | `text` | Não | Justificativa/restrição de uso |

#### `funcoes_hh`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `funcao_hh_id` | `uuid` | Sim | Identificador da função de mão de obra |
| `codigo_funcao_hh` | `varchar(40)` | Sim | Código da função |
| `nome_funcao_hh` | `varchar(100)` | Sim | Nome da função |
| `descricao` | `text` | Não | Observações da função |

#### `custos_hh`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `custo_hh_id` | `uuid` | Sim | Identificador do custo de HH |
| `funcao_hh_id` | `uuid` | Sim | FK para `funcoes_hh.funcao_hh_id` |
| `uf_id` | `uuid` | Não | FK para `ufs.uf_id` |
| `moeda_id` | `uuid` | Sim | FK para `moedas.moeda_id` |
| `valor_hora` | `numeric(18,4)` | Sim | Custo da hora |
| `data_referencia` | `date` | Sim | Data de referência do custo |
| `origem_custo` | `varchar(30)` | Sim | Origem do valor |

#### `custos_produto`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `custo_produto_id` | `uuid` | Sim | Identificador do custo de produto |
| `produto_id` | `uuid` | Sim | FK para `produtos.produto_id` |
| `uf_id` | `uuid` | Não | FK para `ufs.uf_id` |
| `moeda_id` | `uuid` | Sim | FK para `moedas.moeda_id` |
| `custo_material_unitario` | `numeric(18,4)` | Sim | Custo unitário de material |
| `custo_logistica_unitario` | `numeric(18,4)` | Não | Custo logístico unitário |
| `custo_total_unitario` | `numeric(18,4)` | Sim | Custo unitário total |
| `data_referencia_custo` | `date` | Sim | Data de referência |
| `origem_custo` | `varchar(30)` | Sim | Origem (`erp`, `manual`) |

### 6.5 Impostos

#### `impostos`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `imposto_id` | `uuid` | Sim | Identificador do imposto |
| `codigo_imposto` | `varchar(30)` | Sim | Código (`icms`, `difal`, `pis`, `cofins`, etc.) |
| `nome_imposto` | `varchar(80)` | Sim | Nome do imposto |
| `tipo_tabela_fiscal` | `varchar(30)` | Sim | Tipo (`TABELA_ICMS`, `DIFAL`, outros) |
| `esfera` | `varchar(20)` | Sim | Esfera (`federal`, `estadual`, `municipal`) |
| `aliquota_padrao` | `numeric(7,4)` | Não | Alíquota padrão |
| `ativo` | `boolean` | Sim | Indica se a tabela fiscal está habilitada para uso |
| `descricao` | `text` | Não | Descrição técnica |

#### `regras_impostos`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `regra_imposto_id` | `uuid` | Sim | Identificador da regra |
| `imposto_id` | `uuid` | Sim | FK para `impostos.imposto_id` |
| `uf_origem_id` | `uuid` | Não | FK para `ufs.uf_id` |
| `uf_destino_id` | `uuid` | Não | FK para `ufs.uf_id` |
| `ncm_tipi_id` | `uuid` | Não | FK para `ncm_tipi.ncm_tipi_id` |
| `cliente_id` | `uuid` | Não | FK para `clientes.cliente_id` |
| `aliquota_aplicada` | `numeric(7,4)` | Sim | Alíquota efetiva |
| `base_calculo_percentual` | `numeric(7,4)` | Não | Percentual de base de cálculo |
| `vigencia_regra_inicio` | `date` | Sim | Início da vigência fiscal |
| `vigencia_regra_fim` | `date` | Não | Fim da vigência fiscal |

### 6.6 Precificação

#### `itens_cotacao`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `item_cotacao_id` | `uuid` | Sim | Identificador do item da versão |
| `versao_cotacao_id` | `uuid` | Sim | FK para `versoes_cotacao.versao_cotacao_id` |
| `produto_id` | `uuid` | Não | FK para `produtos.produto_id` |
| `estrutura_id` | `uuid` | Não | FK para `estruturas.estrutura_id` |
| `tipo_material_id` | `uuid` | Sim | FK para `tipos_material.tipo_material_id` |
| `tipo_agregacao_id` | `uuid` | Sim | FK para `tipos_agregacao.tipo_agregacao_id` |
| `chave_agregacao` | `varchar(80)` | Não | Código da pista/faixa/trecho/estrutura |
| `descricao_item` | `text` | Sim | Descrição do item |
| `quantidade` | `numeric(18,4)` | Sim | Quantidade |
| `custo_unitario` | `numeric(18,4)` | Sim | Custo unitário |
| `preco_unitario` | `numeric(18,4)` | Sim | Preço unitário |
| `desconto_percentual` | `numeric(7,4)` | Não | Desconto aplicado |
| `origem_custo` | `varchar(30)` | Sim | Origem do custo |

#### `resultados_cotacao`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `resultado_cotacao_id` | `uuid` | Sim | Identificador do resultado |
| `versao_cotacao_id` | `uuid` | Sim | FK para `versoes_cotacao.versao_cotacao_id` |
| `subtotal_terceiros` | `numeric(18,2)` | Sim | Total de itens de terceiros |
| `subtotal_cliente` | `numeric(18,2)` | Sim | Total de itens do cliente |
| `subtotal_compsis` | `numeric(18,2)` | Sim | Total de itens Compsis |
| `impostos_total` | `numeric(18,2)` | Não | Total de impostos |
| `frete_total` | `numeric(18,2)` | Não | Total de frete |
| `total_custo` | `numeric(18,2)` | Sim | Custo total |
| `total_preco` | `numeric(18,2)` | Sim | Preço total |
| `margem_bruta_percentual` | `numeric(7,4)` | Sim | Margem bruta (%) |
| `memoria_calculo_json` | `jsonb` | Não | Memória detalhada de cálculo |

#### `pacotes_regras`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `pacote_regra_id` | `uuid` | Sim | Identificador do pacote de regras |
| `modalidade_pedagio_id` | `uuid` | Sim | FK para `modalidades_pedagio.modalidade_pedagio_id` |
| `codigo_pacote` | `varchar(40)` | Sim | Código do pacote |
| `nome_pacote` | `varchar(120)` | Sim | Nome do pacote |
| `numero_revisao` | `integer` | Sim | Revisão do pacote |
| `status_pacote` | `varchar(20)` | Sim | Situação do pacote |
| `publicado_em` | `timestamptz` | Não | Data de publicação |

#### `regras_precificacao`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `regra_precificacao_id` | `uuid` | Sim | Identificador da regra |
| `codigo_regra` | `varchar(60)` | Sim | Código da regra |
| `nome_regra` | `varchar(120)` | Sim | Nome funcional da regra |
| `tipo_regra` | `varchar(20)` | Sim | Tipo (`formula`, `parametro`, `script`) |
| `expressao_regra` | `text` | Sim | Expressão/referência de execução |
| `ordem_padrao` | `smallint` | Sim | Ordem padrão de execução |
| `ativa_para_novas_cotacoes` | `boolean` | Sim | Uso em novas versões |

#### `parametros_regra`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `parametro_regra_id` | `uuid` | Sim | Identificador do parâmetro |
| `regra_precificacao_id` | `uuid` | Sim | FK para `regras_precificacao.regra_precificacao_id` |
| `nome_parametro` | `varchar(80)` | Sim | Nome do parâmetro |
| `tipo_parametro` | `varchar(20)` | Sim | Tipo de dado do parâmetro |
| `valor_texto` | `varchar(255)` | Não | Valor textual |
| `valor_numerico` | `numeric(18,6)` | Não | Valor numérico |
| `valor_booleano` | `boolean` | Não | Valor booleano |
| `unidade_medida` | `varchar(20)` | Não | Unidade associada |

#### `itens_pacote_regra`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `item_pacote_regra_id` | `uuid` | Sim | Identificador do item de pacote |
| `pacote_regra_id` | `uuid` | Sim | FK para `pacotes_regras.pacote_regra_id` |
| `regra_precificacao_id` | `uuid` | Sim | FK para `regras_precificacao.regra_precificacao_id` |
| `ordem_execucao` | `smallint` | Sim | Ordem da regra dentro do pacote |
| `sobrescreve_padrao` | `boolean` | Sim | Indica override de parâmetros |
| `parametro_sobrescrito_json` | `jsonb` | Não | Parâmetros sobrescritos |

### 6.7 Integração e auditoria

#### `importacoes`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `importacao_id` | `uuid` | Sim | Identificador do lote |
| `sistema_origem` | `varchar(30)` | Sim | Sistema origem (`protheus`, etc.) |
| `tipo_carga` | `varchar(30)` | Sim | Tipo de carga |
| `protocolo_origem` | `varchar(80)` | Não | Protocolo externo |
| `status_processamento` | `varchar(20)` | Sim | Situação da importação |
| `iniciado_em` | `timestamptz` | Sim | Início do processamento |
| `finalizado_em` | `timestamptz` | Não | Fim do processamento |
| `quantidade_registros` | `integer` | Não | Quantidade recebida |
| `quantidade_rejeitados` | `integer` | Não | Quantidade rejeitada |
| `detalhes_json` | `jsonb` | Não | Detalhes técnicos da carga |

#### `itens_importacao`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `item_importacao_id` | `uuid` | Sim | Identificador do item do lote |
| `importacao_id` | `uuid` | Sim | FK para `importacoes.importacao_id` |
| `codigo_produto` | `varchar(60)` | Não | Código do produto no ERP |
| `pn` | `varchar(80)` | Não | PN importado |
| `descricao_item` | `text` | Não | Descrição recebida |
| `status_item` | `varchar(20)` | Sim | Situação do item |
| `mensagem_erro` | `text` | Não | Erro de processamento |
| `payload_origem_json` | `jsonb` | Não | Registro bruto de origem |

#### `auditoria_eventos`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `auditoria_evento_id` | `uuid` | Sim | Identificador do evento |
| `entidade_nome` | `varchar(80)` | Sim | Tabela/entidade auditada |
| `entidade_id` | `uuid` | Não | Identificador de negócio da entidade |
| `entidade_chave` | `varchar(120)` | Não | Chave textual do registro afetado (quando não houver UUID) |
| `acao` | `varchar(30)` | Sim | Ação executada |
| `usuario_id` | `uuid` | Não | Usuário responsável |
| `data_hora_evento` | `timestamptz` | Sim | Data/hora do evento |
| `ip_origem` | `inet` | Não | Endereço IP |
| `origem_aplicacao` | `varchar(50)` | Não | Origem técnica |
| `dados_antes_json` | `jsonb` | Não | Snapshot anterior |
| `dados_depois_json` | `jsonb` | Não | Snapshot posterior |
| `rastreio_id` | `uuid` | Não | Correlation ID |
| `observacao` | `text` | Não | Complemento do evento |

## 7\. Relacionamentos principais

*   `grupos_clientes` 1:N `clientes`
*   `clientes` 1:N `contatos_clientes`
*   `clientes` 1:N `oportunidades`
*   `oportunidades` 1:N `cotacoes`
*   `cotacoes` 1:N `versoes_cotacao`
*   `versoes_cotacao` 1:N `itens_cotacao`
*   `versoes_cotacao` 1:1 `resultados_cotacao`
*   `versoes_cotacao` 1:N `propostas`
*   `produtos` 1:N `estruturas`
*   `estruturas` 1:N `itens_estrutura`
*   `itens_estrutura` 1:N `itens_alternativos`
*   `produtos` 1:N `custos_produto`
*   `produtos` 1:N `itens_alternativos` (como produto substituto)
*   `funcoes_hh` 1:N `custos_hh`
*   `impostos` 1:N `regras_impostos`
*   `ncm_tipi` 1:N `produtos`
*   `usuarios` N:N `funcoes` via `usuarios_funcoes`
*   `funcoes` N:N `permissoes` via `funcoes_permissoes`

## 8\. Observações para implementação

*   Criar constraints para unicidade de códigos de negócio (`codigo_*`) e `cnpj` em `clientes` conforme regra funcional de cada tabela.
*   Criar índices para filtros frequentes: cliente, oportunidade, cotação, modalidade, status e período.
*   Garantir escrita de `audit log` em todas as operações críticas por trigger e/ou camada de serviço.
*   Indexar `auditoria_eventos` por `entidade_nome`, `entidade_id`, `data_hora_evento` e `rastreio_id`.
*   Revisar tipos numéricos finais de custos e impostos com time financeiro antes do DDL definitivo.