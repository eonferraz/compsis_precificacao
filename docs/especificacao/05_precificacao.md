# 05\. Precificação

## Objetivo

Definir como o sistema executa cálculos de precificação de forma consistente, auditável e evolutiva, preservando o histórico de resultados já consolidados.

## Princípios da precificação

*   Cálculo executado no servidor.
*   Regras versionadas por modalidade e pacote.
*   Resultado histórico imutável por versão publicada.
*   Transparência sobre entradas, processamento e saída do cálculo.

## Entradas mínimas do cálculo

*   Modalidade de pedágio e pacote de regras aplicável.
*   Itens da cotação com composição técnica e classificação de material.
*   Custos e parâmetros tributários vigentes na referência da versão.
*   Premissas comerciais definidas para a execução.

## Estrutura de cálculo

A precificação deve considerar:

*   composição por itens;
*   agregações de engenharia (`pista`, `faixa`, `trecho`, `estrutura`);
*   classificação de material e origem de custo;
*   totalização por categoria e resultado final da versão.

## Fluxo operacional recomendado

1.  Selecionar modalidade e pacote de regras.
2.  Validar premissas obrigatórias da versão.
3.  Executar cálculo por item e por agregação.
4.  Consolidar subtotais, impostos, frete, custo total e preço total.
5.  Persistir resultado com memória de cálculo e metadados de execução.

## Governança de regras

*   Novas regras devem ser publicadas em novo pacote.
*   Revisões não podem alterar retroativamente resultados consolidados.
*   Exceções devem ser explícitas, justificadas e rastreáveis.

## Auditabilidade e explicação de resultado

Cada execução deve registrar contexto suficiente para responder:

*   quais regras foram aplicadas;
*   quais parâmetros foram usados;
*   qual foi a sequência de cálculo;
*   como o resultado final foi formado.

## Pontos para refinamento com Product Owner

*   fórmulas matemáticas finais por modalidade;
*   regras de arredondamento e políticas de desconto;
*   limites de aprovação por margem e valor.