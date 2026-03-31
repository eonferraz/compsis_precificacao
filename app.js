/* app.js */
(() => {
  const viewRoot = document.getElementById("viewRoot");
  const breadcrumbEl = document.getElementById("breadcrumb");
  const contentActions = document.getElementById("contentActions");
  const drawer = document.getElementById("drawer");
  const drawerBody = document.getElementById("drawerBody");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerOverlay = document.getElementById("drawerOverlay");
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalFooter = document.getElementById("modalFooter");
  const toastContainer = document.getElementById("toastContainer");
  const globalSearchInput = document.getElementById("globalSearch");
  const appRoot = document.getElementById("app");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const loginRoot = document.getElementById("loginRoot");
  const userAvatar = document.getElementById("userAvatar");
  const userName = document.getElementById("userName");
  const userRole = document.getElementById("userRole");

  const todayLabel = document.getElementById("todayLabel");
  todayLabel.textContent = new Date().toLocaleDateString("pt-BR");

  const iso = (daysAgo) => new Date(Date.now() - daysAgo * 86400000).toISOString();

  const data = {
    groupClients: [
      {
        id: 1,
        codigoGrupo: "GC-001",
        nomeGrupo: "Grupo ACME Infra",
        segmento: "Concessionária",
        cnpjRaiz: "12345678",
        reidiCorporativo: true,
        suframaCorporativo: false,
        observacoes: "Holding com operações em concessões rodoviárias.",
        atualizadoEm: iso(12)
      },
      {
        id: 2,
        codigoGrupo: "GC-002",
        nomeGrupo: "Norte Log Group",
        segmento: "Logística",
        cnpjRaiz: "45987321",
        reidiCorporativo: false,
        suframaCorporativo: true,
        observacoes: "Grupo com operações relevantes na região Norte.",
        atualizadoEm: iso(9)
      },
      {
        id: 3,
        codigoGrupo: "GC-003",
        nomeGrupo: "ViaSul Participações",
        segmento: "Infraestrutura",
        cnpjRaiz: "23111222",
        reidiCorporativo: true,
        suframaCorporativo: false,
        observacoes: "Controladora de ativos de infraestrutura viária.",
        atualizadoEm: iso(6)
      }
    ],
    clients: [
      {
        id: 1,
        grupoClienteId: 1,
        codigoCliente: "CLI-0001",
        razaoSocial: "ACME Concessionária de Rodovias S/A",
        nomeFantasia: "ACME S/A",
        nome: "ACME S/A",
        cnpj: "12.345.678/0001-90",
        inscricaoEstadual: "110.042.490.114",
        regimeTributario: "Lucro Real",
        possuiReidi: true,
        possuiSuframa: false,
        codigoSuframa: "",
        cep: "01310-100",
        logradouro: "Av. Paulista",
        numeroEndereco: "1500",
        complemento: "14º andar",
        bairro: "Bela Vista",
        cidade: "São Paulo",
        uf: "SP",
        segmento: "Concessionária",
        observacoes: "Cliente estratégico para projetos Free Flow.",
        atualizadoEm: iso(4)
      },
      {
        id: 2,
        grupoClienteId: 2,
        codigoCliente: "CLI-0002",
        razaoSocial: "Rodovias do Norte Participações Ltda",
        nomeFantasia: "Rodovias do Norte",
        nome: "Rodovias do Norte",
        cnpj: "45.987.321/0001-10",
        inscricaoEstadual: "102.445.990.221",
        regimeTributario: "Lucro Presumido",
        possuiReidi: false,
        possuiSuframa: true,
        codigoSuframa: "SUF-553200",
        cep: "69005-070",
        logradouro: "Rua Leonardo Malcher",
        numeroEndereco: "2320",
        complemento: "Bloco B",
        bairro: "Centro",
        cidade: "Manaus",
        uf: "AM",
        segmento: "Concessionária",
        observacoes: "Aplicar benefícios fiscais da Zona Franca quando elegível.",
        atualizadoEm: iso(9)
      },
      {
        id: 3,
        grupoClienteId: 3,
        codigoCliente: "CLI-0003",
        razaoSocial: "ViaSul Concessões e Infraestrutura S/A",
        nomeFantasia: "ViaSul Concessões",
        nome: "ViaSul Concessões",
        cnpj: "23.111.222/0001-44",
        inscricaoEstadual: "273.000.113.902",
        regimeTributario: "Lucro Real",
        possuiReidi: true,
        possuiSuframa: false,
        codigoSuframa: "",
        cep: "90010-120",
        logradouro: "Rua dos Andradas",
        numeroEndereco: "985",
        complemento: "Conj. 1203",
        bairro: "Centro Histórico",
        cidade: "Porto Alegre",
        uf: "RS",
        segmento: "Infraestrutura",
        observacoes: "",
        atualizadoEm: iso(13)
      },
      {
        id: 4,
        grupoClienteId: 1,
        codigoCliente: "CLI-0004",
        razaoSocial: "Estradas Prime Concessionária SPE S/A",
        nomeFantasia: "Estradas Prime",
        nome: "Estradas Prime",
        cnpj: "99.888.777/0001-66",
        inscricaoEstadual: "444.221.100.001",
        regimeTributario: "Lucro Real",
        possuiReidi: true,
        possuiSuframa: false,
        codigoSuframa: "",
        cep: "30130-090",
        logradouro: "Av. Afonso Pena",
        numeroEndereco: "3100",
        complemento: "Torre Sul",
        bairro: "Funcionários",
        cidade: "Belo Horizonte",
        uf: "MG",
        segmento: "Concessionária",
        observacoes: "Cliente com ciclo de revisão semestral.",
        atualizadoEm: iso(1)
      },
      {
        id: 5,
        grupoClienteId: 2,
        codigoCliente: "CLI-0005",
        razaoSocial: "EcoPista Operações Logísticas Ltda",
        nomeFantasia: "EcoPista",
        nome: "EcoPista",
        cnpj: "55.444.333/0001-20",
        inscricaoEstadual: "554.001.928.443",
        regimeTributario: "Lucro Presumido",
        possuiReidi: false,
        possuiSuframa: false,
        codigoSuframa: "",
        cep: "80020-310",
        logradouro: "Rua XV de Novembro",
        numeroEndereco: "870",
        complemento: "3º andar",
        bairro: "Centro",
        cidade: "Curitiba",
        uf: "PR",
        segmento: "Logística",
        observacoes: "",
        atualizadoEm: iso(18)
      },
      {
        id: 6,
        grupoClienteId: 2,
        codigoCliente: "CLI-0006",
        razaoSocial: "Litoral Log Sistemas de Pedágio Ltda",
        nomeFantasia: "Litoral Log",
        nome: "Litoral Log",
        cnpj: "10.222.333/0001-87",
        inscricaoEstadual: "018.337.225.919",
        regimeTributario: "Lucro Real",
        possuiReidi: false,
        possuiSuframa: false,
        codigoSuframa: "",
        cep: "88015-201",
        logradouro: "Rua Bocaiúva",
        numeroEndereco: "540",
        complemento: "Sala 605",
        bairro: "Centro",
        cidade: "Florianópolis",
        uf: "SC",
        segmento: "Concessionária",
        observacoes: "Conta com centro técnico local.",
        atualizadoEm: iso(2)
      }
    ],
    ncmTipiCatalog: [
      {
        id: 1,
        codigoNcm: "8471.50.10",
        codigoTipi: "8471.50.10",
        descricao: "Unidades de processamento digitais",
        aliquotaIpiPadrao: 5,
        atualizadoEm: iso(8)
      },
      {
        id: 2,
        codigoNcm: "8537.10.90",
        codigoTipi: "8537.10.90",
        descricao: "Quadros, painéis e consoles elétricos",
        aliquotaIpiPadrao: 10,
        atualizadoEm: iso(6)
      },
      {
        id: 3,
        codigoNcm: "8504.40.90",
        codigoTipi: "8504.40.90",
        descricao: "Conversores estáticos e fontes",
        aliquotaIpiPadrao: 8,
        atualizadoEm: iso(4)
      }
    ],
    taxCatalog: [
      {
        id: 1,
        codigoImposto: "ICMS-INTERNO-SP",
        nomeImposto: "Tabela ICMS SP Interno",
        tipoTabelaFiscal: "TABELA_ICMS",
        esfera: "Estadual",
        aliquotaPadrao: 18,
        descricao: "Alíquota padrão interna do estado de SP.",
        ativo: true,
        atualizadoEm: iso(5)
      },
      {
        id: 2,
        codigoImposto: "DIFAL-CONTRIBUINTE",
        nomeImposto: "DIFAL Operações Interestaduais",
        tipoTabelaFiscal: "DIFAL",
        esfera: "Estadual",
        aliquotaPadrao: 4,
        descricao: "Diferencial de alíquota para consumidor final contribuinte.",
        ativo: true,
        atualizadoEm: iso(3)
      },
      {
        id: 3,
        codigoImposto: "ICMS-INTERESTADUAL",
        nomeImposto: "ICMS Interestadual",
        tipoTabelaFiscal: "TABELA_ICMS",
        esfera: "Estadual",
        aliquotaPadrao: 12,
        descricao: "Alíquota interestadual de referência.",
        ativo: true,
        atualizadoEm: iso(2)
      }
    ],
    taxRules: [
      {
        id: 1,
        impostoId: 3,
        ufOrigem: "SP",
        ufDestino: "RJ",
        ncmTipiCodigo: "8471.50.10",
        clienteId: null,
        aliquotaAplicada: 12,
        baseCalculoPercentual: 100,
        vigenciaInicio: "2026-01-01",
        vigenciaFim: ""
      },
      {
        id: 2,
        impostoId: 2,
        ufOrigem: "SP",
        ufDestino: "SP",
        ncmTipiCodigo: "8537.10.90",
        clienteId: null,
        aliquotaAplicada: 18,
        baseCalculoPercentual: 100,
        vigenciaInicio: "2026-01-01",
        vigenciaFim: ""
      },
      {
        id: 3,
        impostoId: 3,
        ufOrigem: "SP",
        ufDestino: "AM",
        ncmTipiCodigo: "8471.50.10",
        clienteId: 2,
        aliquotaAplicada: 4,
        baseCalculoPercentual: 100,
        vigenciaInicio: "2026-01-01",
        vigenciaFim: ""
      }
    ],
    products: [
      {
        id: 1,
        codigoProduto: "PRD-1001",
        codigoExterno: "ERP-9001",
        pn: "FF-CTRL-01",
        descricao: "Controlador de cabine Free Flow",
        tipoProduto: "produto_acabado",
        ncmTipiCodigo: "8471.50.10",
        unidadeMedida: "un",
        ativoParaCotacao: true,
        permiteEstrutura: true,
        atualizadoEm: iso(7)
      },
      {
        id: 2,
        codigoProduto: "INS-2001",
        codigoExterno: "ERP-5001",
        pn: "PCB-FF-01",
        descricao: "Placa controladora principal",
        tipoProduto: "insumo",
        ncmTipiCodigo: "8534.00.90",
        unidadeMedida: "un",
        ativoParaCotacao: true,
        permiteEstrutura: false,
        atualizadoEm: iso(8)
      },
      {
        id: 3,
        codigoProduto: "INS-2002",
        codigoExterno: "ERP-5002",
        pn: "SRC-ALIM-24V",
        descricao: "Fonte chaveada 24V",
        tipoProduto: "insumo",
        ncmTipiCodigo: "8504.40.90",
        unidadeMedida: "un",
        ativoParaCotacao: true,
        permiteEstrutura: false,
        atualizadoEm: iso(6)
      },
      {
        id: 4,
        codigoProduto: "INS-2003",
        codigoExterno: "ERP-5003",
        pn: "SRC-ALIM-48V",
        descricao: "Fonte chaveada 48V",
        tipoProduto: "insumo",
        ncmTipiCodigo: "8504.40.90",
        unidadeMedida: "un",
        ativoParaCotacao: true,
        permiteEstrutura: false,
        atualizadoEm: iso(4)
      },
      {
        id: 5,
        codigoProduto: "SRV-3001",
        codigoExterno: "ERP-7001",
        pn: "",
        descricao: "Serviço de instalação e comissionamento",
        tipoProduto: "servico",
        ncmTipiCodigo: "",
        unidadeMedida: "hh",
        ativoParaCotacao: true,
        permiteEstrutura: false,
        atualizadoEm: iso(2)
      },
      {
        id: 6,
        codigoProduto: "PRD-1002",
        codigoExterno: "ERP-9002",
        pn: "SIC-CAB-01",
        descricao: "Cabine SICAT completa",
        tipoProduto: "produto_acabado",
        ncmTipiCodigo: "8537.10.90",
        unidadeMedida: "un",
        ativoParaCotacao: true,
        permiteEstrutura: true,
        atualizadoEm: iso(9)
      }
    ],
    structures: [
      {
        id: 1,
        produtoId: 1,
        codigoEstrutura: "EST-1001-A",
        nomeEstrutura: "Estrutura base Controlador FF",
        revisaoEstrutura: "A",
        origemEstrutura: "erp",
        publicada: true
      },
      {
        id: 2,
        produtoId: 6,
        codigoEstrutura: "EST-1002-B",
        nomeEstrutura: "Estrutura Cabine SICAT",
        revisaoEstrutura: "B",
        origemEstrutura: "manual",
        publicada: true
      }
    ],
    structureItems: [
      {
        id: 1,
        estruturaId: 1,
        produtoComponenteId: 2,
        sequencia: 10,
        quantidade: 1,
        unidadeMedida: "un",
        perdaPercentual: 0
      },
      {
        id: 2,
        estruturaId: 1,
        produtoComponenteId: 3,
        sequencia: 20,
        quantidade: 1,
        unidadeMedida: "un",
        perdaPercentual: 0
      },
      {
        id: 3,
        estruturaId: 2,
        produtoComponenteId: 2,
        sequencia: 10,
        quantidade: 2,
        unidadeMedida: "un",
        perdaPercentual: 1
      }
    ],
    alternativeItems: [
      {
        id: 1,
        itemEstruturaId: 2,
        produtoAlternativoId: 4,
        prioridade: 1,
        fatorConversao: 1,
        observacao: "Alternativo homologado para falta de estoque do item principal.",
        ativo: true
      }
    ],
    opportunities: [
      { id: 1, clienteId: 1, nome: "Revisão de contrato 2026", status: "Aberta", criadoEm: iso(20), owner: "Marina Costa" },
      { id: 2, clienteId: 1, nome: "Expansão Free Flow SP", status: "Ganha", criadoEm: iso(58), owner: "Paulo Ferraz" },
      { id: 3, clienteId: 2, nome: "Lote Norte 3", status: "Aberta", criadoEm: iso(14), owner: "Camila Nunes" },
      { id: 4, clienteId: 2, nome: "Aditivo Pistas Urbanas", status: "Perdida", criadoEm: iso(120), owner: "Renato Alves" },
      { id: 5, clienteId: 3, nome: "Otimização Sicat Sul", status: "Aberta", criadoEm: iso(33), owner: "Marina Costa" },
      { id: 6, clienteId: 4, nome: "Nova concessão Linha Verde", status: "Ganha", criadoEm: iso(88), owner: "Beatriz Lima" },
      { id: 7, clienteId: 4, nome: "Revisão Trechos Leste", status: "Aberta", criadoEm: iso(9), owner: "Paulo Ferraz" },
      { id: 8, clienteId: 5, nome: "Upgrade Free Flow", status: "Perdida", criadoEm: iso(180), owner: "Carlos Dias" },
      { id: 9, clienteId: 6, nome: "Renovação SICAT 2025", status: "Ganha", criadoEm: iso(200), owner: "Marina Costa" },
      { id: 10, clienteId: 6, nome: "Projeto Piloto Litoral", status: "Aberta", criadoEm: iso(6), owner: "Camila Nunes" }
    ],
    quotes: [
      { id: 1, oportunidadeId: 1, modalidade: "Sicat", status: "Em elaboração", valorEstimado: 4200000, atualizadoEm: iso(3), custoOrigem: "Protheus", custoData: iso(30), tipoMaterial: "Compsis", pistas: 4, faixas: 12, trechos: 7, versaoVigenteId: null },
      { id: 2, oportunidadeId: 1, modalidade: "Free Flow", status: "Revisada", valorEstimado: 6100000, atualizadoEm: iso(5), custoOrigem: "Carga", custoData: iso(50), tipoMaterial: "Terceiro", pistas: 6, faixas: 18, trechos: 10, versaoVigenteId: null },
      { id: 3, oportunidadeId: 2, modalidade: "Free Flow", status: "Aprovada", valorEstimado: 9800000, atualizadoEm: iso(12), custoOrigem: "Protheus", custoData: iso(60), tipoMaterial: "Compsis", pistas: 8, faixas: 22, trechos: 15, versaoVigenteId: null },
      { id: 4, oportunidadeId: 2, modalidade: "Sicat", status: "Enviada", valorEstimado: 5100000, atualizadoEm: iso(18), custoOrigem: "Carga", custoData: iso(75), tipoMaterial: "Cliente", pistas: 5, faixas: 16, trechos: 9, versaoVigenteId: null },
      { id: 5, oportunidadeId: 3, modalidade: "Sicat", status: "Em elaboração", valorEstimado: 2600000, atualizadoEm: iso(2), custoOrigem: "Protheus", custoData: iso(25), tipoMaterial: "Compsis", pistas: 3, faixas: 10, trechos: 6, versaoVigenteId: null },
      { id: 6, oportunidadeId: 3, modalidade: "Free Flow", status: "Enviada", valorEstimado: 4300000, atualizadoEm: iso(9), custoOrigem: "Carga", custoData: iso(40), tipoMaterial: "Terceiro", pistas: 4, faixas: 14, trechos: 8, versaoVigenteId: null },
      { id: 7, oportunidadeId: 4, modalidade: "Sicat", status: "Perdida", valorEstimado: 1500000, atualizadoEm: iso(100), custoOrigem: "Protheus", custoData: iso(120), tipoMaterial: "Cliente", pistas: 2, faixas: 6, trechos: 4, versaoVigenteId: null },
      { id: 8, oportunidadeId: 5, modalidade: "Free Flow", status: "Revisada", valorEstimado: 3900000, atualizadoEm: iso(7), custoOrigem: "Carga", custoData: iso(36), tipoMaterial: "Compsis", pistas: 4, faixas: 12, trechos: 7, versaoVigenteId: null },
      { id: 9, oportunidadeId: 5, modalidade: "Sicat", status: "Em elaboração", valorEstimado: 2800000, atualizadoEm: iso(15), custoOrigem: "Protheus", custoData: iso(55), tipoMaterial: "Terceiro", pistas: 3, faixas: 9, trechos: 5, versaoVigenteId: null },
      { id: 10, oportunidadeId: 6, modalidade: "Free Flow", status: "Aprovada", valorEstimado: 8200000, atualizadoEm: iso(40), custoOrigem: "Protheus", custoData: iso(68), tipoMaterial: "Cliente", pistas: 7, faixas: 20, trechos: 12, versaoVigenteId: null },
      { id: 11, oportunidadeId: 6, modalidade: "Sicat", status: "Enviada", valorEstimado: 4700000, atualizadoEm: iso(27), custoOrigem: "Carga", custoData: iso(66), tipoMaterial: "Terceiro", pistas: 5, faixas: 14, trechos: 9, versaoVigenteId: null },
      { id: 12, oportunidadeId: 7, modalidade: "Sicat", status: "Em elaboração", valorEstimado: 3100000, atualizadoEm: iso(1), custoOrigem: "Protheus", custoData: iso(22), tipoMaterial: "Compsis", pistas: 3, faixas: 11, trechos: 6, versaoVigenteId: null },
      { id: 13, oportunidadeId: 7, modalidade: "Free Flow", status: "Revisada", valorEstimado: 5200000, atualizadoEm: iso(3), custoOrigem: "Carga", custoData: iso(26), tipoMaterial: "Cliente", pistas: 6, faixas: 15, trechos: 10, versaoVigenteId: null },
      { id: 14, oportunidadeId: 8, modalidade: "Free Flow", status: "Perdida", valorEstimado: 2400000, atualizadoEm: iso(190), custoOrigem: "Protheus", custoData: iso(210), tipoMaterial: "Terceiro", pistas: 4, faixas: 10, trechos: 5, versaoVigenteId: null },
      { id: 15, oportunidadeId: 9, modalidade: "Sicat", status: "Aprovada", valorEstimado: 7600000, atualizadoEm: iso(70), custoOrigem: "Protheus", custoData: iso(90), tipoMaterial: "Compsis", pistas: 6, faixas: 18, trechos: 11, versaoVigenteId: null },
      { id: 16, oportunidadeId: 9, modalidade: "Free Flow", status: "Enviada", valorEstimado: 6400000, atualizadoEm: iso(80), custoOrigem: "Carga", custoData: iso(96), tipoMaterial: "Cliente", pistas: 6, faixas: 18, trechos: 12, versaoVigenteId: null },
      { id: 17, oportunidadeId: 10, modalidade: "Sicat", status: "Em elaboração", valorEstimado: 2100000, atualizadoEm: iso(4), custoOrigem: "Protheus", custoData: iso(18), tipoMaterial: "Compsis", pistas: 2, faixas: 7, trechos: 4, versaoVigenteId: null },
      { id: 18, oportunidadeId: 10, modalidade: "Free Flow", status: "Enviada", valorEstimado: 3300000, atualizadoEm: iso(6), custoOrigem: "Carga", custoData: iso(24), tipoMaterial: "Terceiro", pistas: 3, faixas: 9, trechos: 6, versaoVigenteId: null },
      { id: 19, oportunidadeId: 1, modalidade: "Imagem", status: "Em elaboração", valorEstimado: 2900000, atualizadoEm: iso(1), custoOrigem: "Protheus", custoData: iso(14), tipoMaterial: "Compsis", pistas: 2, faixas: 8, trechos: 4, versaoVigenteId: null }
    ],
    versions: [],
    users: [
      { id: 1, nome: "Paulo Ferraz", perfil: "Gestor", email: "joao@compsis.com" },
      { id: 2, nome: "Marina Costa", perfil: "Pricing", email: "marina@compsis.com" },
      { id: 3, nome: "Camila Nunes", perfil: "Comercial", email: "camila@compsis.com" },
      { id: 4, nome: "Renato Alves", perfil: "Admin", email: "renato@compsis.com" },
      { id: 5, nome: "Beatriz Lima", perfil: "Pricing", email: "beatriz@compsis.com" },
      { id: 6, nome: "Carlos Dias", perfil: "Comercial", email: "carlos@compsis.com" }
    ],
    auditLogs: [
      { id: 1, entidade: "Cotação", acao: "Revisada", usuario: "Marina Costa", dataHora: iso(1), detalhe: "Ajuste de custos" },
      { id: 2, entidade: "Oportunidade", acao: "Criada", usuario: "Camila Nunes", dataHora: iso(2), detalhe: "Projeto Piloto Litoral" },
      { id: 3, entidade: "Cotação", acao: "Enviada", usuario: "Paulo Ferraz", dataHora: iso(4), detalhe: "Envio ao cliente" },
      { id: 4, entidade: "Cliente", acao: "Atualizado", usuario: "Renato Alves", dataHora: iso(6), detalhe: "Segmento ajustado" },
      { id: 5, entidade: "Versão", acao: "Criada", usuario: "Beatriz Lima", dataHora: iso(9), detalhe: "Versão 2" }
    ]
  };

  let nextGroupClientId = data.groupClients.length + 1;
  let nextClientId = data.clients.length + 1;
  let nextNcmTipiId = data.ncmTipiCatalog.length + 1;
  let nextTaxId = data.taxCatalog.length + 1;
  let nextTaxRuleId = data.taxRules.length + 1;
  let nextProductId = data.products.length + 1;
  let nextStructureId = data.structures.length + 1;
  let nextStructureItemId = data.structureItems.length + 1;
  let nextAlternativeItemId = data.alternativeItems.length + 1;
  let nextOpportunityId = data.opportunities.length + 1;
  let nextQuoteId = data.quotes.length + 1;
  let nextVersionId = 1;

  const creators = ["Paulo Ferraz", "Marina Costa", "Camila Nunes", "Beatriz Lima", "Renato Alves"];

  data.quotes.forEach((q, idx) => {
    const base = {
      id: nextVersionId++,
      cotacaoId: q.id,
      numero: 1,
      criadoPor: creators[idx % creators.length],
      criadoEm: iso(12 + idx),
      observacao: "Versão inicial"
    };
    data.versions.push(base);
    if (idx < 12) {
      const v2 = {
        id: nextVersionId++,
        cotacaoId: q.id,
        numero: 2,
        criadoPor: creators[(idx + 2) % creators.length],
        criadoEm: iso(5 + idx),
        observacao: "Ajuste de premissas"
      };
      data.versions.push(v2);
      q.versaoVigenteId = v2.id;
    } else {
      q.versaoVigenteId = base.id;
    }
  });

  const state = {
    view: "dashboard",
    isAuthenticated: false,
    selectedClientId: null,
    selectedOpportunityId: null,
    selectedQuoteId: null,
    selectedProductId: null,
    selectedStructureId: null,
    adminTab: "usuarios",
    clientTab: "clientes",
    cadastrosTab: "impostos",
    taxCadastroTab: "ncm",
    produtoCadastroTab: "produtos",
    globalSearch: "",
    filters: {
      clientSearch: "",
      clientGroupId: "all",
      clientUf: "all",
      groupClientSearch: "",
      oppClienteId: "all",
      oppStatus: "all",
      oppPeriodo: "90",
      oppSearch: "",
      kanbanClienteId: "all",
      kanbanSearch: "",
      cotacaoModalidade: "all",
      cotacaoStatus: "all",
      cotacaoSearch: "",
      taxSearch: "",
      taxType: "all",
      ncmTipiSearch: "",
      taxRuleSearch: "",
      productSearch: "",
      productType: "all",
      structureSearch: "",
      alternativeSearch: ""
    },
    profileVisibility: {
      Admin: { dashboard: true, clientes: true, oportunidades: true, kanban: true, cotacoes: true, workspace: true, cadastros: true, admin: true },
      Pricing: { dashboard: true, clientes: true, oportunidades: true, kanban: true, cotacoes: true, workspace: true, cadastros: true, admin: false },
      Comercial: { dashboard: true, clientes: true, oportunidades: true, kanban: true, cotacoes: false, workspace: false, cadastros: false, admin: false },
      Gestor: { dashboard: true, clientes: true, oportunidades: true, kanban: true, cotacoes: true, workspace: true, cadastros: true, admin: true }
    },
    currentUserId: 1
  };
  

  const getGroupClient = (id) => data.groupClients.find((g) => g.id === id);
  const getClient = (id) => data.clients.find((c) => c.id === id);
  const getNcmTipi = (id) => data.ncmTipiCatalog.find((n) => n.id === id);
  const getNcmTipiByCode = (code) => data.ncmTipiCatalog.find((n) => n.codigoNcm === code || n.codigoTipi === code);
  const getOpportunity = (id) => data.opportunities.find((o) => o.id === id);
  const getQuote = (id) => data.quotes.find((q) => q.id === id);
  const getTax = (id) => data.taxCatalog.find((t) => t.id === id);
  const getTaxRule = (id) => data.taxRules.find((t) => t.id === id);
  const getProduct = (id) => data.products.find((p) => p.id === id);
  const getStructure = (id) => data.structures.find((s) => s.id === id);
  const getStructureItem = (id) => data.structureItems.find((s) => s.id === id);
  const getAlternativeItem = (id) => data.alternativeItems.find((a) => a.id === id);
  const getUser = (id) => data.users.find((u) => u.id === id);
  const getClientName = (client) => client?.nomeFantasia || client?.razaoSocial || client?.nome || "Cliente";
  const getGroupName = (groupId) => getGroupClient(groupId)?.nomeGrupo || "Sem grupo";
  const boolText = (value) => (value ? "Sim" : "Não");
  const formatPercent = (value) => `${Number(value || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
  const productTypeLabel = (type) => {
    const labels = {
      insumo: "Insumo",
      servico: "Serviço",
      produto_acabado: "Produto Acabado"
    };
    return labels[type] || type || "-";
  };

  const formatDate = (value) => new Date(value).toLocaleDateString("pt-BR");
  const formatDateTime = (value) => new Date(value).toLocaleString("pt-BR");
  const formatCurrency = (value) => `R$ ${Number(value || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const parseInputNumber = (value) => {
    const normalized = String(value ?? "").replace(",", ".").replace(/[^\d.-]/g, "");
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : 0;
  };
  const escapeHtml = (value) => String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  const quoteModalities = [
    { key: "sicat", value: "SICAT", label: "SICAT" },
    { key: "freeflow", value: "Free_flow", label: "Free_flow" },
    { key: "imagem", value: "Imagem", label: "Imagem" }
  ];
  const quoteTaxDefaults = {
    pis: 1.65,
    cofins: 7.6,
    icms: 18,
    ipi: 0,
    iss: 5,
    difal: 0
  };
  const pricingPresets = {
    imagem: [
      { descricao: "Equipamentos e materiais", custo: 240000, margem: 26, ...quoteTaxDefaults },
      { descricao: "Serviços técnicos", custo: 170000, margem: 28, ...quoteTaxDefaults },
      { descricao: "Software e licenças", custo: 95000, margem: 22, ...quoteTaxDefaults }
    ],
    freeflow: [
      { descricao: "Armários Free Flow", custo: 520000, margem: 24, ...quoteTaxDefaults },
      { descricao: "Revenda de equipamentos", custo: 330000, margem: 21, ...quoteTaxDefaults },
      { descricao: "Venda de equipamentos", custo: 410000, margem: 23, ...quoteTaxDefaults },
      { descricao: "Licença COMPSIS", custo: 210000, margem: 30, ...quoteTaxDefaults },
      { descricao: "Revenda de licença", custo: 180000, margem: 20, ...quoteTaxDefaults },
      { descricao: "Implantação + insumos", custo: 265000, margem: 25, ...quoteTaxDefaults },
      { descricao: "Frete", custo: 83000, margem: 15, ...quoteTaxDefaults },
      { descricao: "Desenvolvimento de software", custo: 220000, margem: 32, ...quoteTaxDefaults },
      { descricao: "Logística de pessoal", custo: 99000, margem: 18, ...quoteTaxDefaults }
    ],
    sicat: [
      { descricao: "CLP I/O AVC", custo: 360000, margem: 22, ...quoteTaxDefaults },
      { descricao: "Revenda de Equipamentos", custo: 290000, margem: 19, ...quoteTaxDefaults },
      { descricao: "Venda SICAT", custo: 430000, margem: 25, ...quoteTaxDefaults },
      { descricao: "Licença de Software", custo: 190000, margem: 28, ...quoteTaxDefaults },
      { descricao: "Revenda de Licença", custo: 120000, margem: 17, ...quoteTaxDefaults },
      { descricao: "Serviços de Terceiro", custo: 160000, margem: 16, ...quoteTaxDefaults },
      { descricao: "Frete de materiais", custo: 70000, margem: 14, ...quoteTaxDefaults },
      { descricao: "Serviços de desenvolvimento", custo: 215000, margem: 31, ...quoteTaxDefaults },
      { descricao: "Logística de pessoal", custo: 88000, margem: 18, ...quoteTaxDefaults }
    ]
  };

  const normalizeModality = (value) => {
    const normalized = String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[\s_-]/g, "");
    if (normalized.includes("freeflow")) return "freeflow";
    if (normalized.includes("sicat")) return "sicat";
    if (normalized.includes("imagem")) return "imagem";
    return "sicat";
  };

  const modalityLabel = (value) => {
    const key = normalizeModality(value);
    const modality = quoteModalities.find((item) => item.key === key);
    return modality?.label || value || "SICAT";
  };

  const modalitySelectOptions = (selectedValue) => {
    const current = normalizeModality(selectedValue);
    return quoteModalities.map((item) => `
      <option value="${item.value}" ${item.key === current ? "selected" : ""}>${item.label}</option>
    `).join("");
  };

  const getPricingPreset = (modalidade) => {
    const key = normalizeModality(modalidade);
    const preset = pricingPresets[key] || pricingPresets.sicat;
    return preset.map((item) => ({ ...item }));
  };

  const badgeClass = (value) => {
    if (!value) return "neutral";
    const v = value.toLowerCase();
    if (v.includes("ganha") || v.includes("aprovada")) return "success";
    if (v.includes("perdida")) return "danger";
    if (v.includes("em elaboração") || v.includes("aberta")) return "warn";
    if (v.includes("revisada") || v.includes("enviada")) return "info";
    return "neutral";
  };

  const badge = (value) => `<span class="badge ${badgeClass(value)}">${value}</span>`;

  const modalityBadge = (value) => `<span class="badge modalidade ${normalizeModality(value)}">${modalityLabel(value)}</span>`;

  const showToast = (message) => {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3200);
  };

  const syncUserUi = () => {
    const user = getUser(state.currentUserId) || data.users[0];
    if (!user) return;
    if (userName) userName.textContent = user.nome;
    if (userRole) userRole.textContent = user.perfil;
    if (userAvatar) {
      const initials = user.nome
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      userAvatar.textContent = initials;
    }
  };

  const setLoginMode = (enabled) => {
    document.body.classList.toggle("login-mode", enabled);
    if (!loginRoot) return;
    if (enabled) {
      renderLogin();
      viewRoot.innerHTML = "";
    } else {
      loginRoot.innerHTML = "";
    }
  };

  const enterApp = () => {
    state.isAuthenticated = true;
    setLoginMode(false);
    state.view = "dashboard";
    setActiveMenu(state.view);
    syncUserUi();
    applyMenuVisibility();
    renderView();
  };

  const setBreadcrumb = (text) => {
    breadcrumbEl.textContent = text;
  };

  const openDrawer = (title, bodyHtml, options = {}) => {
    drawerTitle.textContent = title;
    drawerBody.innerHTML = bodyHtml;
    drawerBody.classList.remove("drawer-body-modal");
    drawer.classList.add("open");
    drawerOverlay.classList.add("show");
    drawer.classList.toggle("wide", Boolean(options.wide));
  };

  const closeDrawer = () => {
    drawer.classList.remove("open");
    drawerOverlay.classList.remove("show");
    drawerBody.classList.remove("drawer-body-modal");
  };

  const openModal = ({ title, body, onSave }) => {
    drawerTitle.textContent = title;
    drawerBody.innerHTML = `
      <div class="popup-form-body">${body}</div>
      <div class="modal-footer">
        <button class="btn secondary" id="modalCancel">Cancelar</button>
        <button class="btn" id="modalSave">Salvar</button>
      </div>
    `;
    drawerBody.classList.add("drawer-body-modal");
    drawer.classList.add("open");
    drawerOverlay.classList.add("show");

    document.getElementById("modalCancel").onclick = closeModal;
    document.getElementById("modalSave").onclick = () => {
      onSave?.();
    };
  };

  const closeModal = () => {
    modal.classList.remove("show");
    closeDrawer();
  };

  const renderDashboard = () => {
    setBreadcrumb("Dashboard");
    contentActions.innerHTML = `
      <button class="btn secondary" id="btnExportBI2">Exportar BI</button>
    `;

    const openOpps = data.opportunities.filter((o) => o.status === "Aberta").length;
    const totalClients = data.clients.length;
    const now = new Date();
    const monthlyQuotes = data.quotes.filter((q) => {
      const d = new Date(q.atualizadoEm);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;
    const wins = data.opportunities.filter((o) => o.status === "Ganha").length;
    const decisions = data.opportunities.filter((o) => o.status !== "Aberta").length || 1;
    const winRate = Math.round((wins / decisions) * 100);

    const latestQuotes = [...data.quotes]
      .sort((a, b) => new Date(b.atualizadoEm) - new Date(a.atualizadoEm))
      .slice(0, 8);

    viewRoot.innerHTML = `
      <div class="cards">
        <div class="card"><div class="card-title">Total Clientes</div><div class="card-value">${totalClients}</div></div>
        <div class="card"><div class="card-title">Oportunidades Abertas</div><div class="card-value">${openOpps}</div></div>
        <div class="card"><div class="card-title">Cotações no Mês</div><div class="card-value">${monthlyQuotes}</div></div>
        <div class="card"><div class="card-title">Taxa de Ganho</div><div class="card-value">${winRate}%</div></div>
      </div>
      <div class="section">
        <h3>Últimas Cotações</h3>
        <table class="table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Oportunidade</th>
              <th>Modalidade</th>
              <th>Versão Atual</th>
              <th>Status</th>
              <th>Atualizado em</th>
            </tr>
          </thead>
          <tbody>
            ${latestQuotes.map((q) => {
              const opp = getOpportunity(q.oportunidadeId);
              const client = getClient(opp.clienteId);
              const versions = data.versions.filter((v) => v.cotacaoId === q.id);
              const current = versions.find((v) => v.id === q.versaoVigenteId) || versions[versions.length - 1];
              return `
                <tr data-quote-id="${q.id}">
                  <td>${getClientName(client)}</td>
                  <td>${opp.nome}</td>
                  <td>${modalityBadge(q.modalidade)}</td>
                  <td>V${current?.numero || 1}</td>
                  <td>${badge(q.status)}</td>
                  <td>${formatDate(q.atualizadoEm)}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;

    document.querySelectorAll("[data-quote-id]").forEach((row) => {
      row.addEventListener("click", () => openQuoteWorkspace(Number(row.dataset.quoteId)));
    });

    document.getElementById("btnExportBI2").onclick = () => showToast("Exportação preparada (simulação)");
  };

  const renderClientes = () => {
    const currentTab = state.clientTab === "grupos" ? "grupos" : "clientes";
    setBreadcrumb(currentTab === "grupos" ? "Cadastro de Grupos de Clientes" : "Cadastro de Clientes");
    contentActions.innerHTML = currentTab === "grupos"
      ? `<button class="btn" id="btnNovoGrupoCliente">Novo Grupo</button>`
      : `<button class="btn" id="btnNovoCliente">Novo Cliente</button>`;

    const global = state.globalSearch.toLowerCase().trim();
    const clientSearch = state.filters.clientSearch.toLowerCase().trim();
    const groupSearch = state.filters.groupClientSearch.toLowerCase().trim();
    const selectedGroup = state.filters.clientGroupId;
    const selectedUf = state.filters.clientUf;

    const filteredClients = data.clients.filter((c) => {
      const byGroup = selectedGroup === "all" || String(c.grupoClienteId) === selectedGroup;
      const byUf = selectedUf === "all" || c.uf === selectedUf;
      const groupName = getGroupName(c.grupoClienteId);
      const text = `${c.codigoCliente || ""} ${c.razaoSocial || ""} ${c.nomeFantasia || ""} ${c.cnpj || ""} ${groupName} ${c.cidade || ""} ${c.uf || ""}`.toLowerCase();
      return byGroup && byUf && (!clientSearch || text.includes(clientSearch)) && (!global || text.includes(global));
    });

    const filteredGroups = data.groupClients.filter((g) => {
      const text = `${g.codigoGrupo} ${g.nomeGrupo} ${g.segmento || ""} ${g.cnpjRaiz || ""}`.toLowerCase();
      return (!groupSearch || text.includes(groupSearch)) && (!global || text.includes(global));
    });

    const ufs = [...new Set(data.clients.map((c) => c.uf).filter(Boolean))].sort();

    const clientsHtml = `
      <div class="filters">
        <input id="clientSearch" placeholder="Buscar por razão social, fantasia, CNPJ..." value="${state.filters.clientSearch}" />
        <select id="clientGroup">
          <option value="all">Grupo (todos)</option>
          ${data.groupClients.map((g) => `<option value="${g.id}" ${String(g.id) === selectedGroup ? "selected" : ""}>${g.nomeGrupo}</option>`).join("")}
        </select>
        <select id="clientUf">
          <option value="all">UF (todas)</option>
          ${ufs.map((uf) => `<option value="${uf}" ${uf === selectedUf ? "selected" : ""}>${uf}</option>`).join("")}
        </select>
        <div></div>
      </div>
      <div class="section">
        <table class="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Razão Social</th>
              <th>Nome Fantasia</th>
              <th>CNPJ</th>
              <th>Grupo</th>
              <th>REIDI</th>
              <th>SUFRAMA</th>
              <th>Endereço</th>
            </tr>
          </thead>
          <tbody>
            ${filteredClients.map((c) => `
              <tr data-client-id="${c.id}">
                <td>${c.codigoCliente || "-"}</td>
                <td>${c.razaoSocial || "-"}</td>
                <td>${c.nomeFantasia || "-"}</td>
                <td>${c.cnpj || "-"}</td>
                <td>${getGroupName(c.grupoClienteId)}</td>
                <td>${boolText(c.possuiReidi)}</td>
                <td>${c.possuiSuframa ? (c.codigoSuframa || "Sim") : "Não"}</td>
                <td>${c.logradouro || "-"}, ${c.numeroEndereco || "-"} • ${c.cidade || "-"} / ${c.uf || "-"}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    const groupsHtml = `
      <div class="filters" style="grid-template-columns: 1fr 1fr 1fr 1fr;">
        <input id="groupClientSearch" placeholder="Buscar grupo..." value="${state.filters.groupClientSearch}" />
        <div></div>
        <div></div>
        <div></div>
      </div>
      <div class="section">
        <table class="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Grupo</th>
              <th>Segmento</th>
              <th>CNPJ Raiz</th>
              <th>REIDI Corporativo</th>
              <th>SUFRAMA Corporativo</th>
              <th>Atualizado em</th>
            </tr>
          </thead>
          <tbody>
            ${filteredGroups.map((g) => `
              <tr data-group-client-id="${g.id}">
                <td>${g.codigoGrupo}</td>
                <td>${g.nomeGrupo}</td>
                <td>${g.segmento || "-"}</td>
                <td>${g.cnpjRaiz || "-"}</td>
                <td>${boolText(g.reidiCorporativo)}</td>
                <td>${boolText(g.suframaCorporativo)}</td>
                <td>${formatDate(g.atualizadoEm)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    viewRoot.innerHTML = `
      <div class="view-switch">
        <button class="${currentTab === "clientes" ? "active" : ""}" data-client-tab="clientes">Clientes</button>
        <button class="${currentTab === "grupos" ? "active" : ""}" data-client-tab="grupos">Grupos de Clientes</button>
      </div>
      ${currentTab === "clientes" ? clientsHtml : groupsHtml}
    `;

    viewRoot.querySelectorAll("[data-client-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.clientTab = btn.dataset.clientTab;
        renderClientes();
      });
    });

    if (currentTab === "clientes") {
      document.getElementById("clientSearch").oninput = (e) => {
        state.filters.clientSearch = e.target.value;
        renderClientes();
      };
      document.getElementById("clientGroup").onchange = (e) => {
        state.filters.clientGroupId = e.target.value;
        renderClientes();
      };
      document.getElementById("clientUf").onchange = (e) => {
        state.filters.clientUf = e.target.value;
        renderClientes();
      };

      viewRoot.querySelectorAll("[data-client-id]").forEach((row) => {
        row.addEventListener("click", () => openClientDrawer(Number(row.dataset.clientId)));
      });

      const novoClienteBtn = document.getElementById("btnNovoCliente");
      if (novoClienteBtn) {
        novoClienteBtn.onclick = () => openClientModal();
      }
    } else {
      document.getElementById("groupClientSearch").oninput = (e) => {
        state.filters.groupClientSearch = e.target.value;
        renderClientes();
      };

      viewRoot.querySelectorAll("[data-group-client-id]").forEach((row) => {
        row.addEventListener("click", () => openGroupClientDrawer(Number(row.dataset.groupClientId)));
      });

      const novoGrupoBtn = document.getElementById("btnNovoGrupoCliente");
      if (novoGrupoBtn) {
        novoGrupoBtn.onclick = () => openGroupClientModal();
      }
    }
  };

  const renderOportunidades = () => {
    contentActions.innerHTML = `
      <button class="btn secondary" id="btnVerKanban">Ver Kanban</button>
      <button class="btn" id="btnNovaOportunidade">Nova Oportunidade</button>
    `;

    const { oppClienteId, oppStatus, oppPeriodo } = state.filters;
    const search = state.filters.oppSearch.toLowerCase().trim();
    const global = state.globalSearch.toLowerCase().trim();

    const filtered = data.opportunities.filter((o) => {
      const byClient = oppClienteId === "all" || o.clienteId === Number(oppClienteId);
      const byStatus = oppStatus === "all" || o.status === oppStatus;
      const byPeriod = (() => {
        if (oppPeriodo === "all") return true;
        const days = Number(oppPeriodo);
        return (Date.now() - new Date(o.criadoEm).getTime()) / 86400000 <= days;
      })();
      const text = `${o.nome} ${o.status} ${o.owner}`.toLowerCase();
      return byClient && byStatus && byPeriod && (!search || text.includes(search)) && (!global || text.includes(global));
    });

    const selectedOpp = state.selectedOpportunityId ? getOpportunity(state.selectedOpportunityId) : null;
    setBreadcrumb(selectedOpp ? `Oportunidades / ${selectedOpp.nome}` : "Oportunidades");
    const quotesForOpp = selectedOpp ? data.quotes.filter((q) => q.oportunidadeId === selectedOpp.id) : [];

    viewRoot.innerHTML = `
      <div class="filters">
        <select id="oppCliente">
          <option value="all">Cliente (todos)</option>
          ${data.clients.map((c) => `<option value="${c.id}" ${String(c.id) === oppClienteId ? "selected" : ""}>${getClientName(c)}</option>`).join("")}
        </select>
        <select id="oppStatus">
          <option value="all">Status (todos)</option>
          ${["Aberta", "Ganha", "Perdida"].map((s) => `<option ${s === oppStatus ? "selected" : ""}>${s}</option>`).join("")}
        </select>
        <select id="oppPeriodo">
          <option value="all">Período (todos)</option>
          <option value="30" ${oppPeriodo === "30" ? "selected" : ""}>Últimos 30 dias</option>
          <option value="90" ${oppPeriodo === "90" ? "selected" : ""}>Últimos 90 dias</option>
          <option value="365" ${oppPeriodo === "365" ? "selected" : ""}>Último ano</option>
        </select>
        <input id="oppSearch" placeholder="Buscar oportunidade..." value="${state.filters.oppSearch}" />
      </div>
      <div class="section">
        <table class="table">
          <thead>
            <tr>
              <th>Oportunidade</th>
              <th>Cliente</th>
              <th>Status</th>
              <th>Owner</th>
              <th>Criado em</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map((o) => {
              const client = getClient(o.clienteId);
              return `
                <tr data-opp-id="${o.id}">
                  <td>${o.nome}</td>
                  <td>${getClientName(client)}</td>
                  <td>${badge(o.status)}</td>
                  <td>${o.owner}</td>
                  <td>${formatDate(o.criadoEm)}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
      <div class="section" style="margin-top: 16px;">
        <h3>Cotações da Oportunidade</h3>
        ${selectedOpp ? `
          <div class="muted" style="margin-bottom: 10px;">${selectedOpp.nome} • ${getClientName(getClient(selectedOpp.clienteId))}</div>
          <table class="table">
            <thead>
              <tr>
                <th>Modalidade</th>
                <th>Status</th>
                <th>Valor Estimado</th>
                <th>Atualizado em</th>
              </tr>
            </thead>
            <tbody>
              ${quotesForOpp.map((q) => `
                <tr data-quote-id="${q.id}">
                  <td>${modalityBadge(q.modalidade)}</td>
                  <td>${badge(q.status)}</td>
                  <td>R$ ${q.valorEstimado.toLocaleString("pt-BR")}</td>
                  <td>${formatDate(q.atualizadoEm)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        ` : `<div class="muted">Selecione uma oportunidade para ver as cotações.</div>`}
      </div>
    `;

    document.getElementById("oppCliente").onchange = (e) => {
      state.filters.oppClienteId = e.target.value;
      renderOportunidades();
    };
    document.getElementById("oppStatus").onchange = (e) => {
      state.filters.oppStatus = e.target.value;
      renderOportunidades();
    };
    document.getElementById("oppPeriodo").onchange = (e) => {
      state.filters.oppPeriodo = e.target.value;
      renderOportunidades();
    };
    document.getElementById("oppSearch").oninput = (e) => {
      state.filters.oppSearch = e.target.value;
      renderOportunidades();
    };

    document.querySelectorAll("[data-opp-id]").forEach((row) => {
      row.addEventListener("click", () => {
        state.selectedOpportunityId = Number(row.dataset.oppId);
        const opp = getOpportunity(state.selectedOpportunityId);
        setBreadcrumb(`Oportunidades / ${opp.nome}`);
        renderOportunidades();
      });
    });

    document.querySelectorAll("[data-quote-id]").forEach((row) => {
      row.addEventListener("click", () => openQuoteWorkspace(Number(row.dataset.quoteId)));
    });

    document.getElementById("btnNovaOportunidade").onclick = () => openNewOpportunityModal();
    document.getElementById("btnVerKanban").onclick = () => {
      state.view = "kanban";
      setActiveMenu("kanban");
      renderView();
    };
  };

  const renderKanban = () => {
    setBreadcrumb("Oportunidades / Kanban");
    contentActions.innerHTML = `
      <button class="btn secondary" id="btnVerLista">Ver Lista</button>
      <button class="btn" id="btnNovaOportunidade">Nova Oportunidade</button>
    `;

    const { kanbanClienteId, kanbanSearch } = state.filters;
    const search = kanbanSearch.toLowerCase().trim();
    const global = state.globalSearch.toLowerCase().trim();

    const filtered = data.opportunities.filter((o) => {
      const byClient = kanbanClienteId === "all" || o.clienteId === Number(kanbanClienteId);
      const text = `${o.nome} ${o.status} ${o.owner}`.toLowerCase();
      return byClient && (!search || text.includes(search)) && (!global || text.includes(global));
    });

    const columns = [
      { key: "Aberta", label: "Abertas", hint: "Em andamento" },
      { key: "Ganha", label: "Ganhas", hint: "Fechadas" },
      { key: "Perdida", label: "Perdidas", hint: "Encerradas" }
    ];

    viewRoot.innerHTML = `
      <div class="kanban-toolbar">
        <select id="kanbanCliente">
          <option value="all">Cliente (todos)</option>
          ${data.clients.map((c) => `<option value="${c.id}" ${String(c.id) === kanbanClienteId ? "selected" : ""}>${getClientName(c)}</option>`).join("")}
        </select>
        <input id="kanbanSearch" placeholder="Buscar oportunidade..." value="${state.filters.kanbanSearch}" />
        <div class="muted">Arraste e solte (simulação)</div>
      </div>
      <div class="kanban-board">
        ${columns.map((col) => {
          const items = filtered.filter((o) => o.status === col.key);
          return `
            <div class="kanban-column">
              <div class="kanban-column-header">
                <div>
                  <div class="kanban-column-title">${col.label}</div>
                  <div class="kanban-column-hint">${col.hint}</div>
                </div>
                <div class="kanban-count">${items.length}</div>
              </div>
              <div class="kanban-column-body">
                ${items.length ? items.map((o) => {
                  const client = getClient(o.clienteId);
                  const quotes = data.quotes.filter((q) => q.oportunidadeId === o.id);
                  const totalValue = quotes.reduce((acc, q) => acc + q.valorEstimado, 0);
                  const totalLabel = quotes.length ? `R$ ${totalValue.toLocaleString("pt-BR")}` : "Sem cotações";
                  return `
                    <div class="kanban-card" data-opp-id="${o.id}">
                      <div class="kanban-card-title">${o.nome}</div>
                      <div class="kanban-card-meta">${getClientName(client)}</div>
                      <div class="kanban-card-footer">
                        <span>${o.owner}</span>
                        <span>${totalLabel}</span>
                      </div>
                    </div>
                  `;
                }).join("") : `<div class="kanban-empty">Sem oportunidades</div>`}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    document.getElementById("kanbanCliente").onchange = (e) => {
      state.filters.kanbanClienteId = e.target.value;
      renderKanban();
    };
    document.getElementById("kanbanSearch").oninput = (e) => {
      state.filters.kanbanSearch = e.target.value;
      renderKanban();
    };

    document.querySelectorAll("[data-opp-id]").forEach((card) => {
      card.addEventListener("click", () => openOpportunityDrawer(Number(card.dataset.oppId)));
    });

    document.getElementById("btnNovaOportunidade").onclick = () => openNewOpportunityModal();
    document.getElementById("btnVerLista").onclick = () => {
      state.view = "oportunidades";
      setActiveMenu("oportunidades");
      renderView();
    };
  };

  const renderLogin = () => {
    if (!loginRoot) return;
    loginRoot.innerHTML = `
      <div class="login-card">
        <div class="login-brand">
          <img src="compsis.svg" alt="Compsis" />
          <div class="login-title">Compsis</div>
          <div class="login-sub">Precificação – Pedágios</div>
        </div>
        <form class="login-form" id="loginForm" autocomplete="off">
          <label for="loginUser">Usuário</label>
          <input id="loginUser" type="email" autocomplete="username" placeholder="nome@compsis.com" required />
          <label for="loginPass">Senha</label>
          <input id="loginPass" type="password" autocomplete="current-password" placeholder="••••••••" required />
          <button class="btn login-submit" type="submit">Entrar</button>
          <button class="btn secondary login-guest" type="button" id="loginGuest">Entrar como visitante</button>
        </form>
        <div class="login-footer">
          <a href="#">Esqueci a senha</a>
          <span class="login-hint">Acesso simulado</span>
          <span class="login-error" id="loginError" aria-live="polite"></span>
        </div>
      </div>
    `;

    const loginForm = document.getElementById("loginForm");
    const loginUser = document.getElementById("loginUser");
    const loginPass = document.getElementById("loginPass");
    const loginError = document.getElementById("loginError");

    const attemptLogin = (asGuest = false) => {
      if (loginError) loginError.textContent = "";
      if (asGuest) {
        state.currentUserId = data.users[0]?.id || 1;
        enterApp();
        return;
      }
      const email = loginUser.value.trim();
      if (!email) {
        if (loginError) loginError.textContent = "Informe o usuário.";
        loginUser.focus();
        return;
      }
      const matched = data.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      state.currentUserId = matched ? matched.id : (data.users[0]?.id || 1);
      if (!loginPass.value.trim()) {
        if (loginError) loginError.textContent = "Informe a senha.";
        loginPass.focus();
        return;
      }
      enterApp();
    };

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      attemptLogin(false);
    });

    document.getElementById("loginGuest").onclick = () => attemptLogin(true);
    loginUser.focus();
  };

  const startLogin = () => {
    state.isAuthenticated = false;
    setLoginMode(true);
  };

  const brStates = ["AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"];
  const imagemServices = [
    "Documentação técnica",
    "Configuração de equipamentos",
    "Visita técnica",
    "Implantação",
    "Gerente de projeto",
    "Engenharia",
    "Operação assistida",
    "Treinamento",
    "Testes",
    "Consultoria",
    "Horas de risco",
    "Desenvolvimento"
  ];
  const freeFlowServices = [
    "Projeto",
    "Lista de material",
    "Configuração de fábrica",
    "Visita técnica",
    "Implantação",
    "Gerente de projeto",
    "Operação assistida",
    "Treinamento",
    "Testes",
    "Consultoria",
    "Desenvolvimento",
    "Manual de manutenção"
  ];
  const sicatServices = [
    "Implantação",
    "Treinamento",
    "Testes ARTESP",
    "Engenharia",
    "Desenvolvimento",
    "Operação assistida"
  ];
  const sicatLicenses = [
    "Pista manual",
    "Pista AVI",
    "Pista mista",
    "Pista bidirecional",
    "N2",
    "N3",
    "Mensageria",
    "Autopay",
    "GFILA",
    "ATM",
    "Perfilometria",
    "Integração evasão"
  ];

  const renderYesNoOptions = (selected = "Não") => ["Sim", "Não"].map((item) => `
    <option ${item === selected ? "selected" : ""}>${item}</option>
  `).join("");

  const renderUfOptions = (selected = "SP") => brStates.map((uf) => `
    <option value="${uf}" ${uf === selected ? "selected" : ""}>${uf}</option>
  `).join("");

  const renderChecklist = (items, inputType = "checkbox") => items.map((item, index) => `
    <label class="check-item">
      <input type="${inputType}" name="check-${index}-${escapeHtml(item)}" />
      <span>${escapeHtml(item)}</span>
    </label>
  `).join("");

  const renderPricingRow = (row = {}) => `
    <tr data-pricing-row>
      <td><input class="editable-field" data-field="descricao" value="${escapeHtml(row.descricao || "")}" /></td>
      <td><input class="editable-field" data-field="custo" type="number" step="0.01" value="${Number(row.custo || 0)}" /></td>
      <td><input class="editable-field" data-field="margem" type="number" step="0.01" value="${Number(row.margem || 0)}" /></td>
      <td><input data-field="preco" readonly /></td>
      <td><input class="editable-field" data-field="pis" type="number" step="0.01" value="${Number(row.pis ?? 0)}" /></td>
      <td><input class="editable-field" data-field="cofins" type="number" step="0.01" value="${Number(row.cofins ?? 0)}" /></td>
      <td><input class="editable-field" data-field="icms" type="number" step="0.01" value="${Number(row.icms ?? 0)}" /></td>
      <td><input class="editable-field" data-field="ipi" type="number" step="0.01" value="${Number(row.ipi ?? 0)}" /></td>
      <td><input class="editable-field" data-field="iss" type="number" step="0.01" value="${Number(row.iss ?? 0)}" /></td>
      <td><input class="editable-field" data-field="difal" type="number" step="0.01" value="${Number(row.difal ?? 0)}" /></td>
    </tr>
  `;

  const renderFreeFlowPracaRow = (index = 1) => `
    <tr>
      <td><input class="editable-field" value="Pista ${index}" /></td>
      <td>
        <select class="editable-field">
          <option>Simples</option>
          <option>Dupla</option>
        </select>
      </td>
      <td>
        <select class="editable-field">
          <option>U</option>
          <option>D</option>
        </select>
      </td>
      <td><input class="editable-field" type="number" min="0" value="2" /></td>
      <td><input class="editable-field" type="number" min="0" value="1" /></td>
      <td><input class="editable-field" type="number" min="0" value="2" /></td>
      <td><input class="editable-field" type="number" min="0" value="1" /></td>
      <td>
        <select class="editable-field">
          <option>A</option>
          <option>B</option>
          <option>C</option>
        </select>
      </td>
      <td>
        <select class="editable-field">
          ${renderYesNoOptions("Não")}
        </select>
      </td>
      <td>
        <select class="editable-field">
          ${renderYesNoOptions("Não")}
        </select>
      </td>
      <td><input class="editable-field" type="number" min="0" value="1" /></td>
      <td><input class="editable-field" value="FF-${index.toString().padStart(2, "0")}" /></td>
    </tr>
  `;

  const renderSicatPracaRow = (index = 1) => `
    <tr>
      <td><input class="editable-field" value="Praça ${index}" /></td>
      <td>
        <select class="editable-field">
          <option>Principal</option>
          <option>Secundária</option>
          <option>Auxiliar</option>
        </select>
      </td>
      <td><select class="editable-field">${renderYesNoOptions("Sim")}</select></td>
      <td><select class="editable-field">${renderYesNoOptions("Não")}</select></td>
      <td><select class="editable-field">${renderYesNoOptions("Não")}</select></td>
      <td><select class="editable-field">${renderYesNoOptions("Sim")}</select></td>
      <td><select class="editable-field">${renderYesNoOptions("Não")}</select></td>
      <td><select class="editable-field">${renderYesNoOptions("Não")}</select></td>
      <td><select class="editable-field">${renderYesNoOptions("Não")}</select></td>
      <td><select class="editable-field">${renderYesNoOptions("Não")}</select></td>
      <td><input class="editable-field" type="number" min="0" value="6" /></td>
    </tr>
  `;

  const renderImagemWorkspace = ({ quote, opp, client, versionVigente }) => {
    const rows = getPricingPreset("imagem");
    const userNameValue = getUser(state.currentUserId)?.nome || "Equipe";
    const equipamentoCards = ["GFILA", "SAT", "SAT contador de eixo", "IVA"];
    return `
      <div id="workspaceQuoteRoot" class="quote-dashboard quote-imagem">
        <div class="quote-grid-2">
          <section class="section quote-card">
            <h3>Header</h3>
            <div class="quote-grid-2 compact">
              <div class="quote-logo-box">
                <img src="compsis.svg" alt="Compsis" />
                <div>
                  <strong>OPORTUNIDADE COMPSIS</strong>
                  <div class="muted">Ferramenta de cotação comercial</div>
                </div>
              </div>
              <div class="form-grid quote-form-tight">
                <div>
                  <label>ID</label>
                  <input class="editable-field" value="COT-${quote.id}" />
                </div>
                <div>
                  <label>Data</label>
                  <input class="editable-field" type="date" value="${new Date().toISOString().slice(0, 10)}" />
                </div>
              </div>
            </div>
          </section>
          <section class="section quote-card">
            <h3>Dados da venda</h3>
            <div class="form-grid">
              <div>
                <label>Tipo de venda</label>
                <select class="editable-field">
                  <option>Direta</option>
                  <option>Revenda</option>
                  <option>Mista</option>
                </select>
              </div>
              <div>
                <label>Cliente possui REIDI</label>
                <select class="editable-field">${renderYesNoOptions(client?.possuiReidi ? "Sim" : "Não")}</select>
              </div>
              <div>
                <label>Cliente contribuinte</label>
                <select class="editable-field">${renderYesNoOptions(client?.regimeTributario === "Lucro Real" ? "Sim" : "Não")}</select>
              </div>
              <div>
                <label>Estado destino</label>
                <select class="editable-field">${renderUfOptions(client?.uf || "SP")}</select>
              </div>
              <div>
                <label>Garantia no unitário</label>
                <select class="editable-field">${renderYesNoOptions("Não")}</select>
              </div>
            </div>
          </section>
        </div>

        <section class="section quote-card">
          <h3>Dados da proposta</h3>
          <div class="quote-grid-2">
            <div class="form-grid">
              <div>
                <label>Código</label>
                <input class="editable-field" value="PROP-${quote.id.toString().padStart(4, "0")}" />
              </div>
              <div>
                <label>Data</label>
                <input class="editable-field" type="date" value="${new Date().toISOString().slice(0, 10)}" />
              </div>
              <div>
                <label>Cliente</label>
                <input class="editable-field" value="${escapeHtml(getClientName(client))}" />
              </div>
              <div>
                <label>Descrição</label>
                <input class="editable-field" value="${escapeHtml(opp.nome)}" />
              </div>
            </div>
            <div class="form-grid">
              <div>
                <label>Elaborado por</label>
                <input class="editable-field" value="${escapeHtml(userNameValue)}" />
              </div>
              <div>
                <label>Revisão</label>
                <input class="editable-field" value="V${versionVigente?.numero || 1}" />
              </div>
              <div>
                <label>Última revisão</label>
                <input class="editable-field" type="date" value="${new Date(quote.atualizadoEm).toISOString().slice(0, 10)}" />
              </div>
            </div>
          </div>
        </section>

        <section class="section quote-card">
          <div class="quote-section-head">
            <h3>Tabela de formação de preço</h3>
            <div class="actions-row">
              <button class="btn secondary btn-inline" type="button" data-action="add-pricing-row">Adicionar linha</button>
              <button class="btn secondary btn-inline" type="button" data-action="edit-pricing-row">Editar linha</button>
            </div>
          </div>
          <table class="table quote-table" data-pricing-table data-pricing-formula="division">
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Custo Variável</th>
                <th>Margem (%)</th>
                <th>Preço de Venda</th>
                <th>PIS</th>
                <th>COFINS</th>
                <th>ICMS</th>
                <th>IPI</th>
                <th>ISS</th>
                <th>DIFAL</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => renderPricingRow(row)).join("")}
            </tbody>
          </table>
        </section>

        <div class="quote-grid-2">
          <section class="section quote-card">
            <h3>Cálculo de contribuição</h3>
            <div class="form-grid">
              <div>
                <label>Custo variável total</label>
                <input data-metric="custo-total" data-format="currency" readonly />
              </div>
              <div>
                <label>Receita líquida</label>
                <input data-metric="receita-liquida" data-format="currency" readonly />
              </div>
              <div>
                <label>Margem de contribuição</label>
                <input data-metric="margem-contribuicao" data-format="currency" readonly />
              </div>
              <div>
                <label>Percentual</label>
                <input data-metric="percentual-contribuicao" data-format="percent" readonly />
              </div>
            </div>
          </section>
          <section class="section quote-card">
            <h3>Resumo financeiro</h3>
            <div class="form-grid">
              <div>
                <label>Faturamento direto ao cliente</label>
                <input class="editable-field" type="number" step="0.01" value="${Number(quote.valorEstimado * 0.55).toFixed(2)}" />
              </div>
              <div>
                <label>Faturamento COMPSIS</label>
                <input class="editable-field" type="number" step="0.01" value="${Number(quote.valorEstimado * 0.45).toFixed(2)}" />
              </div>
              <div>
                <label>Valor global da proposta</label>
                <input data-metric="valor-global" data-format="currency" readonly />
              </div>
              <div>
                <label>Margem de negociação</label>
                <input data-metric="margem-negociacao" data-format="percent" readonly />
              </div>
            </div>
          </section>
        </div>

        <section class="section quote-card">
          <h3>Configuração do equipamento</h3>
          <div class="quote-card-grid">
            ${equipamentoCards.map((item) => `
              <article class="equipment-card">
                <h4>${item}</h4>
                <label>Quantidade</label>
                <input class="editable-field" type="number" min="0" value="1" />
                <table class="table quote-table compact">
                  <thead>
                    <tr>
                      <th>Opção</th>
                      <th>Selecionar</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Padrão</td>
                      <td><input type="checkbox" checked /></td>
                    </tr>
                    <tr>
                      <td>Expansão</td>
                      <td><input type="checkbox" /></td>
                    </tr>
                  </tbody>
                </table>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="section quote-card">
          <h3>Serviços do projeto</h3>
          <table class="table quote-table">
            <thead>
              <tr>
                <th>Serviço</th>
                <th>Sim/Não</th>
              </tr>
            </thead>
            <tbody>
              ${imagemServices.map((item) => `
                <tr>
                  <td>${item}</td>
                  <td><select class="editable-field">${renderYesNoOptions("Não")}</select></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>

        <section class="section quote-card quote-actions">
          <h3>Botões operacionais</h3>
          <div class="actions-row">
            ${["Atualizar custos", "Subir revisão", "Criar simulação", "Equalizar margem", "Atingir valor", "Editar linha"].map((action) => `
              <button class="btn ${action === "Atualizar custos" || action === "Subir revisão" ? "" : "secondary"}" type="button" data-quote-op="${action}">${action}</button>
            `).join("")}
          </div>
        </section>
      </div>
    `;
  };

  const renderFreeFlowWorkspace = ({ quote, opp, client, versionVigente }) => {
    const rows = getPricingPreset("freeflow");
    const userNameValue = getUser(state.currentUserId)?.nome || "Equipe";
    return `
      <div id="workspaceQuoteRoot" class="quote-dashboard quote-freeflow">
        <section class="section quote-card">
          <h3>Cabeçalho</h3>
          <div class="quote-grid-5">
            <div>
              <label>Código da proposta</label>
              <input class="editable-field" value="FF-${quote.id.toString().padStart(4, "0")}" />
            </div>
            <div>
              <label>Data</label>
              <input class="editable-field" type="date" value="${new Date().toISOString().slice(0, 10)}" />
            </div>
            <div>
              <label>Elaborado por</label>
              <input class="editable-field" value="${escapeHtml(userNameValue)}" />
            </div>
            <div>
              <label>Revisão</label>
              <input class="editable-field" value="V${versionVigente?.numero || 1}" />
            </div>
            <div>
              <label>Última revisão</label>
              <input class="editable-field" type="date" value="${new Date(quote.atualizadoEm).toISOString().slice(0, 10)}" />
            </div>
          </div>
        </section>

        <div class="quote-grid-2">
          <section class="section quote-card">
            <h3>Dados da proposta</h3>
            <div class="form-grid">
              <div>
                <label>Cliente</label>
                <input class="editable-field" value="${escapeHtml(getClientName(client))}" />
              </div>
              <div>
                <label>Descrição</label>
                <input class="editable-field" value="${escapeHtml(opp.nome)}" />
              </div>
              <div>
                <label>Estado destino</label>
                <select class="editable-field">${renderUfOptions(client?.uf || "SP")}</select>
              </div>
              <label class="check-item inline-check">
                <input type="checkbox" ${client?.regimeTributario === "Lucro Real" ? "checked" : ""} />
                <span>Cliente contribuinte</span>
              </label>
              <label class="check-item inline-check">
                <input type="checkbox" ${client?.possuiReidi ? "checked" : ""} />
                <span>Possui REIDI</span>
              </label>
            </div>
          </section>
          <section class="section quote-card">
            <h3>Dados da venda</h3>
            <div class="form-grid">
              <div>
                <label>Tipo de venda</label>
                <select class="editable-field">
                  <option>Direta</option>
                  <option>Revenda</option>
                  <option>Mista</option>
                </select>
              </div>
              <div>
                <label>Garantia no unitário</label>
                <select class="editable-field">${renderYesNoOptions("Não")}</select>
              </div>
              <label class="check-item inline-check">
                <input type="checkbox" checked />
                <span>Faturamento direto ao cliente</span>
              </label>
              <label class="check-item inline-check">
                <input type="checkbox" />
                <span>Faturamento COMPSIS</span>
              </label>
            </div>
          </section>
        </div>

        <section class="section quote-card">
          <div class="quote-section-head">
            <h3>Tabela de composição de custos</h3>
            <div class="actions-row">
              <button class="btn secondary btn-inline" type="button" data-action="add-pricing-row">Adicionar linha</button>
              <button class="btn secondary btn-inline" type="button" data-action="edit-pricing-row">Editar linha</button>
            </div>
          </div>
          <table class="table quote-table" data-pricing-table data-pricing-formula="markup">
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Custo variável</th>
                <th>Margem</th>
                <th>Preço de venda</th>
                <th>PIS</th>
                <th>COFINS</th>
                <th>ICMS</th>
                <th>IPI</th>
                <th>ISS</th>
                <th>DIFAL</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => renderPricingRow(row)).join("")}
            </tbody>
          </table>
          <div class="quote-kpi-row">
            <div class="kpi-card"><span>Custo total</span><strong data-metric="custo-total" data-format="currency"></strong></div>
            <div class="kpi-card"><span>Receita líquida</span><strong data-metric="receita-liquida" data-format="currency"></strong></div>
            <div class="kpi-card"><span>Margem de contribuição</span><strong data-metric="margem-contribuicao" data-format="currency"></strong></div>
          </div>
        </section>

        <section class="section quote-card">
          <div class="quote-section-head">
            <h3>Configuração da Praça Free Flow</h3>
            <button class="btn secondary btn-inline" type="button" data-action="add-freeflow-praca">Adicionar linha</button>
          </div>
          <table class="table quote-table">
            <thead>
              <tr>
                <th>Nome pista</th>
                <th>Tipo pista</th>
                <th>Pontos</th>
                <th>Faixas S1</th>
                <th>Acost. S1</th>
                <th>Faixas S2</th>
                <th>Acost. S2</th>
                <th>Sensor acost.</th>
                <th>Entre-faixas</th>
                <th>Reversível</th>
                <th>Qtd pórticos</th>
                <th>Código modelo</th>
              </tr>
            </thead>
            <tbody data-freeflow-praca-body>
              ${renderFreeFlowPracaRow(1)}
            </tbody>
          </table>
        </section>

        <div class="quote-grid-2">
          <section class="section quote-card">
            <h3>Seleção de equipamentos</h3>
            <div class="check-group">
              <h4>Grupo LPR</h4>
              <div class="check-grid">${renderChecklist(["LPR Dahua", "LPR Tolling+"])}</div>
            </div>
            <div class="check-group">
              <h4>Grupo Servidores</h4>
              <div class="check-grid">${renderChecklist(["Servidor APP", "Servidor BD", "Servidor ML", "Servidor Backup"])}</div>
            </div>
            <div class="check-group">
              <h4>Grupo Infraestrutura</h4>
              <div class="check-grid">${renderChecklist(["Switch", "NVR", "QNAP", "HD"])}</div>
            </div>
            <div class="check-group">
              <h4>Grupo Pista</h4>
              <div class="check-grid">${renderChecklist(["Reader RF", "Antena", "Rádio 5.9G"])}</div>
            </div>
          </section>
          <section class="section quote-card">
            <h3>Software</h3>
            <div class="check-group">
              <h4>Checklists</h4>
              <div class="check-grid">${renderChecklist(["Módulo RSE", "Módulo OBO", "Módulo CBO"])}</div>
            </div>
            <div class="check-group">
              <h4>Licenças</h4>
              <div class="check-grid">${renderChecklist(["LPR-F", "LPR-T"])}</div>
            </div>
          </section>
        </div>

        <section class="section quote-card">
          <h3>Serviços</h3>
          <div class="check-grid">
            ${renderChecklist(freeFlowServices)}
          </div>
        </section>

        <section class="section quote-card">
          <h3>Resultado</h3>
          <div class="quote-kpi-row">
            <div class="kpi-card"><span>Valor global da proposta</span><strong data-metric="valor-global" data-format="currency"></strong></div>
            <div class="kpi-card"><span>Margem total</span><strong data-metric="margem-total" data-format="percent"></strong></div>
            <div class="kpi-card"><span>Receita líquida</span><strong data-metric="receita-liquida" data-format="currency"></strong></div>
          </div>
        </section>

        <section class="section quote-card quote-actions">
          <h3>Botões</h3>
          <div class="actions-row">
            ${["Atualizar custos", "Equalizar margem", "Criar simulação", "Subir revisão"].map((action) => `
              <button class="btn ${action === "Atualizar custos" || action === "Criar simulação" ? "" : "secondary"}" type="button" data-quote-op="${action}">${action}</button>
            `).join("")}
          </div>
        </section>
      </div>
    `;
  };

  const renderSicatWorkspace = ({ quote, opp, client, versionVigente }) => {
    const rows = getPricingPreset("sicat");
    const userNameValue = getUser(state.currentUserId)?.nome || "Equipe";
    return `
      <div id="workspaceQuoteRoot" class="quote-dashboard quote-sicat">
        <section class="section quote-card">
          <h3>Cabeçalho</h3>
          <div class="quote-grid-2 compact">
            <div class="quote-logo-box">
              <img src="compsis.svg" alt="Compsis" />
              <div>
                <strong>Oportunidade COMPSIS</strong>
                <div class="muted">Proposta comercial SICAT</div>
              </div>
            </div>
            <div class="form-grid quote-form-tight">
              <div>
                <label>ID da proposta</label>
                <input class="editable-field" value="SIC-${quote.id.toString().padStart(4, "0")}" />
              </div>
              <div>
                <label>Data</label>
                <input class="editable-field" type="date" value="${new Date().toISOString().slice(0, 10)}" />
              </div>
            </div>
          </div>
        </section>

        <section class="section quote-card">
          <h3>Dados da Proposta</h3>
          <div class="quote-grid-2">
            <div class="form-grid">
              <div>
                <label>Código</label>
                <input class="editable-field" value="PROP-${quote.id.toString().padStart(4, "0")}" />
              </div>
              <div>
                <label>Data</label>
                <input class="editable-field" type="date" value="${new Date().toISOString().slice(0, 10)}" />
              </div>
              <div>
                <label>Cliente</label>
                <input class="editable-field" value="${escapeHtml(getClientName(client))}" />
              </div>
              <div>
                <label>Descrição</label>
                <input class="editable-field" value="${escapeHtml(opp.nome)}" />
              </div>
            </div>
            <div class="form-grid">
              <div>
                <label>Elaborado por</label>
                <input class="editable-field" value="${escapeHtml(userNameValue)}" />
              </div>
              <div>
                <label>Revisão</label>
                <input class="editable-field" value="V${versionVigente?.numero || 1}" />
              </div>
              <div>
                <label>Última revisão</label>
                <input class="editable-field" type="date" value="${new Date(quote.atualizadoEm).toISOString().slice(0, 10)}" />
              </div>
            </div>
          </div>
        </section>

        <section class="section quote-card">
          <h3>Dados da Venda</h3>
          <div class="form-grid">
            <div>
              <label>Tipo de venda</label>
              <select class="editable-field">
                <option>Direta</option>
                <option>Revenda</option>
                <option>Mista</option>
              </select>
            </div>
            <div>
              <label>Cliente possui REIDI</label>
              <select class="editable-field">${renderYesNoOptions(client?.possuiReidi ? "Sim" : "Não")}</select>
            </div>
            <div>
              <label>Cliente contribuinte</label>
              <select class="editable-field">${renderYesNoOptions(client?.regimeTributario === "Lucro Real" ? "Sim" : "Não")}</select>
            </div>
            <div>
              <label>Estado destino</label>
              <select class="editable-field">${renderUfOptions(client?.uf || "SP")}</select>
            </div>
            <div>
              <label>Garantia no unitário</label>
              <select class="editable-field">${renderYesNoOptions("Não")}</select>
            </div>
          </div>
        </section>

        <section class="section quote-card">
          <div class="quote-section-head">
            <h3>Tabela de composição de preço</h3>
            <div class="actions-row">
              <button class="btn secondary btn-inline" type="button" data-action="add-pricing-row">Adicionar linha</button>
              <button class="btn secondary btn-inline" type="button" data-action="edit-pricing-row">Editar linha</button>
            </div>
          </div>
          <table class="table quote-table" data-pricing-table data-pricing-formula="markup">
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Custo variável</th>
                <th>Margem</th>
                <th>Preço de venda</th>
                <th>PIS</th>
                <th>COFINS</th>
                <th>ICMS</th>
                <th>IPI</th>
                <th>ISS</th>
                <th>DIFAL</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => renderPricingRow(row)).join("")}
            </tbody>
          </table>
        </section>

        <section class="section quote-card">
          <h3>Indicadores financeiros</h3>
          <div class="quote-kpi-row">
            <div class="kpi-card"><span>Custo variável total</span><strong data-metric="custo-total" data-format="currency"></strong></div>
            <div class="kpi-card"><span>Receita líquida</span><strong data-metric="receita-liquida" data-format="currency"></strong></div>
            <div class="kpi-card"><span>Margem de contribuição</span><strong data-metric="margem-contribuicao" data-format="currency"></strong></div>
            <div class="kpi-card"><span>Percentual de contribuição</span><strong data-metric="percentual-contribuicao" data-format="percent"></strong></div>
          </div>
        </section>

        <section class="section quote-card quote-actions">
          <h3>Botões de ação</h3>
          <div class="actions-row">
            ${["Atualizar custos", "Subir revisão", "Criar simulação", "Equalizar margem", "Atingir valor", "Editar linha"].map((action) => `
              <button class="btn ${action === "Atualizar custos" || action === "Criar simulação" || action === "Atingir valor" ? "" : "secondary"}" type="button" data-quote-op="${action}">${action}</button>
            `).join("")}
          </div>
        </section>

        <section class="section quote-card">
          <div class="quote-section-head">
            <h3>Configuração da Praça</h3>
            <button class="btn secondary btn-inline" type="button" data-action="add-sicat-praca">Adicionar praça</button>
          </div>
          <table class="table quote-table">
            <thead>
              <tr>
                <th>Praça</th>
                <th>Tipo de praça</th>
                <th>Manual</th>
                <th>Moto completa</th>
                <th>Extra larga</th>
                <th>AVI</th>
                <th>Mista</th>
                <th>Bidirecional</th>
                <th>Reversível</th>
                <th>Auxiliar</th>
                <th>Total por praça</th>
              </tr>
            </thead>
            <tbody data-sicat-praca-body>
              ${renderSicatPracaRow(1)}
            </tbody>
          </table>
        </section>

        <div class="quote-grid-2">
          <section class="section quote-card">
            <h3>Sistemas utilizados</h3>
            <table class="table quote-table">
              <thead>
                <tr>
                  <th>Sistema</th>
                  <th>SIM/NÃO</th>
                </tr>
              </thead>
              <tbody>
                ${["Sistema de Arrecadação", "Semiautomático", "Lombada eletrônica", "Sistema de evasão", "LPR", "Balança de pesagem", "ATM"].map((item) => `
                  <tr>
                    <td>${item}</td>
                    <td><select class="editable-field">${renderYesNoOptions("Não")}</select></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </section>
          <section class="section quote-card">
            <h3>Equipamentos</h3>
            <div class="equipment-grid">
              ${["Cancela", "Câmeras", "Barreira ótica", "Semáforos", "Sensores óticos", "Equipamentos cabine"].map((item) => `
                <article class="equipment-card">
                  <h4>${item}</h4>
                  <label>Modelo</label>
                  <select class="editable-field">
                    <option>Padrão</option>
                    <option>Avançado</option>
                    <option>Customizado</option>
                  </select>
                  <label>Ativo</label>
                  <select class="editable-field">${renderYesNoOptions("Sim")}</select>
                </article>
              `).join("")}
            </div>
          </section>
        </div>

        <section class="section quote-card">
          <h3>Licenças SICAT</h3>
          <div class="check-grid">
            ${renderChecklist(sicatLicenses)}
          </div>
        </section>

        <section class="section quote-card">
          <h3>Serviços</h3>
          <div class="check-grid">
            ${renderChecklist(sicatServices)}
          </div>
        </section>
      </div>
    `;
  };

  const renderWorkspaceByModality = (context) => {
    const mode = normalizeModality(context.quote.modalidade);
    if (mode === "imagem") return renderImagemWorkspace(context);
    if (mode === "freeflow") return renderFreeFlowWorkspace(context);
    return renderSicatWorkspace(context);
  };

  const formatMetricByType = (value, format) => {
    if (format === "percent") return formatPercent(value);
    if (format === "number") return Number(value || 0).toLocaleString("pt-BR");
    return formatCurrency(value);
  };

  const setMetricValue = (root, metric, value, forcedFormat = null) => {
    root.querySelectorAll(`[data-metric="${metric}"]`).forEach((element) => {
      const format = forcedFormat || element.dataset.format || "currency";
      const text = formatMetricByType(value, format);
      if (["INPUT", "TEXTAREA", "SELECT"].includes(element.tagName)) {
        element.value = text;
      } else {
        element.textContent = text;
      }
    });
  };

  const recalcPricingTable = (root) => {
    const table = root.querySelector("[data-pricing-table]");
    if (!table) return;
    const formula = table.dataset.pricingFormula || "markup";
    let custoTotal = 0;
    let receitaLiquida = 0;
    let faturamentoBruto = 0;

    table.querySelectorAll("[data-pricing-row]").forEach((row) => {
      const custo = parseInputNumber(row.querySelector("[data-field='custo']")?.value);
      const margem = parseInputNumber(row.querySelector("[data-field='margem']")?.value);
      let preco = 0;
      if (formula === "division") {
        const denominator = 1 - (margem / 100);
        preco = denominator <= 0 ? 0 : custo / denominator;
      } else {
        preco = custo * (1 + (margem / 100));
      }

      const pis = parseInputNumber(row.querySelector("[data-field='pis']")?.value);
      const cofins = parseInputNumber(row.querySelector("[data-field='cofins']")?.value);
      const icms = parseInputNumber(row.querySelector("[data-field='icms']")?.value);
      const ipi = parseInputNumber(row.querySelector("[data-field='ipi']")?.value);
      const iss = parseInputNumber(row.querySelector("[data-field='iss']")?.value);
      const difal = parseInputNumber(row.querySelector("[data-field='difal']")?.value);
      const taxRate = (pis + cofins + icms + ipi + iss + difal) / 100;
      const taxValue = preco * taxRate;
      const liquido = preco - taxValue;

      const precoField = row.querySelector("[data-field='preco']");
      if (precoField) precoField.value = formatCurrency(preco);

      custoTotal += custo;
      receitaLiquida += liquido;
      faturamentoBruto += preco;
    });

    const margemContribuicao = receitaLiquida - custoTotal;
    const percentualContribuicao = receitaLiquida ? (margemContribuicao / receitaLiquida) * 100 : 0;

    setMetricValue(root, "custo-total", custoTotal);
    setMetricValue(root, "receita-liquida", receitaLiquida);
    setMetricValue(root, "margem-contribuicao", margemContribuicao);
    setMetricValue(root, "percentual-contribuicao", percentualContribuicao);
    setMetricValue(root, "valor-global", faturamentoBruto);
    setMetricValue(root, "margem-total", percentualContribuicao, "percent");
    setMetricValue(root, "margem-negociacao", percentualContribuicao, "percent");
  };

  const bindPricingTable = (root) => {
    const table = root.querySelector("[data-pricing-table]");
    if (!table) return;
    const tbody = table.querySelector("tbody");
    if (!tbody) return;

    const bindRow = (row) => {
      row.addEventListener("click", () => {
        tbody.querySelectorAll("tr").forEach((current) => current.classList.remove("selected-row"));
        row.classList.add("selected-row");
      });
      row.querySelectorAll("input, select").forEach((field) => {
        if (field.hasAttribute("readonly")) return;
        field.addEventListener("input", () => recalcPricingTable(root));
        field.addEventListener("change", () => recalcPricingTable(root));
      });
    };

    tbody.querySelectorAll("[data-pricing-row]").forEach((row) => bindRow(row));

    root.querySelectorAll("[data-action='add-pricing-row']").forEach((button) => {
      button.addEventListener("click", () => {
        tbody.insertAdjacentHTML("beforeend", renderPricingRow({
          descricao: "Novo item",
          custo: 0,
          margem: 20,
          ...quoteTaxDefaults
        }));
        const newRow = tbody.querySelector("tr:last-child");
        if (newRow) {
          bindRow(newRow);
          tbody.querySelectorAll("tr").forEach((current) => current.classList.remove("selected-row"));
          newRow.classList.add("selected-row");
          const target = newRow.querySelector("[data-field='descricao']");
          if (target) target.focus();
        }
        recalcPricingTable(root);
      });
    });

    root.querySelectorAll("[data-action='edit-pricing-row']").forEach((button) => {
      button.addEventListener("click", () => {
        const selected = tbody.querySelector(".selected-row");
        if (!selected) {
          showToast("Selecione uma linha da tabela para editar.");
          return;
        }
        selected.querySelector("[data-field='descricao']")?.focus();
        showToast("Linha selecionada para edição.");
      });
    });

    recalcPricingTable(root);
  };

  const bindDynamicRows = (root) => {
    const freeFlowBody = root.querySelector("[data-freeflow-praca-body]");
    const freeFlowAdd = root.querySelector("[data-action='add-freeflow-praca']");
    if (freeFlowBody && freeFlowAdd) {
      freeFlowAdd.addEventListener("click", () => {
        const index = freeFlowBody.children.length + 1;
        freeFlowBody.insertAdjacentHTML("beforeend", renderFreeFlowPracaRow(index));
      });
    }

    const sicatBody = root.querySelector("[data-sicat-praca-body]");
    const sicatAdd = root.querySelector("[data-action='add-sicat-praca']");
    if (sicatBody && sicatAdd) {
      sicatAdd.addEventListener("click", () => {
        const index = sicatBody.children.length + 1;
        sicatBody.insertAdjacentHTML("beforeend", renderSicatPracaRow(index));
      });
    }
  };

  const bindWorkspaceButtons = (root, quote) => {
    root.querySelectorAll("[data-quote-op]").forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.quoteOp;
        if (action === "Subir revisão") {
          createNewVersion(quote.id);
          return;
        }
        if (action === "Atualizar custos") {
          recalcPricingTable(root);
          showToast("Custos atualizados.");
          return;
        }
        if (action === "Editar linha") {
          const editButton = root.querySelector("[data-action='edit-pricing-row']");
          if (editButton) {
            editButton.click();
          } else {
            showToast("Seleção de linha indisponível para esta modalidade.");
          }
          return;
        }
        showToast(`${action} executado (simulação).`);
      });
    });
  };

  const initializeWorkspaceForm = (quote) => {
    const root = document.getElementById("workspaceQuoteRoot");
    if (!root) return;
    bindPricingTable(root);
    bindDynamicRows(root);
    bindWorkspaceButtons(root, quote);
  };

  const renderCotacoes = () => {
    setBreadcrumb("Cotações");
    contentActions.innerHTML = `
      <button class="btn secondary" id="btnAbrirWorkspace">Abrir Workspace</button>
      <button class="btn" id="btnNovaCotacao">Nova Cotação</button>
    `;

    const { cotacaoModalidade, cotacaoStatus, cotacaoSearch } = state.filters;
    const global = state.globalSearch.toLowerCase().trim();
    const search = cotacaoSearch.toLowerCase().trim();

    const filtered = data.quotes.filter((q) => {
      const opp = getOpportunity(q.oportunidadeId);
      const client = getClient(opp.clienteId);
      const byModal = cotacaoModalidade === "all" || normalizeModality(q.modalidade) === normalizeModality(cotacaoModalidade);
      const byStatus = cotacaoStatus === "all" || q.status === cotacaoStatus;
      const text = `${getClientName(client)} ${opp.nome} ${q.modalidade} ${q.status}`.toLowerCase();
      return byModal && byStatus && (!search || text.includes(search)) && (!global || text.includes(global));
    });

    viewRoot.innerHTML = `
      <div class="filters">
        <select id="cotacaoModalidade">
          <option value="all" ${cotacaoModalidade === "all" ? "selected" : ""}>Modalidade (todas)</option>
          ${quoteModalities.map((modality) => `
            <option value="${modality.value}" ${cotacaoModalidade !== "all" && normalizeModality(cotacaoModalidade) === modality.key ? "selected" : ""}>${modality.label}</option>
          `).join("")}
        </select>
        <select id="cotacaoStatus">
          <option value="all">Status (todos)</option>
          ${["Em elaboração", "Enviada", "Revisada", "Aprovada", "Perdida"].map((s) => `<option ${s === cotacaoStatus ? "selected" : ""}>${s}</option>`).join("")}
        </select>
        <input id="cotacaoSearch" placeholder="Buscar cotação..." value="${state.filters.cotacaoSearch}" />
        <div></div>
      </div>
      <div class="section">
        <table class="table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Oportunidade</th>
              <th>Modalidade</th>
              <th>Status</th>
              <th>Valor Estimado</th>
              <th>Atualizado em</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map((q) => {
              const opp = getOpportunity(q.oportunidadeId);
              const client = getClient(opp.clienteId);
              return `
                <tr data-quote-id="${q.id}">
                  <td>${getClientName(client)}</td>
                  <td>${opp.nome}</td>
                  <td>${modalityBadge(q.modalidade)}</td>
                  <td>${badge(q.status)}</td>
                  <td>R$ ${q.valorEstimado.toLocaleString("pt-BR")}</td>
                  <td>${formatDate(q.atualizadoEm)}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("cotacaoModalidade").onchange = (e) => {
      state.filters.cotacaoModalidade = e.target.value;
      renderCotacoes();
    };
    document.getElementById("cotacaoStatus").onchange = (e) => {
      state.filters.cotacaoStatus = e.target.value;
      renderCotacoes();
    };
    document.getElementById("cotacaoSearch").oninput = (e) => {
      state.filters.cotacaoSearch = e.target.value;
      renderCotacoes();
    };

    document.querySelectorAll("[data-quote-id]").forEach((row) => {
      row.addEventListener("click", () => openQuoteWorkspace(Number(row.dataset.quoteId)));
    });

    document.getElementById("btnAbrirWorkspace").onclick = () => {
      const last = [...data.quotes].sort((a, b) => new Date(b.atualizadoEm) - new Date(a.atualizadoEm))[0];
      if (!last) {
        showToast("Sem cotações para abrir.");
        return;
      }
      openQuoteWorkspace(last.id);
    };

    document.getElementById("btnNovaCotacao").onclick = () => openNewQuoteModal();
  };

  const renderWorkspace = () => {
    setBreadcrumb("Workspace de Cotação");
    contentActions.innerHTML = `
      <button class="btn secondary" id="btnVoltarCotacoes">Voltar para Cotações</button>
    `;

    const quoteId = state.selectedQuoteId;
    const quote = quoteId ? getQuote(quoteId) : null;

    if (!quote) {
      const recent = [...data.quotes].sort((a, b) => new Date(b.atualizadoEm) - new Date(a.atualizadoEm)).slice(0, 10);
      viewRoot.className = "workspace-view";
      viewRoot.innerHTML = `
        <div class="section">
          <h3>Selecione uma cotação para abrir o workspace em tela cheia</h3>
          <table class="table" style="margin-top: 12px;">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Oportunidade</th>
                <th>Modalidade</th>
                <th>Status</th>
                <th>Valor Estimado</th>
                <th>Atualizado em</th>
              </tr>
            </thead>
            <tbody>
              ${recent.map((q) => {
                const opp = getOpportunity(q.oportunidadeId);
                const client = getClient(opp.clienteId);
                return `
                  <tr data-open-workspace="${q.id}">
                    <td>${getClientName(client)}</td>
                    <td>${opp.nome}</td>
                    <td>${modalityBadge(q.modalidade)}</td>
                    <td>${badge(q.status)}</td>
                    <td>R$ ${q.valorEstimado.toLocaleString("pt-BR")}</td>
                    <td>${formatDate(q.atualizadoEm)}</td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `;

      viewRoot.querySelectorAll("[data-open-workspace]").forEach((row) => {
        row.addEventListener("click", () => openQuoteWorkspace(Number(row.dataset.openWorkspace)));
      });
      document.getElementById("btnVoltarCotacoes").onclick = () => {
        state.view = "cotacoes";
        setActiveMenu("cotacoes");
        renderView();
      };
      return;
    }

    const opp = getOpportunity(quote.oportunidadeId);
    const client = getClient(opp.clienteId);
    const versions = data.versions.filter((v) => v.cotacaoId === quote.id).sort((a, b) => a.numero - b.numero);
    const versionVigente = versions.find((v) => v.id === quote.versaoVigenteId) || versions[versions.length - 1];

    viewRoot.className = "workspace-view workspace-quote-page";
    viewRoot.innerHTML = `
      <div class="workspace-header">
        <div>
          <h2 style="margin: 0 0 6px 0;">${getClientName(client)} • ${opp.nome}</h2>
          <div class="muted">Cotação ${quote.id} • Status ${quote.status} • Versão vigente V${versionVigente?.numero || 1}</div>
        </div>
        <div class="actions-row">
          <label class="workspace-mode-field">
            <span>Tipo de cotação</span>
            <select id="workspaceModalidadeSelect" class="editable-field">
              ${modalitySelectOptions(quote.modalidade)}
            </select>
          </label>
          <button class="btn secondary" data-workspace-action="pdf">Gerar PDF</button>
          <button class="btn" data-workspace-action="nova-versao">Nova Versão</button>
        </div>
      </div>

      ${renderWorkspaceByModality({ quote, opp, client, versionVigente })}

      <div class="section" style="margin-top: 16px;">
        <h3>Versões da Cotação</h3>
        <table class="table quote-table">
          <thead>
            <tr>
              <th>Versão</th>
              <th>Criada por</th>
              <th>Data</th>
              <th>Observação</th>
              <th>Vigente</th>
            </tr>
          </thead>
          <tbody>
            ${versions.map((v) => `
              <tr>
                <td>V${v.numero}</td>
                <td>${v.criadoPor}</td>
                <td>${formatDate(v.criadoEm)}</td>
                <td>${v.observacao}</td>
                <td>
                  ${v.id === quote.versaoVigenteId
                    ? "<span class=\"badge success\">Vigente</span>"
                    : `<button class=\"btn secondary\" data-workspace-action=\"set-vigente\" data-version-id=\"${v.id}\">Marcar</button>`
                  }
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("btnVoltarCotacoes").onclick = () => {
      state.view = "cotacoes";
      setActiveMenu("cotacoes");
      renderView();
    };

    const modeSelect = document.getElementById("workspaceModalidadeSelect");
    if (modeSelect) {
      modeSelect.addEventListener("change", (event) => {
        quote.modalidade = event.target.value;
        quote.atualizadoEm = new Date().toISOString();
        renderWorkspace();
      });
    }

    viewRoot.querySelectorAll("[data-workspace-action]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        const action = event.currentTarget.dataset.workspaceAction;
        if (action === "pdf") {
          showToast("PDF gerado (simulação)");
          return;
        }
        if (action === "nova-versao") {
          createNewVersion(quote.id);
          return;
        }
        if (action === "set-vigente") {
          const versionId = Number(event.currentTarget.dataset.versionId);
          quote.versaoVigenteId = versionId;
          quote.atualizadoEm = new Date().toISOString();
          renderWorkspace();
        }
      });
    });

    initializeWorkspaceForm(quote);
  };

  const renderCadastros = () => {
    const currentTab = ["impostos", "produtos", "alternativos"].includes(state.cadastrosTab) ? state.cadastrosTab : "impostos";
    const currentTaxCadastroTab = ["ncm", "impostos", "regras"].includes(state.taxCadastroTab) ? state.taxCadastroTab : "ncm";
    const currentProdutoCadastroTab = ["produtos", "estruturas"].includes(state.produtoCadastroTab) ? state.produtoCadastroTab : "produtos";
    state.cadastrosTab = currentTab;
    state.taxCadastroTab = currentTaxCadastroTab;
    state.produtoCadastroTab = currentProdutoCadastroTab;

    const labels = {
      impostos: "Cadastro Fiscal (NCM/TIPI e Impostos)",
      produtos: "Cadastro de Produtos e Estruturas",
      alternativos: "Cadastro de Itens Alternativos"
    };

    setBreadcrumb(labels[currentTab]);
    contentActions.innerHTML = "";
    if (currentTab === "impostos") {
      if (currentTaxCadastroTab === "ncm") {
        contentActions.innerHTML = `<button class="btn" id="btnNovoNcmTipi">Novo NCM/TIPI</button>`;
      }
      if (currentTaxCadastroTab === "impostos") {
        contentActions.innerHTML = `<button class="btn" id="btnNovoImposto">Novo Imposto</button>`;
      }
      if (currentTaxCadastroTab === "regras") {
        contentActions.innerHTML = `<button class="btn" id="btnNovaRegraImposto">Nova Regra de Imposto</button>`;
      }
    }
    if (currentTab === "produtos") {
      if (currentProdutoCadastroTab === "produtos") {
        contentActions.innerHTML = `<button class="btn" id="btnNovoProduto">Novo Produto</button>`;
      }
      if (currentProdutoCadastroTab === "estruturas") {
        contentActions.innerHTML = `
          <button class="btn secondary" id="btnNovaEstrutura">Nova Estrutura</button>
          <button class="btn" id="btnNovoItemEstrutura">Novo Item da Estrutura</button>
        `;
      }
    }
    if (currentTab === "alternativos") {
      contentActions.innerHTML = `
        <button class="btn" id="btnNovoItemAlternativo">Novo Item Alternativo</button>
      `;
    }

    const tabButtons = `
      <div class="view-switch">
        <button class="${currentTab === "impostos" ? "active" : ""}" data-cadastro-tab="impostos">Fiscal (NCM/TIPI + ICMS/DIFAL)</button>
        <button class="${currentTab === "produtos" ? "active" : ""}" data-cadastro-tab="produtos">Produtos e Estruturas</button>
        <button class="${currentTab === "alternativos" ? "active" : ""}" data-cadastro-tab="alternativos">Itens Alternativos</button>
      </div>
    `;

    let content = "";
    if (currentTab === "impostos") {
      const taxSearch = state.filters.taxSearch.toLowerCase().trim();
      const taxType = state.filters.taxType;
      const ncmTipiSearch = state.filters.ncmTipiSearch.toLowerCase().trim();
      const taxRuleSearch = state.filters.taxRuleSearch.toLowerCase().trim();
      const global = state.globalSearch.toLowerCase().trim();

      const filteredNcmTipi = data.ncmTipiCatalog.filter((item) => {
        const text = `${item.codigoNcm} ${item.codigoTipi || ""} ${item.descricao || ""}`.toLowerCase();
        return (!ncmTipiSearch || text.includes(ncmTipiSearch)) && (!global || text.includes(global));
      });

      const filteredTaxes = data.taxCatalog.filter((tax) => {
        const byType = taxType === "all" || tax.tipoTabelaFiscal === taxType;
        const text = `${tax.codigoImposto} ${tax.nomeImposto} ${tax.tipoTabelaFiscal} ${tax.esfera}`.toLowerCase();
        return byType && (!taxSearch || text.includes(taxSearch)) && (!global || text.includes(global));
      });

      const filteredTaxRules = data.taxRules.filter((rule) => {
        const tax = getTax(rule.impostoId);
        const ncm = getNcmTipiByCode(rule.ncmTipiCodigo);
        const client = rule.clienteId ? getClient(rule.clienteId) : null;
        const text = `${tax?.codigoImposto || ""} ${tax?.nomeImposto || ""} ${rule.ufOrigem || ""} ${rule.ufDestino || ""} ${ncm?.codigoNcm || ""} ${ncm?.codigoTipi || ""} ${client ? getClientName(client) : "geral"} ${rule.vigenciaInicio || ""} ${rule.vigenciaFim || ""}`.toLowerCase();
        return (!taxRuleSearch || text.includes(taxRuleSearch)) && (!global || text.includes(global));
      });

      const taxTabButtons = `
        <div class="view-switch">
          <button class="${currentTaxCadastroTab === "ncm" ? "active" : ""}" data-tax-cadastro-tab="ncm">NCM/TIPI</button>
          <button class="${currentTaxCadastroTab === "impostos" ? "active" : ""}" data-tax-cadastro-tab="impostos">Catálogo de Impostos</button>
          <button class="${currentTaxCadastroTab === "regras" ? "active" : ""}" data-tax-cadastro-tab="regras">Regras de Imposto</button>
        </div>
      `;

      let taxTabContent = "";
      if (currentTaxCadastroTab === "ncm") {
        taxTabContent = `
          <div class="filters" style="grid-template-columns: 1fr 1fr 1fr 1fr;">
            <input id="ncmTipiSearch" placeholder="Buscar NCM/TIPI..." value="${state.filters.ncmTipiSearch}" />
            <div></div>
            <div></div>
            <div></div>
          </div>
          <div class="section">
            <h3>Cadastro NCM/TIPI (TIPI = NCM + alíquota IPI)</h3>
            <table class="table">
              <thead>
                <tr>
                  <th>Código NCM</th>
                  <th>Código TIPI</th>
                  <th>Descrição</th>
                  <th>Alíquota IPI</th>
                  <th>Atualizado em</th>
                </tr>
              </thead>
              <tbody>
                ${filteredNcmTipi.map((item) => `
                  <tr data-ncmtipi-id="${item.id}">
                    <td>${item.codigoNcm}</td>
                    <td>${item.codigoTipi || "-"}</td>
                    <td>${item.descricao || "-"}</td>
                    <td>${formatPercent(item.aliquotaIpiPadrao)}</td>
                    <td>${formatDate(item.atualizadoEm)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `;
      }

      if (currentTaxCadastroTab === "impostos") {
        taxTabContent = `
          <div class="filters">
            <input id="taxSearch" placeholder="Buscar imposto..." value="${state.filters.taxSearch}" />
            <select id="taxType">
              <option value="all">Tipo de tabela (todas)</option>
              <option value="TABELA_ICMS" ${state.filters.taxType === "TABELA_ICMS" ? "selected" : ""}>Tabela ICMS</option>
              <option value="DIFAL" ${state.filters.taxType === "DIFAL" ? "selected" : ""}>DIFAL</option>
              <option value="OUTROS" ${state.filters.taxType === "OUTROS" ? "selected" : ""}>Outros</option>
            </select>
            <div></div>
            <div></div>
          </div>
          <div class="section">
            <h3>Catálogo de Impostos (ICMS, DIFAL e outros)</h3>
            <table class="table">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Nome</th>
                  <th>Tipo Tabela</th>
                  <th>Esfera</th>
                  <th>Alíquota Padrão</th>
                  <th>Ativo</th>
                </tr>
              </thead>
              <tbody>
                ${filteredTaxes.map((tax) => `
                  <tr data-tax-id="${tax.id}">
                    <td>${tax.codigoImposto}</td>
                    <td>${tax.nomeImposto}</td>
                    <td>${tax.tipoTabelaFiscal}</td>
                    <td>${tax.esfera}</td>
                    <td>${formatPercent(tax.aliquotaPadrao)}</td>
                    <td>${boolText(tax.ativo)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `;
      }

      if (currentTaxCadastroTab === "regras") {
        taxTabContent = `
          <div class="filters" style="grid-template-columns: 1fr 1fr 1fr 1fr;">
            <input id="taxRuleSearch" placeholder="Buscar regra por imposto, UF, cliente..." value="${state.filters.taxRuleSearch}" />
            <div></div>
            <div></div>
            <div></div>
          </div>
          <div class="section">
            <h3>Regras de Imposto</h3>
            <table class="table">
              <thead>
                <tr>
                  <th>Imposto</th>
                  <th>UF Origem</th>
                  <th>UF Destino</th>
                  <th>NCM/TIPI</th>
                  <th>Cliente</th>
                  <th>Alíquota Aplicada</th>
                  <th>Vigência</th>
                </tr>
              </thead>
              <tbody>
                ${filteredTaxRules.map((rule) => {
                  const tax = getTax(rule.impostoId);
                  const ncm = getNcmTipiByCode(rule.ncmTipiCodigo);
                  const client = rule.clienteId ? getClient(rule.clienteId) : null;
                  return `
                    <tr data-tax-rule-id="${rule.id}">
                      <td>${tax?.nomeImposto || "-"}</td>
                      <td>${rule.ufOrigem || "-"}</td>
                      <td>${rule.ufDestino || "-"}</td>
                      <td>${ncm ? `${ncm.codigoNcm} (${formatPercent(ncm.aliquotaIpiPadrao)} IPI)` : (rule.ncmTipiCodigo || "-")}</td>
                      <td>${client ? getClientName(client) : "Geral"}</td>
                      <td>${formatPercent(rule.aliquotaAplicada)}</td>
                      <td>${rule.vigenciaInicio || "-"} ${rule.vigenciaFim ? `até ${rule.vigenciaFim}` : "(sem fim)"}</td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `;
      }

      content = `
        ${taxTabButtons}
        ${taxTabContent}
      `;
    }

    if (currentTab === "produtos") {
      const search = state.filters.productSearch.toLowerCase().trim();
      const type = state.filters.productType;
      const structureSearch = state.filters.structureSearch.toLowerCase().trim();
      const global = state.globalSearch.toLowerCase().trim();

      const filteredProducts = data.products.filter((product) => {
        const byType = type === "all" || product.tipoProduto === type;
        const text = `${product.codigoProduto} ${product.descricao} ${product.tipoProduto} ${product.pn || ""}`.toLowerCase();
        return byType && (!search || text.includes(search)) && (!global || text.includes(global));
      });

      const structureProducts = data.products.filter((product) => product.tipoProduto === "produto_acabado" || product.permiteEstrutura);

      if (currentProdutoCadastroTab === "produtos" && !filteredProducts.find((p) => p.id === state.selectedProductId)) {
        state.selectedProductId = filteredProducts[0]?.id || state.selectedProductId;
      }

      if (currentProdutoCadastroTab === "estruturas" && !structureProducts.find((p) => p.id === state.selectedProductId)) {
        state.selectedProductId = structureProducts[0]?.id || null;
      }

      const selectedProduct = state.selectedProductId ? getProduct(state.selectedProductId) : null;
      const structures = selectedProduct
        ? data.structures.filter((s) => {
          const text = `${s.codigoEstrutura} ${s.nomeEstrutura} ${s.revisaoEstrutura} ${s.origemEstrutura}`.toLowerCase();
          return (!structureSearch || text.includes(structureSearch)) && (!global || text.includes(global));
        }).filter((s) => s.produtoId === selectedProduct.id)
        : [];

      if (!structures.find((s) => s.id === state.selectedStructureId)) {
        state.selectedStructureId = structures[0]?.id || null;
      }
      const structureItems = state.selectedStructureId ? data.structureItems.filter((i) => i.estruturaId === state.selectedStructureId) : [];

      const produtoTabButtons = `
        <div class="view-switch">
          <button class="${currentProdutoCadastroTab === "produtos" ? "active" : ""}" data-produto-cadastro-tab="produtos">Produtos</button>
          <button class="${currentProdutoCadastroTab === "estruturas" ? "active" : ""}" data-produto-cadastro-tab="estruturas">Estruturas</button>
        </div>
      `;

      if (currentProdutoCadastroTab === "produtos") {
        content = `
          ${produtoTabButtons}
          <div class="filters">
            <input id="productSearch" placeholder="Buscar produto..." value="${state.filters.productSearch}" />
            <select id="productType">
              <option value="all">Tipo (todos)</option>
              <option value="insumo" ${state.filters.productType === "insumo" ? "selected" : ""}>Insumo</option>
              <option value="servico" ${state.filters.productType === "servico" ? "selected" : ""}>Serviço</option>
              <option value="produto_acabado" ${state.filters.productType === "produto_acabado" ? "selected" : ""}>Produto acabado</option>
            </select>
            <div></div>
            <div></div>
          </div>
          <div class="section">
            <h3>Produtos</h3>
            <table class="table">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Descrição</th>
                  <th>Tipo</th>
                  <th>NCM/TIPI</th>
                  <th>Unidade</th>
                  <th>Estrutura</th>
                </tr>
              </thead>
              <tbody>
                ${filteredProducts.map((product) => `
                  <tr data-product-id="${product.id}" class="${product.id === state.selectedProductId ? "selected-row" : ""}">
                    <td>${product.codigoProduto}</td>
                    <td>${product.descricao}</td>
                    <td>${productTypeLabel(product.tipoProduto)}</td>
                    <td>${product.ncmTipiCodigo || "-"}</td>
                    <td>${product.unidadeMedida}</td>
                    <td>${boolText(product.permiteEstrutura)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `;
      }

      if (currentProdutoCadastroTab === "estruturas") {
        content = `
          ${produtoTabButtons}
          <div class="filters">
            <select id="structureProductFilter">
              ${structureProducts.map((product) => `
                <option value="${product.id}" ${String(product.id) === String(state.selectedProductId) ? "selected" : ""}>${product.codigoProduto} • ${product.descricao}</option>
              `).join("")}
            </select>
            <input id="structureSearch" placeholder="Buscar estrutura..." value="${state.filters.structureSearch}" />
            <div></div>
            <div></div>
          </div>
          <div class="split">
            <div class="section">
              <h3>Estruturas ${selectedProduct ? `• ${selectedProduct.codigoProduto}` : ""}</h3>
              ${selectedProduct ? `
                <table class="table">
                  <thead>
                    <tr>
                      <th>Código Estrutura</th>
                      <th>Nome</th>
                      <th>Revisão</th>
                      <th>Origem</th>
                      <th>Publicada</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${structures.map((structure) => `
                      <tr data-structure-id="${structure.id}" class="${structure.id === state.selectedStructureId ? "selected-row" : ""}">
                        <td>${structure.codigoEstrutura}</td>
                        <td>${structure.nomeEstrutura}</td>
                        <td>${structure.revisaoEstrutura}</td>
                        <td>${structure.origemEstrutura}</td>
                        <td>${boolText(structure.publicada)}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              ` : `<div class="muted">Selecione um produto para visualizar estruturas.</div>`}
            </div>
            <div class="section">
              <h3>Itens de Estrutura ${state.selectedStructureId ? `• ${getStructure(state.selectedStructureId)?.codigoEstrutura}` : ""}</h3>
              ${state.selectedStructureId ? `
                <table class="table">
                  <thead>
                    <tr>
                      <th>Seq.</th>
                      <th>Componente</th>
                      <th>Qtd.</th>
                      <th>Un.</th>
                      <th>Perda %</th>
                      <th>Alternativos</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${structureItems.map((item) => {
                      const component = getProduct(item.produtoComponenteId);
                      const alternatives = data.alternativeItems.filter((alt) => alt.itemEstruturaId === item.id && alt.ativo).length;
                      return `
                        <tr data-structure-item-id="${item.id}">
                          <td>${item.sequencia}</td>
                          <td>${component ? `${component.codigoProduto} • ${component.descricao}` : "-"}</td>
                          <td>${Number(item.quantidade).toLocaleString("pt-BR", { maximumFractionDigits: 4 })}</td>
                          <td>${item.unidadeMedida}</td>
                          <td>${Number(item.perdaPercentual || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                          <td>${alternatives}</td>
                        </tr>
                      `;
                    }).join("")}
                  </tbody>
                </table>
              ` : `<div class="muted">Selecione uma estrutura para visualizar itens.</div>`}
            </div>
          </div>
        `;
      }
    }

    if (currentTab === "alternativos") {
      const search = state.filters.alternativeSearch.toLowerCase().trim();
      const global = state.globalSearch.toLowerCase().trim();
      const alternatives = data.alternativeItems.filter((item) => {
        const structureItem = getStructureItem(item.itemEstruturaId);
        const originalProduct = structureItem ? getProduct(structureItem.produtoComponenteId) : null;
        const altProduct = getProduct(item.produtoAlternativoId);
        const text = `${originalProduct?.descricao || ""} ${altProduct?.descricao || ""} ${item.observacao || ""}`.toLowerCase();
        return (!search || text.includes(search)) && (!global || text.includes(global));
      });

      content = `
        <div class="filters" style="grid-template-columns: 1fr 1fr 1fr 1fr;">
          <input id="alternativeSearch" placeholder="Buscar item alternativo..." value="${state.filters.alternativeSearch}" />
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div class="section">
          <h3>Tabela de Itens Alternativos</h3>
          <table class="table">
            <thead>
              <tr>
                <th>Item Original</th>
                <th>Produto Alternativo</th>
                <th>Prioridade</th>
                <th>Fator Conversão</th>
                <th>Status</th>
                <th>Observação</th>
              </tr>
            </thead>
            <tbody>
              ${alternatives.map((item) => {
                const structureItem = getStructureItem(item.itemEstruturaId);
                const originalProduct = structureItem ? getProduct(structureItem.produtoComponenteId) : null;
                const altProduct = getProduct(item.produtoAlternativoId);
                return `
                  <tr data-alternative-id="${item.id}">
                    <td>${originalProduct ? `${originalProduct.codigoProduto} • ${originalProduct.descricao}` : "-"}</td>
                    <td>${altProduct ? `${altProduct.codigoProduto} • ${altProduct.descricao}` : "-"}</td>
                    <td>${item.prioridade}</td>
                    <td>${Number(item.fatorConversao).toLocaleString("pt-BR", { minimumFractionDigits: 4, maximumFractionDigits: 4 })}</td>
                    <td>${boolText(item.ativo)}</td>
                    <td>${item.observacao || "-"}</td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    viewRoot.innerHTML = `${tabButtons}${content}`;

    viewRoot.querySelectorAll("[data-cadastro-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cadastrosTab = btn.dataset.cadastroTab;
        renderCadastros();
      });
    });

    if (currentTab === "impostos") {
      viewRoot.querySelectorAll("[data-tax-cadastro-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.taxCadastroTab = btn.dataset.taxCadastroTab;
          renderCadastros();
        });
      });

      if (currentTaxCadastroTab === "ncm") {
        document.getElementById("ncmTipiSearch").oninput = (e) => {
          state.filters.ncmTipiSearch = e.target.value;
          renderCadastros();
        };

        viewRoot.querySelectorAll("[data-ncmtipi-id]").forEach((row) => {
          row.addEventListener("click", () => openNcmTipiModal(Number(row.dataset.ncmtipiId)));
        });

        const btnNovoNcmTipi = document.getElementById("btnNovoNcmTipi");
        if (btnNovoNcmTipi) {
          btnNovoNcmTipi.onclick = () => openNcmTipiModal();
        }
      }

      if (currentTaxCadastroTab === "impostos") {
        document.getElementById("taxSearch").oninput = (e) => {
          state.filters.taxSearch = e.target.value;
          renderCadastros();
        };
        document.getElementById("taxType").onchange = (e) => {
          state.filters.taxType = e.target.value;
          renderCadastros();
        };

        viewRoot.querySelectorAll("[data-tax-id]").forEach((row) => {
          row.addEventListener("click", () => openTaxModal(Number(row.dataset.taxId)));
        });

        const btnNovoImposto = document.getElementById("btnNovoImposto");
        if (btnNovoImposto) {
          btnNovoImposto.onclick = () => openTaxModal();
        }
      }

      if (currentTaxCadastroTab === "regras") {
        document.getElementById("taxRuleSearch").oninput = (e) => {
          state.filters.taxRuleSearch = e.target.value;
          renderCadastros();
        };

        viewRoot.querySelectorAll("[data-tax-rule-id]").forEach((row) => {
          row.addEventListener("click", () => openTaxRuleModal(Number(row.dataset.taxRuleId)));
        });

        const btnNovaRegraImposto = document.getElementById("btnNovaRegraImposto");
        if (btnNovaRegraImposto) {
          btnNovaRegraImposto.onclick = () => openTaxRuleModal();
        }
      }
    }

    if (currentTab === "produtos") {
      viewRoot.querySelectorAll("[data-produto-cadastro-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.produtoCadastroTab = btn.dataset.produtoCadastroTab;
          renderCadastros();
        });
      });

      if (currentProdutoCadastroTab === "produtos") {
        document.getElementById("productSearch").oninput = (e) => {
          state.filters.productSearch = e.target.value;
          renderCadastros();
        };
        document.getElementById("productType").onchange = (e) => {
          state.filters.productType = e.target.value;
          renderCadastros();
        };

        viewRoot.querySelectorAll("[data-product-id]").forEach((row) => {
          row.addEventListener("click", () => {
            state.selectedProductId = Number(row.dataset.productId);
            state.selectedStructureId = null;
            renderCadastros();
          });
          row.addEventListener("dblclick", () => openProductModal(Number(row.dataset.productId)));
        });

        const btnNovoProduto = document.getElementById("btnNovoProduto");
        if (btnNovoProduto) {
          btnNovoProduto.onclick = () => openProductModal();
        }
      }

      if (currentProdutoCadastroTab === "estruturas") {
        const structureProductFilter = document.getElementById("structureProductFilter");
        if (structureProductFilter) {
          structureProductFilter.onchange = (e) => {
            state.selectedProductId = Number(e.target.value);
            state.selectedStructureId = null;
            renderCadastros();
          };
        }

        document.getElementById("structureSearch").oninput = (e) => {
          state.filters.structureSearch = e.target.value;
          renderCadastros();
        };

        viewRoot.querySelectorAll("[data-structure-id]").forEach((row) => {
          row.addEventListener("click", () => {
            state.selectedStructureId = Number(row.dataset.structureId);
            renderCadastros();
          });
          row.addEventListener("dblclick", () => openStructureModal(Number(row.dataset.structureId)));
        });

        viewRoot.querySelectorAll("[data-structure-item-id]").forEach((row) => {
          row.addEventListener("click", () => openStructureItemModal(Number(row.dataset.structureItemId)));
        });

        const btnNovaEstrutura = document.getElementById("btnNovaEstrutura");
        if (btnNovaEstrutura) {
          btnNovaEstrutura.onclick = () => openStructureModal(null, state.selectedProductId);
        }

        const btnNovoItemEstrutura = document.getElementById("btnNovoItemEstrutura");
        if (btnNovoItemEstrutura) {
          btnNovoItemEstrutura.onclick = () => openStructureItemModal(null, state.selectedStructureId);
        }
      }
    }

    if (currentTab === "alternativos") {
      document.getElementById("alternativeSearch").oninput = (e) => {
        state.filters.alternativeSearch = e.target.value;
        renderCadastros();
      };

      viewRoot.querySelectorAll("[data-alternative-id]").forEach((row) => {
        row.addEventListener("click", () => openAlternativeItemModal(Number(row.dataset.alternativeId)));
      });

      document.getElementById("btnNovoItemAlternativo").onclick = () => openAlternativeItemModal();
    }
  };

  const renderAdmin = () => {
    setBreadcrumb("Administração");
    contentActions.innerHTML = "";
    const activeUser = getUser(state.currentUserId) || data.users[0];

    const modules = [
      { key: "dashboard", label: "Dashboard" },
      { key: "clientes", label: "Clientes" },
      { key: "oportunidades", label: "Oportunidades" },
      { key: "kanban", label: "Kanban" },
      { key: "cotacoes", label: "Cotações" },
      { key: "workspace", label: "Workspace" },
      { key: "cadastros", label: "Cadastros" },
      { key: "admin", label: "Administração" }
    ];

    const tabs = [
      { key: "usuarios", label: "Usuários" },
      { key: "visibilidade", label: "Visibilidade por Perfil" },
      { key: "auditoria", label: "Auditoria" }
    ];

    const currentTab = tabs.some((tab) => tab.key === state.adminTab) ? state.adminTab : tabs[0].key;
    state.adminTab = currentTab;

    const profileCount = Object.keys(state.profileVisibility).length;
    const enabledPermissions = Object.values(state.profileVisibility).reduce((total, profileModules) => (
      total + Object.values(profileModules).filter(Boolean).length
    ), 0);

    const panels = {
      usuarios: `
        <div class="section">
          <h3>Usuários</h3>
          <table class="table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Perfil</th>
                <th>E-mail</th>
              </tr>
            </thead>
            <tbody>
              ${data.users.map((u) => `
                <tr>
                  <td>${u.nome}</td>
                  <td>${badge(u.perfil)}</td>
                  <td>${u.email}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `,
      visibilidade: `
        <div class="section">
          <h3>Visibilidade por Perfil</h3>
          <div class="muted" style="margin-bottom: 10px;">Perfil ativo: <strong>${activeUser.perfil}</strong></div>
          <table class="table">
            <thead>
              <tr>
                <th>Perfil</th>
                ${modules.map((m) => `<th>${m.label}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${Object.keys(state.profileVisibility).map((perfil) => `
                <tr>
                  <td>${perfil}</td>
                  ${modules.map((m) => `
                    <td>
                      <input type="checkbox" data-profile="${perfil}" data-module="${m.key}" ${state.profileVisibility[perfil][m.key] ? "checked" : ""} />
                    </td>
                  `).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `,
      auditoria: `
        <div class="section">
          <h3>Auditoria</h3>
          <table class="table">
            <thead>
              <tr>
                <th>Entidade</th>
                <th>Ação</th>
                <th>Usuário</th>
                <th>Data/Hora</th>
                <th>Detalhe</th>
              </tr>
            </thead>
            <tbody>
              ${data.auditLogs.map((log) => `
                <tr>
                  <td>${log.entidade}</td>
                  <td>${badge(log.acao)}</td>
                  <td>${log.usuario}</td>
                  <td>${formatDateTime(log.dataHora)}</td>
                  <td>${log.detalhe}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `
    };

    viewRoot.innerHTML = `
      <div class="cards admin-cards">
        <div class="card"><div class="card-title">Usuários</div><div class="card-value">${data.users.length}</div></div>
        <div class="card"><div class="card-title">Perfis</div><div class="card-value">${profileCount}</div></div>
        <div class="card"><div class="card-title">Permissões Ativas</div><div class="card-value">${enabledPermissions}</div></div>
        <div class="card"><div class="card-title">Eventos de Auditoria</div><div class="card-value">${data.auditLogs.length}</div></div>
      </div>
      <div class="view-switch">
        ${tabs.map((tab) => `
          <button class="${tab.key === currentTab ? "active" : ""}" data-admin-tab="${tab.key}">${tab.label}</button>
        `).join("")}
      </div>
      ${panels[currentTab]}
    `;

    viewRoot.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.adminTab = btn.dataset.adminTab;
        renderAdmin();
      });
    });

    if (currentTab === "visibilidade") {
      viewRoot.querySelectorAll("input[type=checkbox][data-profile]").forEach((box) => {
        box.addEventListener("change", (e) => {
          const perfil = e.target.dataset.profile;
          const module = e.target.dataset.module;
          state.profileVisibility[perfil][module] = e.target.checked;
          applyMenuVisibility();
        });
      });
    }
  };

  const renderView = () => {
    if (!state.isAuthenticated) return;
    viewRoot.className = "";
    switch (state.view) {
      case "clientes":
        renderClientes();
        break;
      case "oportunidades":
        renderOportunidades();
        break;
      case "kanban":
        renderKanban();
        break;
      case "cotacoes":
        renderCotacoes();
        break;
      case "workspace":
        renderWorkspace();
        break;
      case "cadastros":
        renderCadastros();
        break;
      case "admin":
        renderAdmin();
        break;
      default:
        renderDashboard();
        break;
    }
  };

  const openClientDrawer = (clientId) => {
    const client = getClient(clientId);
    if (!client) return;
    state.selectedClientId = clientId;
    setBreadcrumb(`Clientes / ${getClientName(client)}`);

    const opps = data.opportunities.filter((o) => o.clienteId === clientId);
    const group = getGroupClient(client.grupoClienteId);

    const body = `
      <div class="detail-block">
        <div class="kv">
          <div><strong>Razão social</strong><br/>${client.razaoSocial || "-"}</div>
          <div><strong>Nome fantasia</strong><br/>${client.nomeFantasia || "-"}</div>
          <div><strong>Código cliente</strong><br/>${client.codigoCliente || "-"}</div>
          <div><strong>CNPJ</strong><br/>${client.cnpj}</div>
          <div><strong>Grupo de clientes</strong><br/>${group?.nomeGrupo || "Sem grupo"}</div>
          <div><strong>Inscrição estadual</strong><br/>${client.inscricaoEstadual || "-"}</div>
          <div><strong>Regime tributário</strong><br/>${client.regimeTributario || "-"}</div>
          <div><strong>REIDI</strong><br/>${boolText(client.possuiReidi)}</div>
          <div><strong>SUFRAMA</strong><br/>${client.possuiSuframa ? (client.codigoSuframa || "Sim") : "Não"}</div>
          <div><strong>Endereço</strong><br/>${client.logradouro || "-"}, ${client.numeroEndereco || "-"} ${client.complemento ? `• ${client.complemento}` : ""}<br/>${client.bairro || "-"} • ${client.cidade || "-"} / ${client.uf || "-"} • CEP ${client.cep || "-"}</div>
          <div><strong>Atualizado</strong><br/>${formatDate(client.atualizadoEm)}</div>
        </div>
      </div>
      <div class="detail-block actions-row">
        <button class="btn" data-action="editar-cliente-cadastro" data-client-id="${client.id}">Editar cadastro</button>
      </div>
      <div class="detail-block">
        <h3>Oportunidades</h3>
        <table class="table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Status</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            ${opps.map((o) => `
              <tr data-opp-id="${o.id}">
                <td>${o.nome}</td>
                <td>${badge(o.status)}</td>
                <td>${o.owner}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    openDrawer("Cliente", body, { wide: true });

    drawerBody.querySelector("[data-action='editar-cliente-cadastro']")?.addEventListener("click", () => {
      openClientModal(client.id);
    });

    drawerBody.querySelectorAll("[data-opp-id]").forEach((row) => {
      row.addEventListener("click", () => {
        closeDrawer();
        state.view = "oportunidades";
        state.selectedOpportunityId = Number(row.dataset.oppId);
        setActiveMenu("oportunidades");
        renderView();
      });
    });
  };

  const openGroupClientDrawer = (groupClientId) => {
    const group = getGroupClient(groupClientId);
    if (!group) return;
    const clients = data.clients.filter((client) => client.grupoClienteId === groupClientId);

    const body = `
      <div class="detail-block">
        <div class="kv">
          <div><strong>Código do grupo</strong><br/>${group.codigoGrupo}</div>
          <div><strong>Nome do grupo</strong><br/>${group.nomeGrupo}</div>
          <div><strong>Segmento</strong><br/>${group.segmento || "-"}</div>
          <div><strong>CNPJ raiz</strong><br/>${group.cnpjRaiz || "-"}</div>
          <div><strong>REIDI corporativo</strong><br/>${boolText(group.reidiCorporativo)}</div>
          <div><strong>SUFRAMA corporativo</strong><br/>${boolText(group.suframaCorporativo)}</div>
          <div><strong>Observações</strong><br/>${group.observacoes || "-"}</div>
          <div><strong>Atualizado em</strong><br/>${formatDate(group.atualizadoEm)}</div>
        </div>
      </div>
      <div class="detail-block actions-row">
        <button class="btn" data-group-action="editar" data-group-id="${group.id}">Editar grupo</button>
      </div>
      <div class="detail-block">
        <h3>Clientes vinculados</h3>
        ${clients.length ? `
          <table class="table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Razão Social</th>
                <th>CNPJ</th>
                <th>Cidade/UF</th>
              </tr>
            </thead>
            <tbody>
              ${clients.map((client) => `
                <tr data-client-id="${client.id}">
                  <td>${client.codigoCliente || "-"}</td>
                  <td>${client.razaoSocial || "-"}</td>
                  <td>${client.cnpj || "-"}</td>
                  <td>${client.cidade || "-"} / ${client.uf || "-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        ` : `<div class="muted">Sem clientes vinculados a este grupo.</div>`}
      </div>
    `;

    openDrawer("Grupo de Clientes", body, { wide: true });

    drawerBody.querySelector("[data-group-action='editar']")?.addEventListener("click", () => {
      openGroupClientModal(group.id);
    });

    drawerBody.querySelectorAll("[data-client-id]").forEach((row) => {
      row.addEventListener("click", () => openClientDrawer(Number(row.dataset.clientId)));
    });
  };

  const openOpportunityDrawer = (oppId) => {
    const opp = getOpportunity(oppId);
    if (!opp) return;
    const client = getClient(opp.clienteId);
    const quotes = data.quotes.filter((q) => q.oportunidadeId === opp.id);

    const body = `
      <div class="detail-block">
        <div class="kv">
          <div><strong>Oportunidade</strong><br/>${opp.nome}</div>
          <div><strong>Cliente</strong><br/>${getClientName(client)}</div>
          <div><strong>Status</strong><br/>${badge(opp.status)}</div>
          <div><strong>Owner</strong><br/>${opp.owner}</div>
          <div><strong>Criada em</strong><br/>${formatDate(opp.criadoEm)}</div>
        </div>
      </div>
      <div class="detail-block">
        <h3>Cotações</h3>
        ${quotes.length ? `
          <table class="table">
            <thead>
              <tr>
                <th>Modalidade</th>
                <th>Status</th>
                <th>Valor Estimado</th>
                <th>Atualizado em</th>
              </tr>
            </thead>
            <tbody>
              ${quotes.map((q) => `
                <tr data-quote-id="${q.id}">
                  <td>${modalityBadge(q.modalidade)}</td>
                  <td>${badge(q.status)}</td>
                  <td>R$ ${q.valorEstimado.toLocaleString("pt-BR")}</td>
                  <td>${formatDate(q.atualizadoEm)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        ` : `<div class="muted">Sem cotações vinculadas.</div>`}
      </div>
    `;

    openDrawer("Oportunidade", body);

    drawerBody.querySelectorAll("[data-quote-id]").forEach((row) => {
      row.addEventListener("click", () => {
        closeDrawer();
        openQuoteWorkspace(Number(row.dataset.quoteId));
      });
    });
  };

  const openQuoteWorkspace = (quoteId) => {
    const quote = getQuote(quoteId);
    if (!quote) return;
    const perfil = getUser(state.currentUserId)?.perfil;
    if (perfil && !state.profileVisibility[perfil]?.workspace) {
      showToast("Seu perfil não possui acesso ao workspace.");
      return;
    }
    closeDrawer();
    state.selectedQuoteId = quoteId;
    state.view = "workspace";
    setActiveMenu("workspace");
    renderView();
  };

  const openQuoteDrawer = (quoteId) => {
    const quote = getQuote(quoteId);
    if (!quote) return;
    const opp = getOpportunity(quote.oportunidadeId);
    const client = getClient(opp.clienteId);
    const versions = data.versions.filter((v) => v.cotacaoId === quote.id).sort((a, b) => a.numero - b.numero);

    setBreadcrumb(`Cotações / ${getClientName(client)} / ${opp.nome}`);

    const body = `
      <div class="detail-block">
        <h3>Detalhe da Cotação</h3>
        <div class="kv">
          <div><strong>Cliente</strong><br/>${getClientName(client)}</div>
          <div><strong>Oportunidade</strong><br/>${opp.nome}</div>
          <div><strong>Modalidade</strong><br/>${quote.modalidade}</div>
          <div><strong>Status</strong><br/>${quote.status}</div>
        </div>
      </div>

      <div class="detail-block">
        <h3>Estrutura e Custos</h3>
        <div class="form-grid">
          <div>
            <label>Origem do custo</label>
            <input value="${quote.custoOrigem}" readonly />
          </div>
          <div>
            <label>Data do custo</label>
            <input value="${formatDate(quote.custoData)}" readonly />
          </div>
          <div>
            <label>Tipo de material</label>
            <input value="${quote.tipoMaterial}" readonly />
          </div>
          <div>
            <label>Valor estimado</label>
            <input value="R$ ${quote.valorEstimado.toLocaleString("pt-BR")}" readonly />
          </div>
        </div>
      </div>

      <div class="detail-block">
        <h3>Agregações</h3>
        <div class="form-grid">
          <div>
            <label>Pistas</label>
            <input value="${quote.pistas}" readonly />
          </div>
          <div>
            <label>Faixas</label>
            <input value="${quote.faixas}" readonly />
          </div>
          <div>
            <label>Trechos</label>
            <input value="${quote.trechos}" readonly />
          </div>
        </div>
      </div>

      <div class="detail-block actions-row">
        <button class="btn secondary" data-action="pdf">Gerar PDF</button>
        <button class="btn" data-action="nova-versao">Nova Versão</button>
        <button class="btn secondary" data-action="comparar">Comparar Versões</button>
      </div>

      <div class="detail-block">
        <h3>Versões</h3>
        <table class="table">
          <thead>
            <tr>
              <th>Versão</th>
              <th>Criada por</th>
              <th>Data</th>
              <th>Observação</th>
              <th>Vigente</th>
            </tr>
          </thead>
          <tbody>
            ${versions.map((v) => `
              <tr>
                <td>V${v.numero}</td>
                <td>${v.criadoPor}</td>
                <td>${formatDate(v.criadoEm)}</td>
                <td>${v.observacao}</td>
                <td>
                  ${v.id === quote.versaoVigenteId
                    ? "<span class=\"badge success\">Vigente</span>"
                    : `<button class=\"btn secondary\" data-action=\"set-vigente\" data-version-id=\"${v.id}\">Marcar</button>`
                  }
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    openDrawer("Cotação", body, { wide: true });

    drawerBody.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const action = e.currentTarget.dataset.action;
        if (action === "pdf") {
          showToast("PDF gerado (simulação)");
        }
        if (action === "nova-versao") {
          createNewVersion(quote.id);
        }
        if (action === "comparar") {
          showToast("Comparação preparada (simulação)");
        }
        if (action === "set-vigente") {
          const versionId = Number(e.currentTarget.dataset.versionId);
          quote.versaoVigenteId = versionId;
          quote.atualizadoEm = new Date().toISOString();
          openQuoteDrawer(quote.id);
        }
      });
    });
  };
  const openGroupClientModal = (groupClientId = null) => {
    const group = groupClientId ? getGroupClient(groupClientId) : null;
    const body = `
      <div class="form-grid">
        <div>
          <label>Código do grupo *</label>
          <input id="modalGroupCodigo" value="${group?.codigoGrupo || ""}" placeholder="Ex: GC-010" />
        </div>
        <div>
          <label>Nome do grupo *</label>
          <input id="modalGroupNome" value="${group?.nomeGrupo || ""}" placeholder="Ex: Grupo Rodovias Brasil" />
        </div>
        <div>
          <label>Segmento</label>
          <input id="modalGroupSegmento" value="${group?.segmento || ""}" placeholder="Ex: Concessionária" />
        </div>
        <div>
          <label>CNPJ raiz</label>
          <input id="modalGroupCnpjRaiz" value="${group?.cnpjRaiz || ""}" placeholder="Somente 8 dígitos" />
        </div>
        <div>
          <label>REIDI corporativo</label>
          <select id="modalGroupReidi">
            <option value="true" ${group?.reidiCorporativo ? "selected" : ""}>Sim</option>
            <option value="false" ${group && !group.reidiCorporativo ? "selected" : ""}>Não</option>
          </select>
        </div>
        <div>
          <label>SUFRAMA corporativo</label>
          <select id="modalGroupSuframa">
            <option value="true" ${group?.suframaCorporativo ? "selected" : ""}>Sim</option>
            <option value="false" ${group && !group.suframaCorporativo ? "selected" : ""}>Não</option>
          </select>
        </div>
        <div style="grid-column: 1 / -1;">
          <label>Observações</label>
          <textarea id="modalGroupObs" rows="3" placeholder="Observações operacionais">${group?.observacoes || ""}</textarea>
        </div>
      </div>
    `;

    openModal({
      title: group ? "Editar Grupo de Clientes" : "Novo Grupo de Clientes",
      body,
      onSave: () => {
        const codigoGrupo = document.getElementById("modalGroupCodigo").value.trim();
        const nomeGrupo = document.getElementById("modalGroupNome").value.trim();
        if (!codigoGrupo || !nomeGrupo) {
          showToast("Preencha código e nome do grupo.");
          return;
        }

        const payload = {
          codigoGrupo,
          nomeGrupo,
          segmento: document.getElementById("modalGroupSegmento").value.trim(),
          cnpjRaiz: document.getElementById("modalGroupCnpjRaiz").value.trim(),
          reidiCorporativo: document.getElementById("modalGroupReidi").value === "true",
          suframaCorporativo: document.getElementById("modalGroupSuframa").value === "true",
          observacoes: document.getElementById("modalGroupObs").value.trim(),
          atualizadoEm: new Date().toISOString()
        };

        if (group) {
          Object.assign(group, payload);
        } else {
          data.groupClients.push({
            id: nextGroupClientId++,
            ...payload
          });
        }

        closeModal();
        showToast(group ? "Grupo atualizado." : "Grupo criado.");
        if (state.view === "clientes") {
          renderClientes();
        }
      }
    });
  };

  const openClientModal = (clientId = null) => {
    const client = clientId ? getClient(clientId) : null;
    const ufs = ["AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"];
    const body = `
      <div class="form-grid">
        <div>
          <label>Grupo de clientes</label>
          <select id="modalClientGroup">
            <option value="">Sem grupo</option>
            ${data.groupClients.map((group) => `
              <option value="${group.id}" ${String(group.id) === String(client?.grupoClienteId || "") ? "selected" : ""}>${group.nomeGrupo}</option>
            `).join("")}
          </select>
        </div>
        <div>
          <label>Código cliente *</label>
          <input id="modalClientCodigo" value="${client?.codigoCliente || ""}" placeholder="Ex: CLI-1001" />
        </div>
        <div>
          <label>Razão social *</label>
          <input id="modalClientRazao" value="${client?.razaoSocial || ""}" placeholder="Razão social da empresa" />
        </div>
        <div>
          <label>Nome fantasia</label>
          <input id="modalClientFantasia" value="${client?.nomeFantasia || ""}" placeholder="Nome fantasia" />
        </div>
        <div>
          <label>CNPJ *</label>
          <input id="modalClientCnpj" value="${client?.cnpj || ""}" placeholder="00.000.000/0000-00" />
        </div>
        <div>
          <label>Inscrição estadual</label>
          <input id="modalClientIe" value="${client?.inscricaoEstadual || ""}" placeholder="Inscrição estadual" />
        </div>
        <div>
          <label>Regime tributário</label>
          <select id="modalClientRegime">
            ${["", "Lucro Real", "Lucro Presumido", "Simples Nacional"].map((regime) => `
              <option value="${regime}" ${regime === (client?.regimeTributario || "") ? "selected" : ""}>${regime || "Selecionar"}</option>
            `).join("")}
          </select>
        </div>
        <div>
          <label>Possui REIDI</label>
          <select id="modalClientReidi">
            <option value="true" ${client?.possuiReidi ? "selected" : ""}>Sim</option>
            <option value="false" ${client && !client.possuiReidi ? "selected" : ""}>Não</option>
          </select>
        </div>
        <div>
          <label>Possui SUFRAMA</label>
          <select id="modalClientSuframa">
            <option value="true" ${client?.possuiSuframa ? "selected" : ""}>Sim</option>
            <option value="false" ${client && !client.possuiSuframa ? "selected" : ""}>Não</option>
          </select>
        </div>
        <div>
          <label>Código SUFRAMA</label>
          <input id="modalClientCodSuframa" value="${client?.codigoSuframa || ""}" placeholder="Código/inscrição SUFRAMA" />
        </div>
        <div>
          <label>CEP</label>
          <input id="modalClientCep" value="${client?.cep || ""}" placeholder="00000-000" />
        </div>
        <div>
          <label>Logradouro</label>
          <input id="modalClientLogradouro" value="${client?.logradouro || ""}" placeholder="Rua, avenida..." />
        </div>
        <div>
          <label>Número</label>
          <input id="modalClientNumero" value="${client?.numeroEndereco || ""}" placeholder="Número" />
        </div>
        <div>
          <label>Complemento</label>
          <input id="modalClientComplemento" value="${client?.complemento || ""}" placeholder="Complemento" />
        </div>
        <div>
          <label>Bairro</label>
          <input id="modalClientBairro" value="${client?.bairro || ""}" placeholder="Bairro" />
        </div>
        <div>
          <label>Cidade</label>
          <input id="modalClientCidade" value="${client?.cidade || ""}" placeholder="Cidade" />
        </div>
        <div>
          <label>UF</label>
          <select id="modalClientUf">
            <option value="">Selecionar</option>
            ${ufs.map((uf) => `<option value="${uf}" ${uf === (client?.uf || "") ? "selected" : ""}>${uf}</option>`).join("")}
          </select>
        </div>
        <div>
          <label>Segmento</label>
          <input id="modalClientSegmento" value="${client?.segmento || ""}" placeholder="Ex: Concessionária" />
        </div>
        <div style="grid-column: 1 / -1;">
          <label>Observações</label>
          <textarea id="modalClientObs" rows="3" placeholder="Informações adicionais">${client?.observacoes || ""}</textarea>
        </div>
      </div>
    `;

    openModal({
      title: client ? "Editar Cliente" : "Novo Cliente",
      body,
      onSave: () => {
        const codigoCliente = document.getElementById("modalClientCodigo").value.trim();
        const razaoSocial = document.getElementById("modalClientRazao").value.trim();
        const cnpj = document.getElementById("modalClientCnpj").value.trim();
        if (!codigoCliente || !razaoSocial || !cnpj) {
          showToast("Código, razão social e CNPJ são obrigatórios.");
          return;
        }

        const grupoClienteIdRaw = document.getElementById("modalClientGroup").value;
        const grupoClienteId = grupoClienteIdRaw ? Number(grupoClienteIdRaw) : null;
        const grupo = grupoClienteId ? getGroupClient(grupoClienteId) : null;

        const payload = {
          grupoClienteId,
          codigoCliente,
          razaoSocial,
          nomeFantasia: document.getElementById("modalClientFantasia").value.trim(),
          nome: document.getElementById("modalClientFantasia").value.trim() || razaoSocial,
          cnpj,
          inscricaoEstadual: document.getElementById("modalClientIe").value.trim(),
          regimeTributario: document.getElementById("modalClientRegime").value,
          possuiReidi: document.getElementById("modalClientReidi").value === "true",
          possuiSuframa: document.getElementById("modalClientSuframa").value === "true",
          codigoSuframa: document.getElementById("modalClientCodSuframa").value.trim(),
          cep: document.getElementById("modalClientCep").value.trim(),
          logradouro: document.getElementById("modalClientLogradouro").value.trim(),
          numeroEndereco: document.getElementById("modalClientNumero").value.trim(),
          complemento: document.getElementById("modalClientComplemento").value.trim(),
          bairro: document.getElementById("modalClientBairro").value.trim(),
          cidade: document.getElementById("modalClientCidade").value.trim(),
          uf: document.getElementById("modalClientUf").value,
          segmento: document.getElementById("modalClientSegmento").value.trim() || grupo?.segmento || "",
          observacoes: document.getElementById("modalClientObs").value.trim(),
          atualizadoEm: new Date().toISOString()
        };

        if (!payload.possuiSuframa) {
          payload.codigoSuframa = "";
        }

        if (client) {
          Object.assign(client, payload);
        } else {
          data.clients.push({
            id: nextClientId++,
            ...payload
          });
        }

        closeModal();
        showToast(client ? "Cliente atualizado." : "Cliente criado.");
        if (state.view === "clientes") {
          renderClientes();
        }
      }
    });

    const suframaField = document.getElementById("modalClientSuframa");
    const codigoSuframaField = document.getElementById("modalClientCodSuframa");
    const syncSuframa = () => {
      const enabled = suframaField.value === "true";
      codigoSuframaField.disabled = !enabled;
      if (!enabled) {
        codigoSuframaField.value = "";
      }
    };
    suframaField.addEventListener("change", syncSuframa);
    syncSuframa();
  };

  const openNcmTipiModal = (ncmTipiId = null) => {
    const item = ncmTipiId ? getNcmTipi(ncmTipiId) : null;
    const body = `
      <div class="form-grid">
        <div>
          <label>Código NCM *</label>
          <input id="modalNcmCodigo" value="${item?.codigoNcm || ""}" placeholder="Ex: 8471.50.10" />
        </div>
        <div>
          <label>Código TIPI</label>
          <input id="modalTipiCodigo" value="${item?.codigoTipi || ""}" placeholder="Ex: 8471.50.10" />
        </div>
        <div>
          <label>Alíquota IPI (%) *</label>
          <input id="modalAliquotaIpi" type="number" step="0.0001" value="${item?.aliquotaIpiPadrao ?? 0}" />
        </div>
        <div></div>
        <div style="grid-column: 1 / -1;">
          <label>Descrição</label>
          <textarea id="modalNcmDescricao" rows="3">${item?.descricao || ""}</textarea>
        </div>
      </div>
    `;

    openModal({
      title: item ? "Editar NCM/TIPI" : "Novo NCM/TIPI",
      body,
      onSave: () => {
        const codigoNcm = document.getElementById("modalNcmCodigo").value.trim();
        const aliquotaIpiPadrao = Number(document.getElementById("modalAliquotaIpi").value || 0);
        if (!codigoNcm) {
          showToast("Código NCM é obrigatório.");
          return;
        }

        const payload = {
          codigoNcm,
          codigoTipi: document.getElementById("modalTipiCodigo").value.trim(),
          descricao: document.getElementById("modalNcmDescricao").value.trim(),
          aliquotaIpiPadrao,
          atualizadoEm: new Date().toISOString()
        };

        if (item) {
          Object.assign(item, payload);
        } else {
          data.ncmTipiCatalog.push({
            id: nextNcmTipiId++,
            ...payload
          });
        }

        closeModal();
        showToast(item ? "NCM/TIPI atualizado." : "NCM/TIPI criado.");
        if (state.view === "cadastros") {
          renderCadastros();
        }
      }
    });
  };

  const openTaxModal = (taxId = null) => {
    const tax = taxId ? getTax(taxId) : null;
    const body = `
      <div class="form-grid">
        <div>
          <label>Código do imposto *</label>
          <input id="modalTaxCodigo" value="${tax?.codigoImposto || ""}" placeholder="Ex: ICMS-INTERNO-SP" />
        </div>
        <div>
          <label>Nome do imposto *</label>
          <input id="modalTaxNome" value="${tax?.nomeImposto || ""}" placeholder="Ex: Tabela ICMS SP Interno" />
        </div>
        <div>
          <label>Tipo de tabela fiscal *</label>
          <select id="modalTaxTipo">
            <option value="TABELA_ICMS" ${tax?.tipoTabelaFiscal === "TABELA_ICMS" ? "selected" : ""}>Tabela ICMS</option>
            <option value="DIFAL" ${tax?.tipoTabelaFiscal === "DIFAL" ? "selected" : ""}>DIFAL</option>
            <option value="OUTROS" ${tax?.tipoTabelaFiscal === "OUTROS" ? "selected" : ""}>Outros</option>
          </select>
        </div>
        <div>
          <label>Esfera</label>
          <select id="modalTaxEsfera">
            ${["Federal", "Estadual", "Municipal"].map((esfera) => `<option value="${esfera}" ${esfera === (tax?.esfera || "") ? "selected" : ""}>${esfera}</option>`).join("")}
          </select>
        </div>
        <div>
          <label>Alíquota padrão (%)</label>
          <input id="modalTaxAliquota" type="number" step="0.0001" value="${tax?.aliquotaPadrao ?? 0}" />
        </div>
        <div>
          <label>Ativo</label>
          <select id="modalTaxAtivo">
            <option value="true" ${tax?.ativo !== false ? "selected" : ""}>Sim</option>
            <option value="false" ${tax?.ativo === false ? "selected" : ""}>Não</option>
          </select>
        </div>
        <div style="grid-column: 1 / -1;">
          <label>Descrição</label>
          <textarea id="modalTaxDescricao" rows="3">${tax?.descricao || ""}</textarea>
        </div>
      </div>
    `;

    openModal({
      title: tax ? "Editar Imposto" : "Novo Imposto",
      body,
      onSave: () => {
        const codigoImposto = document.getElementById("modalTaxCodigo").value.trim();
        const nomeImposto = document.getElementById("modalTaxNome").value.trim();
        if (!codigoImposto || !nomeImposto) {
          showToast("Código e nome do imposto são obrigatórios.");
          return;
        }

        const payload = {
          codigoImposto,
          nomeImposto,
          tipoTabelaFiscal: document.getElementById("modalTaxTipo").value,
          esfera: document.getElementById("modalTaxEsfera").value,
          aliquotaPadrao: Number(document.getElementById("modalTaxAliquota").value || 0),
          descricao: document.getElementById("modalTaxDescricao").value.trim(),
          ativo: document.getElementById("modalTaxAtivo").value === "true",
          atualizadoEm: new Date().toISOString()
        };

        if (tax) {
          Object.assign(tax, payload);
        } else {
          data.taxCatalog.push({
            id: nextTaxId++,
            ...payload
          });
        }

        closeModal();
        showToast(tax ? "Imposto atualizado." : "Imposto criado.");
        if (state.view === "cadastros") {
          renderCadastros();
        }
      }
    });
  };

  const openTaxRuleModal = (taxRuleId = null) => {
    const rule = taxRuleId ? getTaxRule(taxRuleId) : null;
    const body = `
      <div class="form-grid">
        <div>
          <label>Imposto *</label>
          <select id="modalTaxRuleImposto">
            ${data.taxCatalog.map((tax) => `<option value="${tax.id}" ${String(tax.id) === String(rule?.impostoId || "") ? "selected" : ""}>${tax.nomeImposto}</option>`).join("")}
          </select>
        </div>
        <div>
          <label>NCM/TIPI</label>
          <select id="modalTaxRuleNcm">
            <option value="">Não vincular</option>
            ${data.ncmTipiCatalog.map((item) => `
              <option value="${item.codigoNcm}" ${item.codigoNcm === (rule?.ncmTipiCodigo || "") ? "selected" : ""}>${item.codigoNcm} • IPI ${formatPercent(item.aliquotaIpiPadrao)}</option>
            `).join("")}
          </select>
        </div>
        <div>
          <label>UF origem</label>
          <input id="modalTaxRuleUfOrigem" value="${rule?.ufOrigem || ""}" placeholder="Ex: SP" />
        </div>
        <div>
          <label>UF destino</label>
          <input id="modalTaxRuleUfDestino" value="${rule?.ufDestino || ""}" placeholder="Ex: AM" />
        </div>
        <div>
          <label>Cliente específico</label>
          <select id="modalTaxRuleCliente">
            <option value="">Regra geral</option>
            ${data.clients.map((client) => `<option value="${client.id}" ${String(client.id) === String(rule?.clienteId || "") ? "selected" : ""}>${getClientName(client)}</option>`).join("")}
          </select>
        </div>
        <div>
          <label>Alíquota aplicada (%) *</label>
          <input id="modalTaxRuleAliquota" type="number" step="0.0001" value="${rule?.aliquotaAplicada ?? 0}" />
        </div>
        <div>
          <label>Base de cálculo (%)</label>
          <input id="modalTaxRuleBase" type="number" step="0.0001" value="${rule?.baseCalculoPercentual ?? 100}" />
        </div>
        <div>
          <label>Vigência início *</label>
          <input id="modalTaxRuleInicio" type="date" value="${rule?.vigenciaInicio || ""}" />
        </div>
        <div>
          <label>Vigência fim</label>
          <input id="modalTaxRuleFim" type="date" value="${rule?.vigenciaFim || ""}" />
        </div>
      </div>
    `;

    openModal({
      title: rule ? "Editar Regra de Imposto" : "Nova Regra de Imposto",
      body,
      onSave: () => {
        const impostoId = Number(document.getElementById("modalTaxRuleImposto").value);
        const aliquotaAplicada = Number(document.getElementById("modalTaxRuleAliquota").value || 0);
        const vigenciaInicio = document.getElementById("modalTaxRuleInicio").value;
        if (!impostoId || !vigenciaInicio) {
          showToast("Imposto e vigência inicial são obrigatórios.");
          return;
        }

        const clienteRaw = document.getElementById("modalTaxRuleCliente").value;
        const payload = {
          impostoId,
          ufOrigem: document.getElementById("modalTaxRuleUfOrigem").value.trim().toUpperCase(),
          ufDestino: document.getElementById("modalTaxRuleUfDestino").value.trim().toUpperCase(),
          ncmTipiCodigo: document.getElementById("modalTaxRuleNcm").value,
          clienteId: clienteRaw ? Number(clienteRaw) : null,
          aliquotaAplicada,
          baseCalculoPercentual: Number(document.getElementById("modalTaxRuleBase").value || 100),
          vigenciaInicio,
          vigenciaFim: document.getElementById("modalTaxRuleFim").value
        };

        if (rule) {
          Object.assign(rule, payload);
        } else {
          data.taxRules.push({
            id: nextTaxRuleId++,
            ...payload
          });
        }

        closeModal();
        showToast(rule ? "Regra de imposto atualizada." : "Regra de imposto criada.");
        if (state.view === "cadastros") {
          renderCadastros();
        }
      }
    });
  };

  const openProductModal = (productId = null) => {
    const product = productId ? getProduct(productId) : null;
    const body = `
      <div class="form-grid">
        <div>
          <label>Código produto *</label>
          <input id="modalProductCodigo" value="${product?.codigoProduto || ""}" placeholder="Ex: PRD-1005" />
        </div>
        <div>
          <label>Código externo</label>
          <input id="modalProductCodigoExterno" value="${product?.codigoExterno || ""}" placeholder="Código ERP" />
        </div>
        <div>
          <label>PN</label>
          <input id="modalProductPn" value="${product?.pn || ""}" placeholder="Part Number" />
        </div>
        <div>
          <label>Tipo de produto *</label>
          <select id="modalProductTipo">
            <option value="insumo" ${product?.tipoProduto === "insumo" ? "selected" : ""}>Insumo</option>
            <option value="servico" ${product?.tipoProduto === "servico" ? "selected" : ""}>Serviço</option>
            <option value="produto_acabado" ${product?.tipoProduto === "produto_acabado" ? "selected" : ""}>Produto acabado</option>
          </select>
        </div>
        <div style="grid-column: 1 / -1;">
          <label>Descrição *</label>
          <input id="modalProductDescricao" value="${product?.descricao || ""}" placeholder="Descrição técnica/comercial" />
        </div>
        <div>
          <label>NCM/TIPI</label>
          <select id="modalProductNcm">
            <option value="">Não informado</option>
            ${data.ncmTipiCatalog.map((item) => `
              <option value="${item.codigoNcm}" ${item.codigoNcm === (product?.ncmTipiCodigo || "") ? "selected" : ""}>${item.codigoNcm} • IPI ${formatPercent(item.aliquotaIpiPadrao)}</option>
            `).join("")}
          </select>
        </div>
        <div>
          <label>Unidade de medida</label>
          <input id="modalProductUnidade" value="${product?.unidadeMedida || "un"}" placeholder="un, kg, hh..." />
        </div>
        <div>
          <label>Ativo para cotação</label>
          <select id="modalProductAtivo">
            <option value="true" ${product?.ativoParaCotacao !== false ? "selected" : ""}>Sim</option>
            <option value="false" ${product?.ativoParaCotacao === false ? "selected" : ""}>Não</option>
          </select>
        </div>
        <div>
          <label>Permite estrutura (BOM)</label>
          <select id="modalProductEstrutura">
            <option value="true" ${product?.permiteEstrutura ? "selected" : ""}>Sim</option>
            <option value="false" ${product && !product.permiteEstrutura ? "selected" : ""}>Não</option>
          </select>
        </div>
      </div>
    `;

    openModal({
      title: product ? "Editar Produto" : "Novo Produto",
      body,
      onSave: () => {
        const codigoProduto = document.getElementById("modalProductCodigo").value.trim();
        const descricao = document.getElementById("modalProductDescricao").value.trim();
        const tipoProduto = document.getElementById("modalProductTipo").value;
        if (!codigoProduto || !descricao || !tipoProduto) {
          showToast("Código, descrição e tipo do produto são obrigatórios.");
          return;
        }

        const permiteEstruturaManual = document.getElementById("modalProductEstrutura").value === "true";
        const permiteEstrutura = tipoProduto === "produto_acabado" ? true : permiteEstruturaManual;

        const payload = {
          codigoProduto,
          codigoExterno: document.getElementById("modalProductCodigoExterno").value.trim(),
          pn: document.getElementById("modalProductPn").value.trim(),
          descricao,
          tipoProduto,
          ncmTipiCodigo: document.getElementById("modalProductNcm").value,
          unidadeMedida: document.getElementById("modalProductUnidade").value.trim() || "un",
          ativoParaCotacao: document.getElementById("modalProductAtivo").value === "true",
          permiteEstrutura,
          atualizadoEm: new Date().toISOString()
        };

        if (product) {
          Object.assign(product, payload);
        } else {
          const newProduct = {
            id: nextProductId++,
            ...payload
          };
          data.products.push(newProduct);
          state.selectedProductId = newProduct.id;
        }

        closeModal();
        showToast(product ? "Produto atualizado." : "Produto criado.");
        if (state.view === "cadastros") {
          renderCadastros();
        }
      }
    });
  };

  const openStructureModal = (structureId = null, productIdFallback = null) => {
    const structure = structureId ? getStructure(structureId) : null;
    const finishedProducts = data.products.filter((product) => product.tipoProduto === "produto_acabado" || product.permiteEstrutura);
    const selectedProductId = structure?.produtoId || productIdFallback || state.selectedProductId || finishedProducts[0]?.id;
    const body = `
      <div class="form-grid">
        <div>
          <label>Produto acabado *</label>
          <select id="modalStructureProduct">
            ${finishedProducts.map((product) => `
              <option value="${product.id}" ${String(product.id) === String(selectedProductId) ? "selected" : ""}>${product.codigoProduto} • ${product.descricao}</option>
            `).join("")}
          </select>
        </div>
        <div>
          <label>Código da estrutura *</label>
          <input id="modalStructureCodigo" value="${structure?.codigoEstrutura || ""}" placeholder="Ex: EST-1001-A" />
        </div>
        <div>
          <label>Nome da estrutura *</label>
          <input id="modalStructureNome" value="${structure?.nomeEstrutura || ""}" placeholder="Nome da estrutura" />
        </div>
        <div>
          <label>Revisão *</label>
          <input id="modalStructureRevisao" value="${structure?.revisaoEstrutura || "A"}" placeholder="Ex: A" />
        </div>
        <div>
          <label>Origem</label>
          <select id="modalStructureOrigem">
            <option value="erp" ${structure?.origemEstrutura === "erp" ? "selected" : ""}>ERP</option>
            <option value="manual" ${structure?.origemEstrutura === "manual" ? "selected" : ""}>Manual</option>
          </select>
        </div>
        <div>
          <label>Publicada</label>
          <select id="modalStructurePublicada">
            <option value="true" ${structure?.publicada !== false ? "selected" : ""}>Sim</option>
            <option value="false" ${structure?.publicada === false ? "selected" : ""}>Não</option>
          </select>
        </div>
      </div>
    `;

    openModal({
      title: structure ? "Editar Estrutura" : "Nova Estrutura",
      body,
      onSave: () => {
        const produtoId = Number(document.getElementById("modalStructureProduct").value);
        const codigoEstrutura = document.getElementById("modalStructureCodigo").value.trim();
        const nomeEstrutura = document.getElementById("modalStructureNome").value.trim();
        const revisaoEstrutura = document.getElementById("modalStructureRevisao").value.trim();
        if (!produtoId || !codigoEstrutura || !nomeEstrutura || !revisaoEstrutura) {
          showToast("Produto, código, nome e revisão da estrutura são obrigatórios.");
          return;
        }

        const payload = {
          produtoId,
          codigoEstrutura,
          nomeEstrutura,
          revisaoEstrutura,
          origemEstrutura: document.getElementById("modalStructureOrigem").value,
          publicada: document.getElementById("modalStructurePublicada").value === "true"
        };

        if (structure) {
          Object.assign(structure, payload);
          state.selectedStructureId = structure.id;
        } else {
          const newStructure = {
            id: nextStructureId++,
            ...payload
          };
          data.structures.push(newStructure);
          state.selectedStructureId = newStructure.id;
        }

        state.selectedProductId = produtoId;
        closeModal();
        showToast(structure ? "Estrutura atualizada." : "Estrutura criada.");
        if (state.view === "cadastros") {
          renderCadastros();
        }
      }
    });
  };

  const openStructureItemModal = (structureItemId = null, structureIdFallback = null) => {
    const item = structureItemId ? getStructureItem(structureItemId) : null;
    const structureId = item?.estruturaId || structureIdFallback || state.selectedStructureId || data.structures[0]?.id;
    const body = `
      <div class="form-grid">
        <div>
          <label>Estrutura *</label>
          <select id="modalStructureItemStructure">
            ${data.structures.map((structure) => {
              const product = getProduct(structure.produtoId);
              return `<option value="${structure.id}" ${String(structure.id) === String(structureId) ? "selected" : ""}>${structure.codigoEstrutura} • ${product?.codigoProduto || "-"}</option>`;
            }).join("")}
          </select>
        </div>
        <div>
          <label>Produto componente *</label>
          <select id="modalStructureItemProduct">
            ${data.products.map((product) => `<option value="${product.id}" ${String(product.id) === String(item?.produtoComponenteId || "") ? "selected" : ""}>${product.codigoProduto} • ${product.descricao}</option>`).join("")}
          </select>
        </div>
        <div>
          <label>Sequência *</label>
          <input id="modalStructureItemSeq" type="number" value="${item?.sequencia ?? 10}" />
        </div>
        <div>
          <label>Quantidade *</label>
          <input id="modalStructureItemQty" type="number" step="0.0001" value="${item?.quantidade ?? 1}" />
        </div>
        <div>
          <label>Unidade</label>
          <input id="modalStructureItemUn" value="${item?.unidadeMedida || "un"}" />
        </div>
        <div>
          <label>Perda percentual (%)</label>
          <input id="modalStructureItemPerda" type="number" step="0.0001" value="${item?.perdaPercentual ?? 0}" />
        </div>
      </div>
    `;

    openModal({
      title: item ? "Editar Item de Estrutura" : "Novo Item de Estrutura",
      body,
      onSave: () => {
        const estruturaId = Number(document.getElementById("modalStructureItemStructure").value);
        const produtoComponenteId = Number(document.getElementById("modalStructureItemProduct").value);
        const sequencia = Number(document.getElementById("modalStructureItemSeq").value);
        const quantidade = Number(document.getElementById("modalStructureItemQty").value);
        if (!estruturaId || !produtoComponenteId || !sequencia || !quantidade) {
          showToast("Estrutura, componente, sequência e quantidade são obrigatórios.");
          return;
        }

        const payload = {
          estruturaId,
          produtoComponenteId,
          sequencia,
          quantidade,
          unidadeMedida: document.getElementById("modalStructureItemUn").value.trim() || "un",
          perdaPercentual: Number(document.getElementById("modalStructureItemPerda").value || 0)
        };

        if (item) {
          Object.assign(item, payload);
        } else {
          data.structureItems.push({
            id: nextStructureItemId++,
            ...payload
          });
        }

        state.selectedStructureId = estruturaId;
        const structure = getStructure(estruturaId);
        state.selectedProductId = structure?.produtoId || state.selectedProductId;
        closeModal();
        showToast(item ? "Item de estrutura atualizado." : "Item de estrutura criado.");
        if (state.view === "cadastros") {
          renderCadastros();
        }
      }
    });
  };

  const openAlternativeItemModal = (alternativeId = null) => {
    const alternative = alternativeId ? getAlternativeItem(alternativeId) : null;
    const selectedAlternatives = alternative ? [alternative.produtoAlternativoId] : [];
    const alternativeProducts = data.products.filter((product) => product.tipoProduto !== "produto_acabado");
    const body = `
      <div class="form-grid">
        <div>
          <label>Item de estrutura original *</label>
          <select id="modalAltItemEstrutura">
            ${data.structureItems.map((item) => {
              const product = getProduct(item.produtoComponenteId);
              const structure = getStructure(item.estruturaId);
              return `<option value="${item.id}" ${String(item.id) === String(alternative?.itemEstruturaId || "") ? "selected" : ""}>${structure?.codigoEstrutura || "-"} • ${product?.codigoProduto || "-"} (${product?.descricao || "-"})</option>`;
            }).join("")}
          </select>
        </div>
        <div>
          <label>Produtos alternativos * (selecione um ou mais)</label>
          <select id="modalAltProdutos" class="multi-select" multiple size="7">
            ${alternativeProducts.map((product) => `<option value="${product.id}" ${selectedAlternatives.includes(product.id) ? "selected" : ""}>${product.codigoProduto} • ${product.descricao}</option>`).join("")}
          </select>
          <div class="muted" style="margin-top: 6px;">Use Ctrl (Windows) ou Cmd (Mac) para selecionar mais de um.</div>
        </div>
        <div>
          <label>Prioridade</label>
          <input id="modalAltPrioridade" type="number" value="${alternative?.prioridade ?? 1}" />
        </div>
        <div>
          <label>Fator de conversão</label>
          <input id="modalAltFator" type="number" step="0.0001" value="${alternative?.fatorConversao ?? 1}" />
        </div>
        <div>
          <label>Ativo</label>
          <select id="modalAltAtivo">
            <option value="true" ${alternative?.ativo !== false ? "selected" : ""}>Sim</option>
            <option value="false" ${alternative?.ativo === false ? "selected" : ""}>Não</option>
          </select>
        </div>
        <div style="grid-column: 1 / -1;">
          <label>Observação</label>
          <textarea id="modalAltObs" rows="3">${alternative?.observacao || ""}</textarea>
        </div>
      </div>
    `;

    openModal({
      title: alternative ? "Editar Item Alternativo" : "Novo Item Alternativo",
      body,
      onSave: () => {
        const itemEstruturaId = Number(document.getElementById("modalAltItemEstrutura").value);
        const produtoAlternativoIds = Array.from(document.getElementById("modalAltProdutos").selectedOptions)
          .map((option) => Number(option.value))
          .filter(Boolean);

        if (!itemEstruturaId || !produtoAlternativoIds.length) {
          showToast("Item original e pelo menos um produto alternativo são obrigatórios.");
          return;
        }

        const payloadBase = {
          itemEstruturaId,
          prioridade: Number(document.getElementById("modalAltPrioridade").value || 1),
          fatorConversao: Number(document.getElementById("modalAltFator").value || 1),
          ativo: document.getElementById("modalAltAtivo").value === "true",
          observacao: document.getElementById("modalAltObs").value.trim()
        };

        let created = 0;
        let skipped = 0;

        if (alternative) {
          const [primaryProductId, ...extraProductIds] = produtoAlternativoIds;
          const primaryAlreadyExists = data.alternativeItems.some((item) => item.id !== alternative.id
            && item.itemEstruturaId === itemEstruturaId
            && item.produtoAlternativoId === primaryProductId);
          if (primaryAlreadyExists) {
            showToast("Já existe um alternativo com este produto para o item selecionado.");
            return;
          }
          Object.assign(alternative, {
            ...payloadBase,
            produtoAlternativoId: primaryProductId
          });

          extraProductIds.forEach((produtoAlternativoId) => {
            const alreadyExists = data.alternativeItems.some((item) => item.id !== alternative.id
              && item.itemEstruturaId === itemEstruturaId
              && item.produtoAlternativoId === produtoAlternativoId);
            if (alreadyExists) {
              skipped += 1;
              return;
            }
            data.alternativeItems.push({
              id: nextAlternativeItemId++,
              ...payloadBase,
              produtoAlternativoId
            });
            created += 1;
          });
        } else {
          produtoAlternativoIds.forEach((produtoAlternativoId) => {
            const alreadyExists = data.alternativeItems.some((item) => item.itemEstruturaId === itemEstruturaId
              && item.produtoAlternativoId === produtoAlternativoId);
            if (alreadyExists) {
              skipped += 1;
              return;
            }
            data.alternativeItems.push({
              id: nextAlternativeItemId++,
              ...payloadBase,
              produtoAlternativoId
            });
            created += 1;
          });
        }

        if (!alternative && created === 0) {
          showToast("Nenhum item criado: todos os alternativos já estavam cadastrados para este item.");
          return;
        }

        closeModal();
        if (alternative) {
          const extras = created ? ` ${created} alternativo(s) adicional(is) criado(s).` : "";
          const duplicates = skipped ? ` ${skipped} duplicado(s) ignorado(s).` : "";
          showToast(`Item alternativo atualizado.${extras}${duplicates}`);
        } else {
          const duplicates = skipped ? ` (${skipped} duplicado(s) ignorado(s))` : "";
          showToast(`${created} item(ns) alternativo(s) criado(s)${duplicates}.`);
        }
        if (state.view === "cadastros") {
          renderCadastros();
        }
      }
    });
  };

  const openNewOpportunityModal = () => {
    const body = `
      <div class="form-grid">
        <div style="position: relative;">
          <label>Cliente</label>
          <div class="custom-select-wrapper" id="modalClienteWrapper">
            <input type="hidden" id="modalCliente" />
            <input type="text" id="modalClienteNome" class="custom-select-input" placeholder="Selecione um cliente..." readonly />
            <div class="custom-select-popup" id="modalClientePopup">
              <div class="custom-select-search">
                <input type="text" id="modalClienteSearch" placeholder="Buscar por razão social, nome..." autocomplete="off" />
              </div>
              <div class="custom-select-list" id="modalClienteList"></div>
            </div>
          </div>
        </div>
        <div>
          <label>Status</label>
          <select id="modalStatus">
            <option>Aberta</option>
            <option>Ganha</option>
            <option>Perdida</option>
          </select>
        </div>
        <div>
          <label>Nome da oportunidade</label>
          <input id="modalNome" placeholder="Ex: Ampliação Trechos Norte" />
        </div>
        <div>
          <label>Owner</label>
          <input id="modalOwner" placeholder="Responsável" />
        </div>
      </div>
    `;

    openModal({
      title: "Nova Oportunidade",
      body,
      onSave: () => {
        const clienteIdStr = document.getElementById("modalCliente").value;
        const clienteId = clienteIdStr ? Number(clienteIdStr) : 0;
        
        if (!clienteId) {
          showToast("Selecione um cliente para a oportunidade.");
          return;
        }

        const status = document.getElementById("modalStatus").value;
        const nome = document.getElementById("modalNome").value || "Nova oportunidade";
        const owner = document.getElementById("modalOwner").value || "Equipe";

        data.opportunities.push({
          id: nextOpportunityId++,
          clienteId,
          nome,
          status,
          criadoEm: new Date().toISOString(),
          owner
        });
        closeModal();
        showToast("Oportunidade criada (simulação)");
        renderOportunidades();
      }
    });

    // Custom select bindings for Client dropdown
    const wrapper = document.getElementById("modalClienteWrapper");
    const inputId = document.getElementById("modalCliente");
    const inputNome = document.getElementById("modalClienteNome");
    const popup = document.getElementById("modalClientePopup");
    const searchInput = document.getElementById("modalClienteSearch");
    const listContainer = document.getElementById("modalClienteList");

    const renderClientList = (searchTerm = "") => {
      const term = searchTerm.toLowerCase().trim();
      const filtered = data.clients.filter(c => {
        const text = `${c.razaoSocial} ${c.nomeFantasia || ""} ${c.cnpj}`.toLowerCase();
        return !term || text.includes(term);
      });

      if (!filtered.length) {
        listContainer.innerHTML = `<div class="custom-select-empty">Nenhum cliente encontrado</div>`;
        return;
      }

      listContainer.innerHTML = filtered.map(c => `
        <div class="custom-select-item" data-id="${c.id}" data-name="${escapeHtml(getClientName(c))}">
          <strong>${escapeHtml(getClientName(c))}</strong>
          <small>${c.cnpj}</small>
        </div>
      `).join("");

      listContainer.querySelectorAll(".custom-select-item").forEach(item => {
        item.addEventListener("click", () => {
          inputId.value = item.dataset.id;
          inputNome.value = item.dataset.name;
          popup.classList.remove("show");
        });
      });
    };

    renderClientList();

    inputNome.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = popup.classList.contains("show");
      document.querySelectorAll(".custom-select-popup").forEach(p => p.classList.remove("show"));
      if (!isOpen) {
        popup.classList.add("show");
        searchInput.focus();
      }
    });

    searchInput.addEventListener("input", (e) => renderClientList(e.target.value));

    // Prevent closing popup when clicking inside it
    popup.addEventListener("click", (e) => e.stopPropagation());

    // Close popup on picking outside
    const closeOnClickOutside = () => popup.classList.remove("show");
    document.addEventListener("click", closeOnClickOutside);

    // Ensure we clean up the global listener when modal closes to prevent memory leaks
    const modalCloseBtn = document.getElementById("modalClose");
    const modalCancelBtn = document.getElementById("modalCancel");
    const cleanUp = () => document.removeEventListener("click", closeOnClickOutside);
    
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", cleanUp, { once: true });
    if (modalCancelBtn) modalCancelBtn.addEventListener("click", cleanUp, { once: true });
  };

  const openNewQuoteModal = () => {
    const body = `
      <div class="form-grid">
        <div>
          <label>Oportunidade</label>
          <select id="modalOpp">
            ${data.opportunities.map((o) => {
              const client = getClient(o.clienteId);
              return `<option value="${o.id}">${getClientName(client)} • ${o.nome}</option>`;
            }).join("")}
          </select>
        </div>
        <div>
          <label>Modalidade</label>
          <select id="modalModalidade">
            ${quoteModalities.map((modality) => `<option value="${modality.value}">${modality.label}</option>`).join("")}
          </select>
        </div>
        <div>
          <label>Valor estimado</label>
          <input id="modalValor" placeholder="Ex: 4500000" />
        </div>
        <div>
          <label>Origem do custo</label>
          <select id="modalOrigem">
            <option>Protheus</option>
            <option>Carga</option>
          </select>
        </div>
        <div>
          <label>Data do custo</label>
          <input id="modalData" type="date" />
        </div>
        <div>
          <label>Tipo de material</label>
          <select id="modalMaterial">
            <option>Terceiro</option>
            <option>Cliente</option>
            <option>Compsis</option>
          </select>
        </div>
        <div>
          <label>Pistas</label>
          <input id="modalPistas" placeholder="Ex: 4" />
        </div>
        <div>
          <label>Faixas</label>
          <input id="modalFaixas" placeholder="Ex: 12" />
        </div>
        <div>
          <label>Trechos</label>
          <input id="modalTrechos" placeholder="Ex: 7" />
        </div>
      </div>
    `;

    openModal({
      title: "Nova Cotação",
      body,
      onSave: () => {
        const oportunidadeId = Number(document.getElementById("modalOpp").value);
        const modalidade = document.getElementById("modalModalidade").value;
        const valorEstimado = Number(document.getElementById("modalValor").value) || 0;
        const custoOrigem = document.getElementById("modalOrigem").value;
        const custoData = document.getElementById("modalData").value || new Date().toISOString();
        const tipoMaterial = document.getElementById("modalMaterial").value;
        const pistas = Number(document.getElementById("modalPistas").value) || 0;
        const faixas = Number(document.getElementById("modalFaixas").value) || 0;
        const trechos = Number(document.getElementById("modalTrechos").value) || 0;

        const newQuote = {
          id: nextQuoteId++,
          oportunidadeId,
          modalidade,
          status: "Em elaboração",
          valorEstimado,
          atualizadoEm: new Date().toISOString(),
          custoOrigem,
          custoData,
          tipoMaterial,
          pistas,
          faixas,
          trechos,
          versaoVigenteId: null
        };

        data.quotes.push(newQuote);

        const version = {
          id: nextVersionId++,
          cotacaoId: newQuote.id,
          numero: 1,
          criadoPor: getUser(state.currentUserId).nome,
          criadoEm: new Date().toISOString(),
          observacao: "Versão inicial"
        };

        data.versions.push(version);
        newQuote.versaoVigenteId = version.id;

        closeModal();
        showToast("Cotação criada (simulação)");
        renderCotacoes();
      }
    });
  };

  const createNewVersion = (quoteId) => {
    const quote = getQuote(quoteId);
    const versions = data.versions.filter((v) => v.cotacaoId === quoteId);
    const maxNumero = Math.max(...versions.map((v) => v.numero), 0);

    const newVersion = {
      id: nextVersionId++,
      cotacaoId: quoteId,
      numero: maxNumero + 1,
      criadoPor: getUser(state.currentUserId).nome,
      criadoEm: new Date().toISOString(),
      observacao: "Nova versão gerada"
    };

    data.versions.push(newVersion);
    quote.versaoVigenteId = newVersion.id;
    quote.atualizadoEm = new Date().toISOString();

    state.selectedQuoteId = quoteId;
    if (state.view === "workspace") {
      renderWorkspace();
    } else if (state.view === "cotacoes") {
      renderCotacoes();
    } else {
      openQuoteWorkspace(quoteId);
    }
    showToast("Nova versão criada (simulação)");
  };

  const applyMenuVisibility = () => {
    const activeProfile = getUser(state.currentUserId).perfil;
    document.querySelectorAll(".menu-item").forEach((item) => {
      const view = item.dataset.view;
      const allowed = state.profileVisibility[activeProfile][view];
      item.classList.toggle("hidden", !allowed);
    });

    if (!state.profileVisibility[activeProfile][state.view]) {
      const nextView = Object.keys(state.profileVisibility[activeProfile]).find((key) => state.profileVisibility[activeProfile][key]);
      state.view = nextView || "dashboard";
      setActiveMenu(state.view);
      renderView();
    }
  };

  const setActiveMenu = (view) => {
    document.querySelectorAll(".menu-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.view === view);
    });
  };

  document.querySelectorAll(".menu-item").forEach((item) => {
    item.addEventListener("click", () => {
      state.view = item.dataset.view;
      state.selectedOpportunityId = null;
      state.selectedClientId = null;
      if (state.view !== "workspace") {
        state.selectedQuoteId = null;
      }
      setActiveMenu(state.view);
      renderView();
    });
  });

  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", closeDrawer);
  document.getElementById("modalClose").addEventListener("click", closeModal);

  globalSearchInput.addEventListener("input", (e) => {
    state.globalSearch = e.target.value;
    renderView();
  });

  document.getElementById("btnExportBI").addEventListener("click", () => showToast("Exportação preparada (simulação)"));

  if (sidebarToggle && appRoot) {
    const stored = localStorage.getItem("sidebarCollapsed");
    if (stored === "true") {
      appRoot.classList.add("sidebar-collapsed");
    }
    sidebarToggle.addEventListener("click", () => {
      appRoot.classList.toggle("sidebar-collapsed");
      localStorage.setItem("sidebarCollapsed", appRoot.classList.contains("sidebar-collapsed"));
    });
  }

  startLogin();
})();
