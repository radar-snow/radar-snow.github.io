/* Radar ITAM — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions.
   Escopo: ITAM além de HAM e SAM (que têm radares próprios): Cloud Cost, EAM, Contract Management Pro, DCNAM. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
var D = "https://www.servicenow.com/docs/r/";
window.RADAR = {
  editions: [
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
  events: []
};
