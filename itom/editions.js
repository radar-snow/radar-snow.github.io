/* Radar ITOM — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
var D = "https://www.servicenow.com/docs/r/";
window.RADAR = {
  editions: [
    {
      id: 3,
      date: "2026-12-04",
      period: "20 de novembro a 4 de dezembro de 2026",
      summary: [
        { tag: "CMDB", module: "secops", html: "<strong>SG-Intune 2.9.1:</strong> novo import opcional SG-Intune Software Removal tira do CMDB o software que o Intune não reporta mais, sem o post-script lento em tenants grandes." },
        { tag: "CMDB", module: "secops", html: "<strong>Integration Commons for CMDB 2.26.1:</strong> extension point <code>RecordRemovalBatchDeletion</code> deixa cada conector trazer a própria lógica de remoção de registros obsoletos." },
        { tag: "Rede", module: "secops", html: "<strong>SGC for Nautobot 1.0.2:</strong> tags de Namespace, Prefix, IP Address e Server entram na tabela key-value do CMDB, com custom fields configuráveis." },
        { tag: "Otto", module: "secops", html: "<strong>CMDB success advisor 3.2.2:</strong> o Ask Otto do advisor de Data Foundations volta a passar pelo AI agent, e o painel abre mais rápido." }
      ],
      items: [
        {
          module: "secops", subs: ["CMDB"],
          kicker: "Service Graph Connectors · SG-Intune 2.9.1 e Integration Commons for CMDB 2.26.1 (Store, nov/2026)",
          title: "SG-Intune ganha import próprio para remover software obsoleto",
          rows: [
            ["O que mudou", "<ul><li><strong>SG-Intune 2.9.1:</strong> novo import opcional <strong>SG-Intune Software Removal</strong>. Ele remove o software que o Intune deixou de reportar e substitui a remoção feita pelos post-scripts dos data sources Software e Software Reports, que pode demorar muito em tenants grandes.</li><li>O recurso liga pela propriedade <code>sn_intune_integrat.enable_software_removal_import</code>, desativada por padrão. Desligada, a remoção continua como antes.</li><li><strong>Integration Commons for CMDB 2.26.1:</strong> novo extension point <code>RecordRemovalBatchDeletion</code>, para conectores fornecerem a própria lógica de remoção de registros obsoletos. Conectores existentes, como o SG-Tanium, seguem com o comportamento anterior.</li></ul>"],
            ["Pré-requisitos", "Papel <code>sgc_admin</code> e Integration Commons for CMDB 2.26.1 ou superior. Detalhes do processo no KB3234519 (Now Support)."],
            ["Por que importa", "Em tenants grandes, a remoção de software no post-script alonga a importação e deixa software desinstalado no CMDB por mais tempo, o que distorce os dados que o SAM usa."]
          ],
          suggestion: "Se o import de software do Intune passa horas rodando, teste a propriedade numa instância de subprodução: compare a duração do import e a contagem de software removido antes e depois. Atualize primeiro o Integration Commons, que é a base de todos os conectores certificados.",
          howto: [
            { featured: true, title: "ativar o import SG-Intune Software Removal", release: "SG-Intune 2.9.1+ (Store)",
              basis: "Seção \"System property\" da página oficial de propriedades do Service Graph Connector for Microsoft Intune.",
              prereqs: ["Service Graph Connector for Microsoft Intune 2.9.1 ou superior.", "Integration Commons for CMDB 2.26.1 ou superior.", "Papel <code>sgc_admin</code>."],
              path: "Filtro de navegação &gt; sys_properties.list",
              steps: ["No filtro de navegação, digite <code>sys_properties.list</code> para abrir a tabela System Properties [sys_properties].", "Localize a propriedade <code>sn_intune_integrat.enable_software_removal_import</code>.", "Mude o valor de <code>false</code> (padrão) para <code>true</code> e salve.", "A partir daí, a remoção de software roda no import <strong>SG-Intune Software Removal</strong>, e não mais no post-script dos data sources Software ou Software Reports.", "Para voltar ao comportamento anterior, defina a propriedade como <code>false</code>."],
              note: "A doc remete ao KB3234519 para detalhes do processo de remoção.",
              docUrl: D + "servicenow-platform/service-graph-connectors/cmdb-sgc-intune-props.html" }
          ],
          sources: [
            { title: "Service Graph Connector for Microsoft Intune release notes · versão 2.9.1", url: D + "store-release-notes/store-platcap-rn-service-graph-connector-ms-intune.html", note: "Store release notes" },
            { title: "Integration Commons for CMDB release notes · versão 2.26.1", url: D + "store-release-notes/store-cmdb-rn-integration-commons.html", note: "Store release notes" },
            { title: "Service Graph Connector for Microsoft Intune properties", url: D + "servicenow-platform/service-graph-connectors/cmdb-sgc-intune-props.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["CMDB"],
          kicker: "Service Graph Connector for Nautobot · versão 1.0.2 (Store, nov/2026)",
          title: "Conector do Nautobot passa a trazer tags para o CMDB",
          rows: [
            ["O que mudou", "<ul><li>Tags agora são gravadas na tabela key-value do CMDB para CIs de Namespace, Prefix, IP Address e Server.</li><li>Nova propriedade de conexão define quais custom fields adicionais do Nautobot entram como tags.</li></ul>"],
            ["Contexto", "O conector saiu em out/2026 (1.0.1). Ele importa redes e endereços IP do Nautobot, uma plataforma de \"Network Source of Truth\", é configurado pelo SGC Central e filtra por namespace e tipo de rede (IPv4 ou IPv6)."],
            ["Por que importa", "Tags levam ao CMDB o contexto que o time de redes já mantém no Nautobot, como site, dono ou ambiente, sem customizar o transform."]
          ],
          suggestion: "Escolha dois ou três custom fields do Nautobot que ajudam a rotear incidentes (ex.: site e time responsável) e importe como tags. Depois use esses valores em filtros do CMDB Workspace e em regras de atribuição.",
          sources: [
            { title: "Service Graph Connector for Nautobot release notes · versão 1.0.2", url: D + "store-release-notes/store-platcap-rn-service-graph-connector-nautobot.html", note: "Store release notes" },
            { title: "Service Graph Connector for Nautobot", url: D + "servicenow-platform/service-graph-connectors/sgc-integration-nautobot.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["CMDB", "IA (Otto)"],
          kicker: "CMDB success advisor · versões 3.2.1 e 3.2.2 (Store, nov/2026)",
          title: "CMDB success advisor corrige o Ask Otto e gráficos de SAM e HAM",
          rows: [
            ["O que mudou", "<ul><li><strong>3.2.2:</strong> selecionar <strong>Ask Otto</strong> no dashboard do advisor de Data Foundations não pula mais o AI agent.</li><li><strong>3.2.1:</strong> o painel do Otto deixou de levar de 10 a 15 segundos para abrir; o gráfico de CIs virtuais sem relacionamento de cluster (SAM advisor) volta a permitir drill-down com uma só tecnologia de virtualização; a tendência do KPI de install status vs. asset state (HAM advisor) volta a aparecer depois do drill-down.</li></ul>"],
            ["Contexto", "São correções sobre a 3.2.0 (out/2026), que trouxe os agentes de deduplicação, de CI obsoleto e o ingestion optimizer, além de tendências de KPI de 6 meses."],
            ["Por que importa", "Quem testou o Ask Otto no advisor e achou a resposta rasa ou lenta pode ter batido nesses defeitos. Vale reavaliar depois de atualizar."]
          ],
          suggestion: "Atualize para a 3.2.2 antes de demonstrar o advisor a donos de dados ou ao time de SAM, e refaça o teste do Ask Otto com uma pergunta concreta, como quais classes concentram CIs duplicados.",
          sources: [
            { title: "CMDB success advisor release notes · versões 3.2.1 e 3.2.2", url: D + "store-release-notes/store-cmdb-rn-success-advisor.html", note: "Store release notes" }
          ]
        }
      ],
      notes: "As versões desta edição são de novembro de 2026 e tiveram as release notes da Store publicadas em 19/11, depois do fechamento da edição nº 2. As release notes da família Brazil de Discovery, Service Mapping, CMDB, Event Management, ITOM AIOps, AIOps AI Specialist, Health Log Analytics e OT Discovery não mudaram desde então. O comunicado da ServiceNow com a Microsoft no Ignite (17/11) é anterior ao período."
    },
    {
      id: 2,
      date: "2026-11-19",
      period: "13 a 19 de novembro de 2026",
      summary: [
        { tag: "Discovery", module: "secops", html: "<strong>Discovery Admin Workspace 1.23.0:</strong> novo papel <code>discovery_operator</code> dá acesso só de leitura ao workspace, com \"Discover now\" e exportação." },
        { tag: "MSP", module: "secops", html: "<strong>Filtro por domínio:</strong> schedules por IP e detecção de anomalias passam a mostrar só o domínio atual, os filhos e o global." },
        { tag: "ação", module: "warn", html: "<strong>Certificate discovery depende de app separado:</strong> sem o Certificate Inventory and Management instalado, a aba e o tile de certificados ficam indisponíveis." }
      ],
      items: [
        {
          module: "secops", subs: ["Discovery"],
          kicker: "Discovery Admin Workspace · versão 1.23.0 (Brazil, nov/2026)",
          title: "Discovery Admin Workspace ganha papel de operador e filtro por domínio",
          rows: [
            ["O que mudou", "<ul><li><strong>Papel <code>discovery_operator</code>:</strong> acesso só de leitura ao workspace. O operador vê schedules, diagnósticos, anomalias e IP inventory, roda schedules existentes com <strong>Discover now</strong>, exporta dados e muda o estado de erros (\"Mark error as\").</li><li><strong>O que ele não faz:</strong> criar, editar ou apagar schedules, usar Quick Discovery, mexer em settings ou instalar apps. As páginas Content 360, Tuning e Settings nem aparecem.</li><li><strong>Filtro por domínio:</strong> dados de schedules por IP e de detecção de anomalias aparecem só para o domínio atual, os domínios filhos e o global, nas abas Home, Schedules e Diagnostics. Schedules de cloud e de certificados ficam fora nesta versão.</li></ul>"],
            ["Atenção no upgrade", "A descoberta de certificados agora exige instalar à parte o <strong>Certificate Inventory and Management</strong>. Sem ele, a aba Certificate Discovery fica desabilitada e o tile de certificados some na criação de schedule. Quem já tem o app instalado não o perde ao atualizar o workspace."],
            ["Por que importa", "Dá para abrir o workspace para NOC, suporte ou times de aplicação acompanharem o Discovery sem risco de alterar configuração. Para MSPs, o filtro por domínio reduz a exposição de dados entre clientes."]
          ],
          suggestion: "Troque acessos de admin \"só para olhar\" pelo <code>discovery_operator</code>: por exemplo, o time de redes acompanha erros e roda Discover now depois de uma mudança, sem poder editar ranges. Antes de atualizar, confira se o seu processo usa certificate discovery e planeje a instalação do app.",
          sources: [
            { title: "Discovery release notes · Discovery Admin Workspace 1.23.0", url: RN + "discovery-rn.html", note: "docs oficiais" },
            { title: "Discovery Operator role access", url: D + "it-operations-management/discovery/daw-discovery-operator-access.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "Semana curta em ITOM: as release notes de AIOps AI Specialist, CMDB, Service Mapping, Event Management, Health Log Analytics, OT Discovery e dos apps de Discovery da Store não trouxeram versões novas desde a edição nº 1. A documentação oficial não traz passo a passo para atribuir o papel, por isso esta edição não tem tutorial."
    },
    {
      id: 1,
      date: "2026-11-13",
      period: "release Brazil e versões da Store até nov/2026 (edição de estreia)",
      summary: [
        { tag: "AIOps", module: "secops", html: "<strong>AIOps AI Specialist (GA em nov/2026):</strong> um \"colega\" de IA que faz a triagem de alertas, descarta ruído e sugere remediação, sem mudar nada sozinho." },
        { tag: "ação", module: "warn", html: "<strong>Service Graph Workspace descontinuado:</strong> os recursos foram para o CMDB Workspace, e alguns papéis mudaram." },
        { tag: "Discovery", module: "secops", html: "<strong>Discovery na Brazil:</strong> PowerShell 7 no MID Server e scan sem credencial com UDP e palpite de sistema operacional." },
        { tag: "MCP", module: "secops", html: "<strong>Service Mapping e Health Log Analytics via MCP:</strong> assistentes de IA consultam topologia de serviços e criam integrações em linguagem natural." }
      ],
      items: [
        {
          module: "secops", subs: ["AIOps", "IA (Otto)"],
          kicker: "AIOps AI Specialist · versão 3.0.0 (primeira versão geral, nov/2026)",
          title: "AIOps AI Specialist assume a triagem de alertas de rotina",
          rows: [
            ["O que é", "Um membro de equipe de IA que faz a triagem de alertas dentro do escopo definido: descarta alertas insignificantes, roda análise de causa raiz e de impacto e sugere opções de remediação, que um operador precisa ativar. Ele recebe o papel de Operator e é \"contratado\" como um membro humano."],
            ["Limites", "O especialista <strong>não faz mudanças autônomas</strong> no ambiente: os operadores revisam e decidem. Não é suportado em instâncias com domain separation. Ao ativar, o agentic workflow Manage Alerts Autonomously é desativado e o especialista assume o trabalho."]
          ],
          suggestion: "Comece limitando o especialista a um grupo de atribuição com muito volume e baixo risco (ex.: alertas de disco ou de rede de filiais) e compare por algumas semanas os alertas que ele descarta com o que o NOC faria.",
          howto: [
            { featured: true, title: "colocar o AIOps AI Specialist na equipe", release: "Brazil Patch 2+",
              basis: "Procedimento \"Onboard the AIOps specialist\" da documentação oficial.",
              prereqs: ["Brazil Patch 2 ou superior; ServiceNow Otto for ITOM 2.10.0+; AIOps Experience 27.2.68+; plugin AIOps AI Specialist (<code>sn_ai_aiops_force</code>) 3.0.0+.", "Uma equipe já criada na instância.", "Role <code>evt_mgmt_admin</code> ou <code>evt_aiops_manager</code>.", "Não funciona em instâncias com domain separation."],
              path: "Workspaces &gt; Service Operations Workspace &gt; Onboard a new team member",
              steps: ["No homepage do Service Operations Workspace, selecione <strong>Onboard a new team member</strong>.", "No tile <strong>AIOps AI Specialist</strong>, selecione <strong>Add to team</strong>.", "Opcional: dê um nome que diga o que ele cuida (ex.: \"NOC AI specialist\").", "Em <strong>Assignment groups</strong>, escolha grupos específicos ou <strong>All groups</strong>.", "Revise o papel atribuído (Operator, <code>evt_mgmt_operator</code>) e, se quiser, desmarque <strong>Handle unassigned alerts</strong>.", "Selecione <strong>Save</strong>."],
              note: "Depois, configure o escopo de alertas e os módulos de tarefa do especialista antes de deixá-lo trabalhar. Se o workflow Manage Alerts Autonomously estava em uso, ele é desativado na ativação.",
              docUrl: D + "it-operations-management/onboard-ai-specialist.html" }
          ],
          sources: [
            { title: "AIOps AI Specialist release notes", url: RN + "aiops-specialist-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["CMDB", "Deprecações"], alert: true,
          kicker: "CMDB · Brazil Early Availability",
          title: "Service Graph Workspace descontinuado e CMDB Workspace ampliado",
          rows: [
            ["O que mudou", "O <strong>Service Graph Workspace foi descontinuado</strong> e seus recursos passaram para o CMDB Workspace, com atualização de vários papéis (por exemplo, <code>app_service_owner</code> agora contém <code>app_service_user</code>). As tarefas de certificação podem ser reiniciadas (\"reset\"), ganharam um painel de informações importantes, anexos e um percentual de conclusão em tempo real."],
            ["Nome novo", "As experiências de IA do CMDB passaram a se chamar ServiceNow Otto, como o Duplicate CI Remediator."]
          ],
          suggestion: "Se o time usa o Service Graph Workspace no dia a dia, atualize favoritos, treinamentos e procedimentos para o CMDB Workspace, e revise quem tem quais papéis depois do upgrade.",
          sources: [
            { title: "CMDB release notes · Brazil", url: RN + "cmdb-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Discovery"],
          kicker: "Discovery · Brazil Early Availability",
          title: "PowerShell 7, scan sem credencial ampliado e mais desempenho em software",
          rows: [
            ["O que mudou", "<ul><li><strong>PowerShell 7:</strong> dois parâmetros do MID Server fazem o File-based Discovery e o Windows ADME preferirem o PowerShell 7 ao 5 no MID e nos hosts de destino.</li><li><strong>Discovery sem credencial:</strong> pode checar portas UDP (<code>mid.discovery.credentialless.include_udp_scan</code>) e arriscar o sistema operacional quando não há match exato (<code>mid.discovery.credentialless.include_os_scan_guess</code>). As duas opções vêm desligadas.</li><li>A propriedade <code>com.glide.ensurer.partitions.cmdb_ci_spkg</code> subiu de 64 para 128 no upgrade, melhorando a descoberta de software em instâncias grandes sem SAM.</li></ul>"]
          ],
          suggestion: "O palpite de sistema operacional ajuda a classificar dispositivos sem credencial (impressoras, IoT), mas pode errar. Ligue primeiro num range de teste e confira as classificações antes de ampliar.",
          sources: [
            { title: "Discovery release notes · Brazil", url: RN + "discovery-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Service Mapping", "Observabilidade", "IA (Otto)"],
          kicker: "Service Mapping 1.24.4 · Health Log Analytics 40.4.0",
          title: "Service Mapping e Health Log Analytics conversam com assistentes de IA",
          rows: [
            ["Service Mapping", "As ferramentas MCP do Service Mapping (no plugin CMDB MCP Server 1.0.0) expõem dados de serviços para clientes de IA: consultar topologia, achar lacunas de mapeamento e criar serviços em linguagem natural. Também chegou o <strong>Lightweight Service Model</strong>, que melhora o desempenho ao converter serviços Dynamic e Tag-Based."],
            ["Health Log Analytics", "<strong>Sustained Alert feedback</strong> suprime alertas de picos curtos e só avisa quando o problema persiste. O Smart Parser com IA ganhou mais transparência e testes. Administradores podem criar integrações sem MID Server por um cliente MCP, em linguagem natural."]
          ],
          suggestion: "O Sustained Alert feedback é uma vitória rápida contra a fadiga de alertas: aplique nas métricas que mais geram picos falsos e meça a queda de alertas na semana seguinte.",
          sources: [
            { title: "Service Mapping release notes", url: RN + "service-mapping-rn.html", note: "docs oficiais" },
            { title: "Health Log Analytics release notes", url: RN + "health-log-analytics-rn.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "Edição de estreia montada a partir das release notes oficiais da família Brazil e das versões da Store dos apps de ITOM. O guia de integrações deste módulo entra numa próxima versão."
    }
  ],
  events: []
};
