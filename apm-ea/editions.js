/* Radar APM/EA — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
var D = "https://www.servicenow.com/docs/r/";
window.RADAR = {
  editions: [
    {
      id: 3,
      date: "2026-12-24",
      period: "17 a 24 de dezembro de 2026",
      summary: [
        { tag: "ação", module: "warn", html: "<strong>IA desligada por padrão (Brazil Patch 4):</strong> skills, agentes e agentic workflows do ServiceNow Otto for EA passam a vir desligados. O que já está em uso ativo continua ligado após o upgrade." },
        { tag: "Store", module: "secops", html: "<strong>ServiceNow Otto for EA 7.7.1:</strong> traz a mesma mudança pela Store. Um administrador precisa ligar cada recurso." },
        { tag: "Store", module: "secops", html: "<strong>EA Workspace 10.1.6:</strong> corrige a aba Lifecycle Timelines da aplicação de negócio e esconde o botão Ask Otto quando o agente está inativo." },
        { tag: "agenda", module: "secops", html: "<strong>EA Vision Series em 18 de março de 2027:</strong> roadmap, caso de cliente e perguntas ao time de produto." }
      ],
      items: [
        {
          module: "secops", subs: ["IA (Otto)", "Upgrade"], alert: true,
          kicker: "ServiceNow Otto for EA · Brazil Patch 4 · Store 7.7.1",
          title: "Recursos de IA do EA passam a vir desligados por padrão",
          rows: [
            ["O que mudou", "A partir da release de dezembro de 2026, as skills de IA generativa, os agentes de IA e os agentic workflows do Enterprise Architecture vêm desligados. O administrador escolhe o que ligar. A mudança está no Brazil Patch 4 e na versão 7.7.1 do ServiceNow Otto for EA na Store."],
            ["O que é afetado", "<strong>Skills:</strong> ADR doc summarization, Business application insights, Refine text, Diagram change analysis e Create diagram from image. <strong>Agentes e workflows:</strong> Enterprise Architecture query agent, Enterprise architecture diagrams AI agent e o workflow Generate enterprise architecture diagram."],
            ["Quem já usa", "Segundo as release notes, os recursos de IA em uso ativo continuam ligados depois do upgrade."],
            ["Por que importa", "Com a skill desligada, as opções que dependem dela somem do Enterprise Architecture Workspace, como <strong>Compare versions</strong> e <strong>Import image</strong>. O usuário pode achar que é defeito. Para usar Create diagram from image, também é preciso ligar a skill ServiceNow AI Lens."],
            ["Onde ligar", "Skills no <strong>AI Admin Hub</strong>; agentes e agentic workflows no <strong>AI Agent Studio</strong>."]
          ],
          suggestion: "Antes do upgrade, anote quais skills, agentes e workflows de EA estão ligados e quem usa cada um. Depois, compare com a lista e ligue só o que tem dono e caso de uso. Avise os arquitetos de que um botão ausente pode ser recurso desligado, não erro.",
          howto: [
            { featured: true, title: "ativar os agentes de IA e os agentic workflows do EA", release: "Brazil",
              basis: "Procedimento \"Activate ServiceNow Otto for Enterprise Architecture (EA) AI agents and agentic workflows\" da documentação oficial.",
              prereqs: ["Role <code>sn_aia.admin</code>.", "Plugin ServiceNow Otto for Enterprise Architecture (EA) instalado.", "Licença que inclua os agentes e workflows (a doc avisa que o acesso depende da licença)."],
              path: "All &gt; AI Agent Studio &gt; Agentic Solutions",
              steps: [
                "Vá em All &gt; AI Agent Studio &gt; Agentic Solutions e abra a aba <strong>AI agents</strong>.",
                "Filtre a lista: Field <strong>Display name</strong>, Operator <strong>contains</strong>, Value <code>Enterprise</code>. Selecione <strong>Apply</strong>.",
                "Abra o agente <strong>Enterprise Architecture Explorer for Analysis and Queries</strong> e selecione <strong>Activate</strong>. Repita com o <strong>Enterprise architecture diagrams AI agent</strong>, se for usar diagramas.",
                "No painel de navegação, selecione <strong>Agentic solutions</strong> e abra a aba <strong>Agentic workflows</strong>.",
                "Filtre por Field <strong>Name</strong>, Operator <strong>contains</strong>, Value <code>Enterprise</code> e selecione <strong>Apply</strong>.",
                "Abra o workflow <strong>Enterprise Architecture Explorer Query Agent</strong> e selecione <strong>Activate</strong>. Repita com o <strong>Generate enterprise architecture diagram</strong>, se for o caso.",
                "Recarregue a página inicial do Enterprise Architecture Workspace e confirme que o botão <strong>Ask Otto</strong> aparece."
              ],
              note: "Ativar o workflow não ativa o agente: os dois precisam estar ativos. O cartão do workflow não mostra o status; se o botão Activate aparece na página dele, está inativo. As skills são ligadas em outro lugar, no AI Admin Hub.",
              docUrl: D + "application-portfolio-management/activate-ea-ai-agents-workflows.html" }
          ],
          sources: [
            { title: "Enterprise Architecture release notes · Brazil Patch 4", url: RN + "enterprise-architecture-rn.html", note: "docs oficiais" },
            { title: "ServiceNow Otto for Enterprise Architecture (EA) release notes (Store)", url: D + "store-release-notes/store-itbm-rn-now-assist-ea.html", note: "docs oficiais" },
            { title: "Activate AI agents and agentic workflows", url: D + "application-portfolio-management/activate-ea-ai-agents-workflows.html", note: "docs oficiais" },
            { title: "Configure ServiceNow Otto for Enterprise Architecture (EA)", url: D + "application-portfolio-management/configure-now-assist-ea.html", note: "docs oficiais · skills" }
          ]
        },
        {
          module: "secops", subs: ["Upgrade"],
          kicker: "Enterprise Architecture Workspace · Store 10.1.6",
          title: "EA Workspace 10.1.6 corrige a linha do tempo da aplicação e o botão Ask Otto",
          rows: [
            ["O que mudou", "A versão 10.1.6 (dezembro de 2026) traz duas correções. A aba <strong>Lifecycle Timelines</strong> da aplicação de negócio não mostra mais uma grade vazia com uma única barra: agora lista a aplicação e os application services relacionados, com uma barra para cada um. E o botão <strong>Ask Otto</strong> da página inicial só aparece quando o Enterprise Architecture Explorer Query Agent está ativo."],
            ["Por que importa", "A linha do tempo volta a servir para comparar o ciclo de vida da aplicação com o dos serviços dela. Já o sumiço do botão Ask Otto pode ser esperado: veja se o agente está ativo antes de abrir chamado."]
          ],
          suggestion: "Depois de atualizar, abra uma aplicação com vários application services e confira se todos aparecem na aba Lifecycle Timelines. Se faltar algum, revise as relações e as datas de ciclo de vida.",
          sources: [
            { title: "Enterprise Architecture Workspace release notes (Store)", url: D + "store-release-notes/store-itbm-rn-enterprise-architecture-workspace.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "Outras versões de dezembro na Store, sem função nova: Enterprise Architecture - Prime 1.0.2 e Advanced 1.0.2 (compatibilidade com versões mais novas dos apps exigidos) e Impact Value Management - APM 4.0.2 (app de coleta de dados migrado para o ServiceNow Fluent; compatível com Australia e Brazil). MCP for EA segue na 2.0.2. As release notes não informam o dia exato do Patch 4."
    },
    {
      id: 2,
      date: "2026-12-17",
      period: "14 de novembro a 17 de dezembro de 2026",
      summary: [
        { tag: "MCP", module: "secops", html: "<strong>MCP for Enterprise Architecture em detalhe:</strong> a ServiceNow descreve as sete ferramentas da primeira versão, todas só de leitura." },
        { tag: "acesso", module: "secops", html: "<strong>Quem pode usar:</strong> o usuário precisa de <code>sn_mcp_server.viewer</code> e de <code>sn_apm.apm_read</code> ou <code>sn_apm.apm_user</code>." },
        { tag: "Store", module: "secops", html: "<strong>EA Workspace 10.1.5 (novembro):</strong> corrige a linha do tempo do TRM, artefatos abrindo em branco e o modal de certificação de dados fora do inglês." }
      ],
      items: [
        {
          module: "secops", subs: ["MCP", "IA (Otto)"],
          kicker: "MCP for Enterprise Architecture · Brazil",
          title: "MCP for Enterprise Architecture: sete ferramentas, só leitura",
          rows: [
            ["O que mudou", "Um artigo de funcionária da ServiceNow na Community detalha a primeira versão do MCP for Enterprise Architecture. São sete ferramentas em quatro áreas: portfólio e racionalização (App Rationalization Query, Get EA Business App Insights AI), capacidades (Understand Capability Hierarchy and Apps), relações e impacto (Uncover Related Entities, Enterprise Graph) e diagramas e artefatos (Diagram change analysis AI, Uncover Artifact mappings). O assistente escolhe a ferramenta; não é preciso citá-la no prompt."],
            ["Limites desta versão", "Todas as ferramentas são só de leitura: não criam, alteram nem excluem registros. A anotação <code>readOnlyHint</code> de cada ferramenta aparece no MCP Server Console. A Diagram change analysis só aparece com o plugin Enterprise Modeling and Visualization instalado."],
            ["Acesso", "Para consultar: <code>sn_mcp_server.viewer</code> mais <code>sn_apm.apm_read</code> ou <code>sn_apm.apm_user</code>. Para conectar o servidor: <code>sn_mcp_server.admin</code> ou <code>admin</code>."],
            ["Por que importa", "A Uncover Related Entities segue cadeias de dependência de até dez níveis a partir de um CI. As ferramentas também acham lacunas: aplicações sem serviço, capacidades sem aplicação e entidades sem artefato. Quando falta dado (custo, por exemplo), o assistente diz o que não conseguiu calcular."]
          ],
          suggestion: "Antes de levar ao comitê de arquitetura, comece pelas lacunas: pergunte quais aplicações não têm capacidade mapeada, serviço relacionado ou artefato. Corrigir isso melhora todas as respostas seguintes. Crie um grupo com os papéis de leitura só para quem vai usar o assistente.",
          howto: [
            { featured: true, title: "conectar o EA MCP server a um assistente de IA", release: "Brazil",
              basis: "Procedimentos \"Connect the EA MCP server to an AI assistant\" e \"Access Enterprise Architecture data using MCP tools\" da documentação oficial.",
              prereqs: ["App MCP for Enterprise Architecture (<code>sn_ea_mcp_server</code>) instalado (veja a edição nº 1).", "Role <code>sn_mcp_server.admin</code> ou <code>admin</code> para conectar.", "Usuário de consulta com <code>sn_mcp_server.viewer</code> e <code>sn_apm.apm_read</code> ou <code>sn_apm.apm_user</code>."],
              path: "All &gt; MCP Server Console",
              steps: [
                "Vá em All &gt; MCP Server Console e confirme que o <strong>EA MCP Server</strong> está ativo.",
                "Em <strong>Tools</strong>, confirme que as ferramentas do MCP for EA estão ativas. Abra uma ferramenta e veja o campo <strong>Annotations</strong> (<code>readOnlyHint</code> indica que ela só lê dados).",
                "No assistente de IA, configure a conexão seguindo o procedimento da plataforma \"Connecting to an MCP server from an MCP client\".",
                "Use a URL do servidor <code>https://&lt;instância&gt;.service-now.com/sncapps/mcp-server/mcp/sn_ea_mcp_server_ea_mcp_server</code> e o método <code>npx mcp-remote</code> com autenticação por Bearer token.",
                "No Claude Desktop, crie no arquivo de configuração de MCP uma entrada com a chave <code>sn-gen-ai-ea</code> e <code>command</code> igual a <code>npx</code>.",
                "Teste com um prompt como \"Show me the business applications that support the Finance capability\" e continue a conversa com outras perguntas."
              ],
              note: "<em>Sugestão:</em> as respostas refletem os dados da instância. Teste com um usuário que tenha só os papéis de leitura, para confirmar o que ele enxerga.",
              docUrl: D + "application-portfolio-management/connect-ea-mcp-server-to-ai-assistant.html" }
          ],
          sources: [
            { title: "Introducing MCP for Enterprise Architecture", url: "https://www.servicenow.com/community/enterprise-architecture-articles/introducing-mcp-for-enterprise-architecture/ta-p/3626452", note: "Community · funcionária da ServiceNow" },
            { title: "Connect the EA MCP server to an AI assistant", url: D + "application-portfolio-management/connect-ea-mcp-server-to-ai-assistant.html", note: "docs oficiais" },
            { title: "Access Enterprise Architecture data using MCP tools", url: D + "application-portfolio-management/access-ea-data-using-mcp-tools.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Upgrade"],
          kicker: "Enterprise Architecture Workspace · Store 10.1.5",
          title: "EA Workspace 10.1.5 corrige TRM, artefatos e certificação de dados",
          rows: [
            ["O que mudou", "A versão 10.1.5 (novembro de 2026) do Enterprise Architecture Workspace traz três correções: a linha do tempo de ciclo de vida do Technology Reference Model (TRM) não mostra mais barras cinza em linhas que só agrupam registros, como títulos de modelo de hardware; registros de artefato arquitetural não abrem mais em branco quando o campo Type não está no formulário; e os títulos de etapa do modal de certificação de dados não se sobrepõem mais em idiomas fora do inglês."],
            ["Por que importa", "A última correção afeta quem usa a instância em português. Quem personalizou o formulário de artefato e tirou o campo Type também é atingido."]
          ],
          suggestion: "Se os arquitetos relataram artefatos abrindo em branco ou o modal de certificação desalinhado em português, atualize o app pela Store. Confira na ficha da Store a compatibilidade com a família da instância.",
          sources: [
            { title: "Enterprise Architecture Workspace release notes (Store)", url: D + "store-release-notes/store-itbm-rn-enterprise-architecture-workspace.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "As release notes da família Brazil de Enterprise Architecture não mudaram desde a edição nº 1 (ainda no Patch 1). Nas versões da Store, só o EA Workspace trouxe versão nova no período; ServiceNow Otto for EA (7.6.1), MCP for EA (2.0.2), Enterprise Architecture Prime e Advanced e Impact Value Management - APM seguem nas versões já cobertas ou anteriores. Sem eventos oficiais do escopo para a agenda."
    },
    {
      id: 1,
      date: "2026-11-13",
      period: "release Brazil até o Patch 1 (edição de estreia)",
      summary: [
        { tag: "MCP", module: "secops", html: "<strong>MCP for Enterprise Architecture (GA):</strong> consulte aplicações, capacidades, relações e racionalização pelo assistente de IA." },
        { tag: "IA", module: "secops", html: "<strong>Agente de consulta de EA</strong> agora responde o impacto de um CI de infraestrutura nas aplicações e capacidades de negócio." },
        { tag: "ação", module: "warn", html: "<strong>Sistemas de IA x aplicações de negócio:</strong> novo plugin no AI Control Tower e um job de migração para quem usava a integração antes da versão 10.1.3." }
      ],
      items: [
        {
          module: "secops", subs: ["MCP", "IA (Otto)"],
          kicker: "Enterprise Architecture · Brazil Patch 1",
          title: "MCP for Enterprise Architecture disponível para todos",
          rows: [
            ["O que mudou", "Consulte insights de aplicações de negócio, mapeamento de capacidades, relações de arquitetura e dados de racionalização a partir do assistente de IA, sem abrir a instância. O app é o MCP for Enterprise Architecture (<code>sn_ea_mcp_server</code>)."],
            ["Por que importa", "Arquitetos e líderes de TI conseguem perguntas rápidas (\"quais aplicações suportam a capacidade X?\") sem navegar pelo workspace."]
          ],
          suggestion: "Monte com os arquitetos uma lista de perguntas frequentes e teste no assistente. A doc oficial tem uma página de exemplos de prompts que ajuda a começar.",
          howto: [
            { featured: true, title: "instalar e ativar o MCP for Enterprise Architecture", release: "Brazil Patch 1",
              basis: "Procedimento \"Install MCP for Enterprise Architecture\" da documentação oficial.",
              prereqs: ["Role <code>admin</code>.", "Plugins MCP Server (<code>com.sn_mcp_server</code>) e ServiceNow Otto for Enterprise Architecture (<code>com.sn.ea.gen.ai</code>) instalados.", "Entitlement do app (confira na ficha da Store as dependências e a compatibilidade)."],
              path: "All &gt; MCP Server Console",
              steps: ["Instale o app <strong>MCP for Enterprise Architecture</strong> pela ServiceNow Store.", "Vá em All &gt; MCP Server Console.", "Ative o servidor <strong>MCP for Enterprise Architecture</strong>.", "Conecte o assistente de IA ao servidor."],
              note: "<em>Sugestão:</em> se a empresa usa o AI Control Tower, defina uma política de acesso para o cliente MCP antes de liberar, limitando às ferramentas de consulta.",
              docUrl: D + "application-portfolio-management/install-mcp-for-ea.html" }
          ],
          sources: [
            { title: "Enterprise Architecture release notes · Brazil", url: RN + "enterprise-architecture-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["IA (Otto)", "Impacto"],
          kicker: "Enterprise Architecture · Brazil Patch 1",
          title: "Agente de consulta de EA analisa impacto de infraestrutura",
          rows: [
            ["O que mudou", "Pergunte ao <strong>Enterprise Architecture query agent</strong> qual o impacto de um CI de infraestrutura (banco de dados, instância de banco, servidor ou storage). Ele segue as relações do CMDB até os application services, aplicações de negócio e capacidades que dependem dele. Também responde de qual infraestrutura uma aplicação depende."],
            ["Também nesta versão", "A skill de <strong>Business application insights</strong> do Otto pode ser disparada automaticamente ao abrir a aplicação ou só quando o usuário pede (aba Define trigger no AI Admin Hub)."]
          ],
          suggestion: "Ótimo para janelas de mudança de infraestrutura: antes de desligar um servidor ou migrar um banco, pergunte ao agente quais capacidades de negócio são afetadas. A qualidade da resposta depende das relações do CMDB estarem corretas.",
          sources: [
            { title: "Enterprise Architecture release notes · Brazil", url: RN + "enterprise-architecture-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Governança de IA", "Upgrade"], alert: true,
          kicker: "Enterprise Architecture for AICT · Brazil Patch 1",
          title: "Sistemas de IA ligados a aplicações de negócio, mesmo sem o EA Workspace",
          rows: [
            ["O que mudou", "O novo plugin <strong>Enterprise Architecture for AICT</strong> associa sistemas de IA a aplicações de negócio no AI Control Tower, mesmo sem usar o Enterprise Architecture Workspace. Ele tem modelo de dados próprio e é instalado como dependência do AI Control Tower Core (<code>app-ai-governance</code>). Uma aba Business portfolio no AI Control Tower mostra a adoção de IA no portfólio de aplicações."],
            ["Ação no upgrade", "Quem ativou a integração com o AI Control Tower numa versão do EA Workspace anterior à <strong>10.1.3</strong> deve rodar o job <strong>Migrate BA Product Model Map from EA Workspace</strong> depois do upgrade, para levar as associações existentes ao novo modelo de dados. A doc pede para revisar as considerações de instalação e upgrade do plugin antes."]
          ],
          suggestion: "A aba Business portfolio responde uma pergunta que a governança de IA costuma ter: quais aplicações de negócio já usam IA. Inclua o job de migração no checklist do upgrade se a integração foi ativada antes da 10.1.3.",
          sources: [
            { title: "Enterprise Architecture release notes · Brazil", url: RN + "enterprise-architecture-rn.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "Edição de estreia montada a partir das release notes oficiais de Enterprise Architecture (antigo Application Portfolio Management) da família Brazil. O guia de integrações deste módulo entra numa próxima versão."
    }
  ],
  events: [
    { date: "2027-03-18", module: "secops", title: "2027 March EA Vision Series", detail: "Visão de produto e roadmap de Enterprise Architecture, caso de cliente e perguntas ao vivo. Sessão Americas/EMEA às 8h PT (12h de Brasília). Há sessões para ANZ e Ásia em 19 de março.", url: "https://www.servicenow.com/community/enterprise-architecture-articles/register-today-2027-march-ea-vision-series-roadmap-customer/ta-p/3626612" }
  ]
};
