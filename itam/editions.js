/* Radar ITAM — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions.
   Escopo: ITAM além de HAM e SAM (que têm radares próprios): Cloud Cost, EAM, Contract Management Pro, DCNAM. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
var D = "https://www.servicenow.com/docs/r/";
window.RADAR = {
  editions: [
    {
      id: 3,
      date: "2026-12-25",
      period: "21/12 a 25/12/2026, com versões de dezembro da Store e o AI Cost Management, que faltaram na edição nº 2",
      summary: [
        { tag: "ação", module: "warn", html: "<strong>IA desligada por padrão:</strong> as versões de dezembro de Enterprise Asset Management (11.0.2), Otto for Contract Management Pro (2.6.5) e Asset Audit Response (2.0.7) trazem muitos AI assets desativados. O que já está em uso ativo continua ligado após o upgrade."},
        { tag: "custo de IA", module: "secops", html: "<strong>AI Cost Management 2.0:</strong> passa a trazer gastos de ChatGPT Enterprise e dos serviços de IA da AWS, e dá a cada gestor a visão do gasto do próprio time." },
        { tag: "cloud", module: "secops", html: "<strong>Cloud Cost Management Infra Stack 11.1.0:</strong> só é necessária para quem usa a integração entre AI Cost Management e Cloud Cost Management." },
        { tag: "contratos", module: "secops", html: "<strong>Contract Management Pro 1.7.16:</strong> pacote de correções em assinatura (inclusive Docusign), aditivos e tarefas de revisão, além de correções de segurança." }
      ],
      items: [
        {
          module: "secops", subs: ["EAM", "Contratos", "IA (Otto)"], alert: true,
          kicker: "EAM 11.0.2 · Otto for Contract Management Pro 2.6.5 · Contract Management Pro - Prime 1.0.25 · Asset Audit Response 2.0.7",
          title: "Upgrade de dezembro: muitos AI assets passam a vir desligados",
          rows: [
            ["O que mudou", "A partir da release de dezembro de 2026, muitos AI assets (generative AI skills, AI agents, agentic workflows e AI specialists) vêm <strong>OFF por padrão</strong>. Segundo as release notes, os que você já usa ativamente continuam ON depois do upgrade."],
            ["Onde ligar", "<ul><li><strong>Generative AI skills:</strong> AI Admin Hub.</li><li><strong>AI agents, agentic workflows e AI specialists:</strong> AI Agent Studio.</li></ul>"],
            ["Por que importa", "É a mesma mudança que a edição nº 2 mostrou no Otto for Cloud Cost Management 1.2.0, agora em mais apps do módulo. Um recurso de IA que ninguém usava pode aparecer desligado depois do upgrade, e parecer defeito."]
          ],
          suggestion: "Antes do upgrade, liste em sub-produção as skills e os agents que o time usa em ativos e contratos. Depois, confira a lista item a item e ligue só o que tiver dono e caso de uso. O passo a passo para ativar uma AI skill está na edição nº 2.",
          sources: [
            { title: "Enterprise Asset Management release notes", url: RN + "enterprise-asset-management-rn.html", note: "docs oficiais, versão 11.0.2" },
            { title: "ServiceNow Otto for Contract Management Pro release notes", url: RN + "cmpro-otto-rn.html", note: "docs oficiais, versão 2.6.5" },
            { title: "Contract Management Pro - Prime (Store version history)", url: D + "store-release-notes/store-rn-esm-contract-mgmt-pro-prime.html", note: "docs oficiais, versão 1.0.25" },
            { title: "Asset Audit Response release notes", url: RN + "asset-audit-response-rn.html", note: "docs oficiais, versão 2.0.7" }
          ]
        },
        {
          module: "secops", subs: ["Cloud Cost", "Custo de IA"],
          kicker: "AI Cost Management · versão 2.0 · Cloud Cost Management Infra Stack 11.1.0",
          title: "AI Cost Management 2.0: OpenAI, AWS e gasto por time",
          rows: [
            ["O que é", "App da Store (<code>sn_itam_aicm</code>), lançado em 05/11/2026, que reúne gasto e uso de IA de vários fornecedores. A versão 1.0 cobria Anthropic Claude Enterprise e Microsoft Copilot. Segundo a ServiceNow, é vendido separado ou como parte do SAM Advanced e do SAM Prime."],
            ["O que mudou na 2.0", "<ul><li><strong>ChatGPT Enterprise:</strong> importa custo e uso. Permite limites de gasto por departamento, cost center e usuário.</li><li><strong>AWS:</strong> traz o gasto de Amazon Bedrock, Amazon SageMaker e outros serviços de IA, por service account, produto, modelo, fornecedor do modelo e região.</li><li><strong>Gasto do time:</strong> quem tem a role <code>sn_itam_aicm.user</code> vê o próprio gasto e o de quem responde a ele, pelo campo Manager do usuário. As áreas de administração ficam ocultas.</li></ul>"],
            ["Atenção", "<ul><li>O gasto de AWS só aparece para a role de AI Cost admin, não na visão do time.</li><li>Campo Manager vazio ou cadeia circular deixa gasto fora do total do time.</li><li>O <strong>Infra Stack 11.1.0</strong> (dez/2026) dá suporte à integração com o Cloud Cost Management e não traz recursos novos de CCM. Quem não usa essa integração não precisa instalar. Depois de ativado, o Infra Stack não pode ser desativado.</li></ul>"],
            ["Por que importa", "O gasto de IA costuma ficar espalhado entre assinatura, consumo e fatura de cloud. Ver tudo por time ajuda FinOps e ITAM a cobrar o dono certo antes de a fatura chegar."]
          ],
          suggestion: "Comece por um fornecedor e um limite mensal por departamento, com alerta antes do teto. Revise o campo Manager dos usuários antes de liberar a visão de time aos gestores.",
          howto: [
            { featured: true, title: "integrar o ChatGPT Enterprise ao AI Cost Management", release: "Brazil · AI Cost Management 2.0",
              basis: "Procedimento \"Add an OpenAI ChatGPT integration\" da documentação oficial.",
              prereqs: ["Role <code>ai_cost_admin</code>.", "AI Cost Management (<code>sn_itam_aicm</code>) instalado.", "API key do ChatGPT Enterprise com os escopos <code>read:chatgpt.enterprise.usage_limit</code> e <code>read:enterprise.analytics.usage</code>.", "Workspace ID da conta."],
              path: "All &gt; AI Cost Management &gt; Home",
              steps: [
                "Abra <strong>All &gt; AI Cost Management &gt; Home</strong>.",
                "No painel de navegação do app, vá em <strong>Settings &gt; Integrations</strong>.",
                "Selecione <strong>Add integration</strong> e depois <strong>ChatGPT Enterprise</strong>.",
                "Preencha <strong>Name</strong>, <strong>API key</strong> e <strong>Workspace ID</strong>.",
                "Em <strong>Import usage from</strong>, escolha o período da carga inicial. Os dados vão da data escolhida até ontem.",
                "Selecione <strong>Add</strong>. A página Integrations mostra o status da importação."
              ],
              note: "Crie uma integração para cada conta ChatGPT Enterprise. Por padrão, a carga roda todo dia às 02:00 UTC e atualiza os 31 dias anteriores. Em seguida, defina os limites de gasto (Set up an AI spend limit).",
              docUrl: "https://www.servicenow.com/docs/r/it-asset-management/asset-management/add-integration-openai.html" }
          ],
          sources: [
            { title: "AI Cost Management release notes", url: RN + "ai-cost-management-rn-static.html", note: "docs oficiais, versões 2.0 e 1.0" },
            { title: "Add an OpenAI ChatGPT integration", url: D + "it-asset-management/asset-management/add-integration-openai.html", note: "docs oficiais" },
            { title: "View your team's AI spend", url: D + "it-asset-management/asset-management/view-team-ai-spend.html", note: "docs oficiais" },
            { title: "Cloud Cost Management Infra Stack (Store version history)", url: D + "store-release-notes/store-rn-itam-cloud-cost-mgmt-infra-stack.html", note: "docs oficiais, versão 11.1.0" },
            { title: "Cloud Cost Management Infra Stack", url: D + "it-asset-management/cloud-cost-management/ccm-infra-stack.html", note: "docs oficiais" },
            { title: "Launching today: New solution tackles end-to-end AI costs and control", url: "https://www.servicenow.com/community/sam-blog/launching-today-new-solution-tackles-end-to-end-ai-costs-and/ba-p/3618473", note: "Community, funcionário da ServiceNow, 05/11/2026" }
          ]
        },
        {
          module: "secops", subs: ["Contratos"],
          kicker: "Contract Management Pro 1.7.16 · Analytics Pack 1.2.4 · dezembro/2026",
          title: "Contract Management Pro: correções em assinatura, aditivos e revisão",
          rows: [
            ["O que mudou", "<ul><li><strong>Assinatura recusada:</strong> a tarefa do signatário continua ativa, com estado Declined, e aparece na related list da solicitação.</li><li><strong>Docusign:</strong> o envio não falha mais quando o assunto do e-mail passa de 100 caracteres depois da tradução.</li><li><strong>Aditivos:</strong> o envio não mostra mais a mensagem de que não há configuração, e o nome do documento é preenchido no repositório.</li><li><strong>Revisão:</strong> revisores voltam a abrir a lista de tarefas no Contract Workspace.</li><li><strong>Segurança:</strong> a versão inclui correções, sem detalhes publicados na release note.</li></ul>"],
            ["Dashboard", "Com o Analytics Pack for Contract Management Pro 1.2.4, o Contracts Dashboard fica visível no Contract Workspace."],
            ["Por que importa", "O erro do assunto acima de 100 caracteres aparece depois da tradução, então pode afetar quem envia contratos em português."]
          ],
          suggestion: "No teste do upgrade, inclua três casos: envio pelo Docusign com assunto longo em português, recusa de um signatário e um aditivo do início à assinatura.",
          sources: [
            { title: "Contract Management Pro (Store version history)", url: D + "store-release-notes/store-rn-esm-legal-contract-mgmt-pro.html", note: "docs oficiais, versão 1.7.16" },
            { title: "Analytics Pack for Contract Management Pro (Store version history)", url: D + "store-release-notes/store-rn-esm-legal-analytics-pack-contract-mgmt-pro.html", note: "docs oficiais, versão 1.2.4" }
          ]
        }
      ],
      notes: "Correção: a edição nº 2 dizia que EAM 11.0.1 e Contract Management Pro 1.7.15 seguiam sem versões novas, mas as páginas oficiais já listam EAM 11.0.2 e Contract Management Pro 1.7.16, de dezembro. O AI Cost Management 1.0, de novembro, também não tinha entrado. A release note da versão 2.0 não informa o dia da publicação. O Data Center Network Asset Management 7.1.1 da Store (dez/2026) só atualiza dependência, sem recursos novos."
    },
    {
      id: 2,
      date: "2026-12-21",
      period: "13/11 a 21/12/2026, com complemento de Otto e MCP do Contract Management Pro",
      summary: [
        { tag: "IA", module: "warn", html: "<strong>Otto for Cloud Cost Management 1.2.0:</strong> em instalações novas, as AI skills vêm desativadas. Um admin precisa ativar antes do uso. Upgrades mantêm o que já estava ativo." },
        { tag: "contratos", module: "secops", html: "<strong>Otto for Contract Management Pro 2.5.2:</strong> a busca conversacional em documentos traz todos os resultados (antes, 10) e permite buscar dentro do documento depois da busca por metadados." },
        { tag: "MCP", module: "secops", html: "<strong>Contract Management Pro MCP Server 1.0.4:</strong> ferramentas de IA externas revisam e fazem redline de contratos usando o playbook aprovado da empresa." }
      ],
      items: [
        {
          module: "secops", subs: ["Cloud Cost", "IA (Otto)"],
          kicker: "ServiceNow Otto for Cloud Cost Management · versão 1.2.0",
          title: "AI skills desativadas por padrão em instalações novas",
          rows: [
            ["O que mudou", "A partir da 1.2.0, todas as AI skills, AI agents e AI workflows do Otto for Cloud Cost Management vêm <strong>desativados</strong> em instalações novas. Um administrador ativa só o que for usar. Quem faz upgrade de uma versão anterior mantém as ativações que já tinha."],
            ["Por que importa", "Quem instalar o app agora não vai ver o botão <strong>Summarize</strong> funcionando até ativar a skill. Vale avisar o time de FinOps para não abrir chamado achando que é defeito."]
          ],
          suggestion: "Inclua a ativação das skills no checklist de instalação do app. Ative primeiro o resumo de gastos e deixe o resto para quando houver um caso de uso claro.",
          howto: [
            { featured: true, title: "ativar uma AI skill no AI Admin Hub", release: "Brazil (procedimento geral de AI skills)",
              basis: "Procedimento \"Activate an AI skill\" da documentação oficial, citado pelas release notes do Otto for CCM 1.2.0.",
              prereqs: ["Role <code>sn_generative_ai.nsa_admin</code>.", "Otto for Cloud Cost Management (<code>com.sn_now_assist_ccm</code>) instalado pela Store."],
              path: "All &gt; AI Admin Hub &gt; Skills",
              steps: ["Abra <strong>AI Admin Hub &gt; Skills</strong> (ou a aba <strong>AI Skills</strong>, se já estiver no AI Admin Hub).", "No painel de navegação, escolha o workflow em que a skill está classificada. A lista de classificações está em Generative AI skills.", "No card da skill, selecione <strong>Activate Skill</strong> (ou <strong>Turn on</strong>, conforme o workflow).", "Ativação em um passo: ligue os locais onde a skill deve aparecer e selecione <strong>Activate</strong>.", "Se precisar de configuração detalhada, use <strong>Advanced setup</strong>: entradas, disponibilidade, acesso (ACLs e roles), local de exibição e revisão final."],
              note: "A ativação em um passo vale a partir do Brazil Patch 1 e não está disponível para skills copiadas ou customizadas. Para AI agents e AI workflows há procedimentos próprios (Activate an AI agent, Activate an AI workflow).",
              docUrl: D + "intelligent-experiences/configure-a-now-assist-skill.html" }
          ],
          sources: [
            { title: "ServiceNow Otto for Cloud Cost Management release notes", url: RN + "servicenow-otto-ccm-rn-static.html", note: "docs oficiais, versão 1.2.0" },
            { title: "Activate an AI skill", url: D + "intelligent-experiences/configure-a-now-assist-skill.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Contratos", "IA (Otto)"],
          kicker: "Otto for Contract Management Pro 2.5.2 · Contract Management Pro MCP Server 1.0.4",
          title: "Busca conversacional completa e revisão de contratos em ferramentas de IA externas",
          rows: [
            ["Otto for Contract Management Pro", "<ul><li>Busca conversacional em documentos de contrato passa a trazer <strong>todos</strong> os resultados, não só 10. O botão <strong>Show more</strong> carrega o restante.</li><li>Depois da busca por metadados, dá para fazer uma busca dentro do documento.</li><li>Na Store, o Contract Management Pro - Prime 1.0.23 (out/2026) traz essas mudanças e corrige nomes e ícones dos plugins do Otto no AI Admin Hub.</li></ul>"],
            ["MCP Server", "O Contract Management Pro MCP Server (<code>sn_cm_mcp_server</code>, pela Store) entrega a ferramentas de IA externas o <strong>Contract Analysis Playbook</strong> aprovado: termos padrão, cláusulas aprovadas e linguagem de fallback. A ferramenta usa o playbook para sugerir mudanças e fazer redline. Há playbooks separados por tipo de contrato, escolhidos automaticamente."],
            ["Por que importa", "O jurídico mantém o playbook num lugar só, dentro do Contract Management Pro, e quem revisa pode usar a ferramenta de IA que já usa no dia a dia sem fugir das posições da empresa."]
          ],
          suggestion: "Comece com um tipo de contrato de alto volume (NDA, por exemplo): escreva o playbook com as posições por cláusula e compare os redlines da IA com uma revisão manual antes de liberar para o time.",
          sources: [
            { title: "ServiceNow Otto for Contract Management Pro release notes", url: RN + "cmpro-otto-rn.html", note: "docs oficiais, versão 2.5.2" },
            { title: "Contract Management Pro MCP Server release notes", url: RN + "cmpro-mcp-srvr-rn.html", note: "docs oficiais, versão 1.0.4" },
            { title: "Contract Management Pro - Prime (Store version history)", url: D + "store-release-notes/store-rn-esm-contract-mgmt-pro-prime.html", note: "docs oficiais, versão 1.0.23" }
          ]
        }
      ],
      notes: "A única novidade publicada desde a edição nº 1 foi o Otto for Cloud Cost Management 1.2.0. Os itens de Otto e MCP Server do Contract Management Pro são da release Brazil e ficaram fora da estreia; entram aqui como complemento. Cloud Cost Management 11.0, EAM 11.0.1, Contract Management Pro 1.7.15 e DCNAM 13.0 seguem sem versões novas."
    },
    {
      id: 1,
      date: "2026-11-13",
      period: "release Brazil e versões da Store até nov/2026 (edição de estreia)",
      summary: [
        { tag: "nuvem", module: "secops", html: "<strong>Cloud Cost Management 11.0:</strong> TCO juntando custo de nuvem com hardware, licenças e mão de obra, unit economics e atribuição de custo pelo CMDB." },
        { tag: "IA", module: "secops", html: "<strong>Otto for Cloud Cost Management:</strong> resumo com IA dos gastos, principais causas e as 5 maiores recomendações de economia." },
        { tag: "contratos", module: "secops", html: "<strong>Contract Management Pro 1.7.15:</strong> pedidos de contrato avulsos, envio pelo Employee Center e fluxo de renovação." },
        { tag: "EAM", module: "secops", html: "<strong>Enterprise Asset Management 11.0:</strong> importação de modelos e ativos com IA e categorias no Service Catalog." }
      ],
      items: [
        {
          module: "secops", subs: ["Cloud Cost"],
          kicker: "Cloud Cost Management · versão 11.0.0",
          title: "Custo total (TCO), unit economics e custo de nuvem atribuído pelo CMDB",
          rows: [
            ["O que mudou", "<ul><li><strong>TCO</strong> das aplicações de negócio, somando custos de nuvem a hardware, licenças de software e mão de obra.</li><li><strong>Unit Economics:</strong> carregue dados de negócio (receita, unidades, margem) para comparar com o custo de nuvem. A visão Business Insights mostra tendências por dono de aplicação, aplicação, departamento, unidade de negócio e centro de custo.</li><li><strong>Fonte de tag category:</strong> deriva o contexto de negócio das relações do CMDB, sem marcar recurso por recurso em cada provedor.</li><li>Visões salvas e compartilháveis no Spend analytics, e um workspace reorganizado.</li></ul>"],
            ["Por que importa", "Tira o FinOps da planilha: o custo de nuvem passa a aparecer na mesma taxonomia de aplicações que a TI já mantém no CMDB."]
          ],
          suggestion: "Se o tagueamento nos provedores é inconsistente (o normal), o mapeamento pelo CMDB resolve boa parte da atribuição. Comece pelas 10 aplicações mais caras e confira se a relação aplicação x recurso no CMDB está correta.",
          howto: [
            { featured: true, title: "atribuir custo de nuvem pelo CMDB (tag category source)", release: "Cloud Cost Management 11.0",
              basis: "Procedimento \"Select a tag category source\" da documentação oficial.",
              prereqs: ["Role <code>insights_admin</code> (<code>sn_clin_core.insights_admin</code>)."],
              path: "Cloud Cost Management Workspace &gt; Operations &gt; Cost usage tags &gt; Tag category source",
              steps: ["Abra a tela <strong>Tag category source</strong> no workspace.", "No campo <strong>Tag source category</strong>, escolha <strong>CMDB-driven cloud mapping</strong> (ou Cloud provider tags, para usar as tags nativas).", "Escolha a entidade: <strong>Application service</strong>, <strong>Business application</strong> ou <strong>Custom table</strong> (filha de Application service com coluna própria para o valor da tag).", "Para Application service e Business application, a tabela vem selecionada. Para Custom table, escolha a tabela e a coluna.", "Salve a configuração."],
              note: "A fonte escolhida define como as tags são derivadas nos downloads de faturamento e como os custos são agrupados em análises, previsões e recomendações.",
              docUrl: D + "it-asset-management/cloud-cost-management/select-tag-category-source.html" }
          ],
          sources: [
            { title: "Cloud Cost Management release notes", url: RN + "cloud-cost-management-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Cloud Cost", "IA (Otto)"],
          kicker: "ServiceNow Otto for Cloud Cost Management · versão 1.0.0",
          title: "Resumo dos gastos de nuvem com IA",
          rows: [
            ["O que mudou", "O botão <strong>Summarize</strong> gera um resumo das tendências de gasto, principais causas de custo e aderência ao orçamento, conforme os filtros e agrupamentos escolhidos. Mostra a variação mês a mês, a cobertura de compromissos (reservas) e as 5 principais recomendações de redução de custo. Plugin: <code>com.sn_now_assist_ccm</code>."]
          ],
          suggestion: "Use o resumo como relatório mensal de FinOps para a gestão: filtre por unidade de negócio, gere o resumo e anexe as recomendações à pauta.",
          sources: [
            { title: "ServiceNow Otto for Cloud Cost Management release notes", url: RN + "servicenow-otto-ccm-rn-static.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Contratos"],
          kicker: "Contract Management Pro · versão 1.7.15",
          title: "Pedidos de contrato avulsos e fluxo de renovação",
          rows: [
            ["O que mudou", "<ul><li><strong>Pedidos avulsos:</strong> crie um pedido de contrato sem vínculo com requisição de compra ou sourcing, a partir do Contract Workspace, de outros workspaces ou do Employee Center (Help Center &gt; Contracts), com formulários prontos para novo contrato, aditivo e renovação.</li><li><strong>Renovação:</strong> tipo de pedido Renewal para contratos a vencer ou vencidos. Após a assinatura, nasce um novo registro ligado ao anterior, com o histórico completo da cadeia de renovações.</li><li>Quem tem o papel <code>sn_cm_core.contract_report_viewer</code> passa a ver o dashboard de contratos, com filtro por tipo de pedido.</li></ul>"]
          ],
          suggestion: "O pedido pelo Employee Center tira os contratos do e-mail: áreas de negócio pedem renovações e aditivos num formulário padrão, e o time de contratos ganha fila e histórico.",
          sources: [
            { title: "Contract Management Pro release notes", url: RN + "contract-management-pro-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["EAM", "Data center"],
          kicker: "Enterprise Asset Management 11.0 e 11.0.1 · Data Center and Network Asset Management 13.0",
          title: "EAM com importação assistida por IA e catálogo organizado",
          rows: [
            ["EAM", "A 11.0.0 trouxe importação em massa de modelos e ativos corporativos assistida por IA, templates para importação manual e instalação pelo Admin Home. A 11.0.1 permite criar <strong>categorias de catálogo corporativo</strong> no Service Catalog. O menu Product catalogs passou a se chamar Product catalog items."],
            ["Data center e rede", "O Data Center and Network Asset Management 13.0 (<code>sn_dcnam</code>) inclui os recursos de EAM e de Telecommunications Network Inventory, com release notes próprias para cada um."]
          ],
          suggestion: "A importação assistida por IA acelera a carga inicial de ativos não-TI (equipamentos, veículos, ferramentas), que costuma vir de planilhas despadronizadas.",
          sources: [
            { title: "Enterprise Asset Management release notes", url: RN + "enterprise-asset-management-rn.html", note: "docs oficiais" },
            { title: "Data Center and Network Asset Management release notes", url: RN + "data-center-and-network-asset-management-release-notes-rn.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "Edição de estreia montada a partir das release notes oficiais. HAM e SAM têm radares próprios; aqui ficam os demais produtos de IT Asset Management. O guia de integrações deste módulo entra numa próxima versão."
    }
  ],
  events: [
    { date: "2027-05-04", module: "secops", title: "Knowledge 2027 (Las Vegas)", detail: "Conferência anual da ServiceNow, de 4 a 6 de maio de 2027. Inscrição até 8 de janeiro de 2027 tem desconto de US$ 400 no passe completo.", url: "https://www.servicenow.com/events/knowledge.html" }
  ]
};
