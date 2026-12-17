/* Radar ITOM — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
var D = "https://www.servicenow.com/docs/r/";
window.RADAR = {
  editions: [
    {
      id: 4,
      date: "2026-12-17",
      period: "5 a 17 de dezembro de 2026",
      summary: [
        { tag: "Discovery", module: "secops", html: "<strong>Discovery and Service Mapping Patterns 1.35.2:</strong> 24 novos padrões (Oracle, Red Hat, IBM FlashSystem, AWS Marketplace), VRF em Cisco Nexus e Kubernetes com MID Server cluster." },
        { tag: "Discovery", module: "secops", html: "<strong>Oracle Wallet no Windows:</strong> com Patterns 1.35.2 e Visibility Content 6.35.1, o Discovery lê credenciais do Oracle Database direto do host, também em Windows." },
        { tag: "ação", module: "warn", html: "<strong>ACC Framework 7.1.2:</strong> corrige CA raiz compartilhada no AI Proxy e Windows Servers classificados como Computer genérico. Vale priorizar o upgrade." },
        { tag: "Discovery", module: "secops", html: "<strong>Visibility Content 6.35.1:</strong> fim do serial number que mudava a cada scan em Linux Server e gerava CIs duplicados; pools do F5 BIG-IP GTM." },
        { tag: "IA", module: "secops", html: "<strong>AI Agent Topology Mapping 2.2.0:</strong> descobre agentes do Microsoft Foundry (new) e assistentes do Foundry Hub, com modelos e prompts." }
      ],
      items: [
        {
          module: "secops", subs: ["Discovery", "Service Mapping"],
          kicker: "Discovery and Service Mapping Patterns · versão 1.35.2 (Store, nov/2026; release notes Brazil atualizadas em 8/12)",
          title: "Patterns 1.35.2 traz 24 padrões novos e Kubernetes com MID Server cluster",
          rows: [
            ["O que mudou", "<ul><li><strong>Novos padrões:</strong> IBM FlashSystem (servidores, pools, volumes, adaptadores, portas Fibre Channel e controladoras), produtos do AWS Marketplace (AMI e SaaS), AWS Linux e Windows Server (cloud discovery), shapes do Oracle OCI, 12 aplicações Oracle (Access Manager, Coherence, Forms, HTTP Server, Reports, Siebel, TNS Listener, Unified Directory e outras) e 7 da Red Hat (389 Directory Server, JBoss EAP, Podman, Single Sign-On, WildFly).</li><li><strong>Cisco Nexus:</strong> os padrões \"Network Switch\" e \"Network Router\" descobrem instâncias de VRF.</li><li><strong>Kubernetes:</strong> discovery por MID Server cluster, para alta disponibilidade e balanceamento, pela propriedade <code>sn_itom_pattern.k8s_midserver</code>; e o padrão \"Kubernetes Cluster - Per-Namespace LP\" para clusters com payload grande.</li><li><strong>Oracle:</strong> Oracle Wallet também em Windows e suporte a contas do OCI UK Sovereign Cloud.</li></ul>"],
            ["O que muda no comportamento", "<ul><li>O discovery de AWS passa a usar a Resource Explorer API, e não mais a Config API, para decidir se uma região está ativa ou passiva. A propriedade <code>mid.cloud.discovery.sonar.exclude_resource_types</code> exclui tipos de recurso dessa avaliação.</li><li>O padrão \"Oracle OCI - Virtual Machine (LP)\" passa a trazer o tipo de licença Windows da VM (BYOL ou License Included).</li><li>O job Populate SA and LDC IN CMDB aceita resync completo pela propriedade <code>sn_itom_pattern.populate_saldc_full_resync</code>, para corrigir service accounts e logical datacenters com valores errados.</li></ul>"],
            ["Por que importa", "Quem tem legado Oracle e Red Hat on-premises ganha cobertura de aplicação sem padrão customizado. A mudança na detecção de regiões AWS pode alterar quais datacenters aparecem como ativos depois do upgrade."]
          ],
          suggestion: "Antes de atualizar, tire uma foto dos logical datacenters AWS marcados como ativos e compare depois do primeiro discovery. Em clusters Kubernetes grandes que hoje dependem de um único MID Server, teste o MID Server cluster em subprodução para eliminar esse ponto único de falha.",
          sources: [
            { title: "Discovery store applications release notes · Discovery and Service Mapping Patterns 1.35.2", url: RN + "discovery-store-apps-rn.html", note: "docs oficiais (Brazil, atualizada em 8/12/2026)" },
            { title: "Discovery and Service Mapping Patterns release notes · versão 1.35.2", url: D + "store-release-notes/store-rn-itom-patterns.html", note: "Store release notes" }
          ]
        },
        {
          module: "secops", subs: ["Discovery"],
          kicker: "Visibility Content · versão 6.35.1 (Store, nov/2026)",
          title: "Visibility Content 6.35.1 corrige CIs duplicados de Linux e leva Oracle Wallet ao Windows",
          rows: [
            ["O que mudou", "<ul><li><strong>Novo:</strong> discovery de Oracle Database em Windows com Oracle Wallet, sem guardar credenciais aplicativas na instância.</li><li><strong>Alterado:</strong> o discovery do F5 BIG-IP GTM passa a trazer pools e pool members.</li><li><strong>Correções:</strong> o serial number de Linux Server não muda mais a cada execução, o que criava CIs duplicados quando outras fontes casavam pelo serial (PRB2141298, PRB2128486); Cloud Discovery deixa de gastar boa parte do tempo numa consulta ineficiente (PRB2003240); os padrões Netscaler não marcam mais o load balancer sempre como Operational (PRB2078124); o \"Linux Server\" volta a ler a versão do SUSE no campo certo e a trazer discos de Debian 12.</li></ul>"],
            ["Por que importa", "Serial number instável quebra a identificação entre Discovery e Service Graph Connectors e infla o CMDB com duplicados. Status operacional errado em load balancers distorce o impacto de incidentes no Service Mapping."]
          ],
          suggestion: "Depois do upgrade, rode um relatório de Linux Servers com o mesmo nome e serial numbers diferentes criados nos últimos meses e use o fluxo de deduplicação do CMDB Workspace para limpar o que sobrou.",
          sources: [
            { title: "Visibility Content release notes · versão 6.35.1", url: D + "store-release-notes/store-rn-itom-visibility-content.html", note: "Store release notes" }
          ]
        },
        {
          module: "secops", subs: ["Discovery"], alert: true,
          kicker: "Agent Client Collector Framework · versão 7.1.2 (Store, nov/2026)",
          title: "ACC Framework 7.1.2 fecha falha de CA compartilhada no AI Proxy",
          rows: [
            ["O que mudou", "<ul><li><strong>Segurança:</strong> instalações com AI Proxy confiavam na mesma CA raiz embutida. Agora o agente gera uma CA única por host e a rotaciona na instalação ou no upgrade. Antes, comprometer a chave privada de uma CA permitiria se passar por TLS em outros hosts afetados.</li><li>O gem <code>rubyzip</code> embutido foi atualizado por causa de uma vulnerabilidade.</li><li>Alguns hosts Windows eram registrados como Computer genérico em vez de Windows Server porque o ACC não coletava os campos de sistema operacional.</li><li>Upgrades gerenciados em Linux falhavam na verificação GPG quando a home da conta de serviço não existia.</li></ul>"],
            ["Contexto", "O AI Proxy entrou no ACC na versão 7.1.1 (out/2026) para interceptar e descobrir uso de IA nos hosts."],
            ["Por que importa", "Quem habilitou o AI Proxy na 7.1.1 está exposto ao problema da CA compartilhada até atualizar. A correção de classificação também acerta a classe de servidores Windows no CMDB e nos relatórios."]
          ],
          suggestion: "Se o AI Proxy foi ligado em algum grupo de hosts, trate o upgrade para a 7.1.2 como correção de segurança e confira, depois, se os Windows Servers antes registrados como Computer foram reclassificados.",
          sources: [
            { title: "Agent Client Collector Framework release notes · versões 7.1.1 e 7.1.2", url: D + "store-release-notes/store-rn-itom-acc-framework.html", note: "Store release notes" }
          ]
        },
        {
          module: "secops", subs: ["Discovery", "IA (Otto)"],
          kicker: "AI Agent Topology Mapping · versão 2.2.0 (Store; release notes Brazil atualizadas em 8/12)",
          title: "AI Agent Topology Mapping passa a descobrir o novo Microsoft Foundry",
          rows: [
            ["O que mudou", "<ul><li><strong>Microsoft Foundry (new):</strong> descobre agentes, modelos, prompts e tags, cria Product e Asset Models com o Control Tower preenchido e relaciona Agent e Model.</li><li><strong>Microsoft Foundry Hub:</strong> descobre assistentes, prompts, modelos, hub projects e tags, com relacionamentos Assistant–Model e Assistant–Hub Project.</li><li><strong>Amazon Bedrock e Foundry (classic):</strong> Vendor preenchido nos digital assets de AI System e AI Prompt; Manufacturer vem da propriedade <code>glide.appcreator.company.friendly_name</code>, e não de valor fixo.</li></ul>"],
            ["Por que importa", "Agentes de IA criados fora da ServiceNow entram no CMDB com dono, modelo e prompt, o que dá base para governança no AI Control Tower."]
          ],
          suggestion: "Se o time de dados usa Foundry, rode o discovery numa assinatura de teste e confira se os agentes aparecem ligados aos modelos certos antes de expor o inventário no AI Control Tower.",
          sources: [
            { title: "Discovery store applications release notes · AI Agent Topology Mapping 2.2.0", url: RN + "discovery-store-apps-rn.html", note: "docs oficiais (Brazil)" },
            { title: "Microsoft Foundry (new)", url: D + "it-operations-management/itom-visibility/microsoft-foundry-new-pattern.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Discovery"],
          kicker: "Oracle Wallet authentication · Patterns 1.35.2 e Visibility Content 6.35.1",
          title: "Tutorial: ligar Oracle Wallet no discovery de Oracle Database",
          rows: [
            ["O que é", "Com Oracle Wallet, as credenciais do banco ficam no host do banco, e não como credencial aplicativa na instância. Em UNIX já existia; agora vale também para Windows."],
            ["Requisitos em Windows", "Visibility Content 6.35.1, Discovery and Service Mapping Patterns 1.35.2 e, para Oracle GLAS, Data Collection for Oracle GLAS 1.13.0. O Wallet precisa estar configurado no host para o usuário do Discovery (KB3150013, Now Support)."]
          ],
          suggestion: "Comece por um banco de homologação, valide que o CI do Oracle Database continua sendo atualizado e só então remova a credencial aplicativa correspondente da instância.",
          howto: [
            { featured: true, title: "Ativar Oracle Wallet authentication para discovery de Oracle Database", release: "Patterns 1.35.2 e Visibility Content 6.35.1 (Windows); Patterns 1.31.0 e Visibility Content 6.32.0 (UNIX)",
              basis: "Página oficial \"Enable Oracle Wallet authentication for discovery on database servers\" (Brazil, atualizada em 2/12/2026).",
              prereqs: ["Papel <code>discovery_admin</code>.", "Oracle Wallet configurado no host do banco para o usuário do Discovery (KB3150013 para Windows, KB3059862 para UNIX).", "O usuário do Discovery alcança e autentica no host (SSH em UNIX)."],
              path: "All &gt; filtro de navegação &gt; sys_properties.list",
              steps: ["Selecione <strong>All</strong>.", "No filtro de navegação, digite <code>sys_properties.list</code> e pressione Enter.", "Na coluna Name, procure <code>glide.discovery.oracle_wallet_authentication</code>.", "Abra a propriedade.", "No campo Value, informe <code>true</code> (o padrão é <code>false</code>).", "Selecione <strong>Update</strong>.", "Rode o Discovery para aplicar a mudança."],
              note: "Para voltar às credenciais aplicativas, defina a propriedade como <code>false</code>. A propriedade vale para a instância toda.",
              docUrl: D + "it-operations-management/discovery-and-service-mapping-patterns/enable-oracle-wallet-authentication.html" }
          ],
          sources: [
            { title: "Enable Oracle Wallet authentication on database servers", url: D + "it-operations-management/discovery-and-service-mapping-patterns/enable-oracle-wallet-authentication.html", note: "docs oficiais" },
            { title: "Oracle Wallet authentication for database discovery", url: D + "it-operations-management/discovery-and-service-mapping-patterns/oracle-wallet-authentication.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "As versões desta edição são de outubro e novembro de 2026; entram agora porque a página de release notes dos apps de Discovery da Store (família Brazil) foi atualizada em 8/12. As demais páginas de release notes da Store do escopo foram republicadas em 17/12 sem versões além de novembro. As release notes da família Brazil de Discovery, Service Mapping, CMDB, Event Management, ITOM AIOps, AIOps AI Specialist e Health Log Analytics não trouxeram versões novas no período. Sem eventos oficiais novos para a agenda."
    },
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
