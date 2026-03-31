flowchart LR  
   U\[USUÁRIO\] -- "N:N (tabela: usuarios\_funcoes)" --> F\[FUNÇÃO / PERFIL\]  
   F -- "N:N (tabela: funcoes\_permissoes)" --> P\[PERMISSÃO ATÔMICA\]

   subgraph Escopo\_da\_Permissao  
       P --> M\[Módulo Functional\]  
       P --> A\[Ação de Negócio\]  
   end

   subgraph Acoes\_Minimas  
       A --> V\[Visualizar\]  
       A --> C\[Criar\]  
       A --> E\[Editar\]  
       A --> X\[Excluir\]  
       A --> AP\[Aprovar\]  
       A --> EX\[Exportar\]  
   end