# 04\. Modelo Funcional

## Visão do fluxo principal

O processo de negócio é estruturado em quatro níveis: Cliente, Oportunidade, Cotação e Versão de Cotação. Essa hierarquia organiza a jornada comercial e garante rastreabilidade desde a origem da demanda até a proposta final.

## Entidades centrais e responsabilidade

| Entidade | Papel no processo |
| --- | --- |
| Cliente | Base cadastral comercial e contratual |
| Oportunidade | Contexto comercial da demanda e evolução por status |
| Cotação | Consolidação da proposta técnica/comercial da oportunidade |
| Versão de Cotação | Snapshot versionado de regras, premissas e resultados |

## Módulo de clientes

Concentra cadastro e manutenção de dados do cliente, vínculos com grupo econômico e relacionamento com oportunidades abertas e históricas.

## Módulo de oportunidades

A oportunidade nasce vinculada a um cliente e evolui por status até fechamento. O módulo deve suportar priorização comercial, acompanhamento de responsável e previsibilidade de resultado.

## Módulo de cotações

A cotação é criada dentro de uma oportunidade com modalidade de pedágio, premissas iniciais e referência de custos. O sistema deve aceitar importação técnica (estrutura de produto, PN e custos) e entrada manual com controle.

## Regras de versionamento funcional

*   Alterações relevantes devem gerar nova versão da cotação.
*   A versão vigente deve ser explícita e única por cotação.
*   Histórico deve permitir comparação entre versões e recuperação de contexto.

## Pontos de controle do processo

*   Status comercial e técnico por fase.
*   Registro de responsável por entidade crítica.
*   Aprovação e publicação controlada para uso de versão.

## Fronteira do MVP

O MVP deve cobrir o fluxo ponta a ponta de um recorte operacional validado, sem depender de planilhas paralelas para cálculo e decisão final de preço.