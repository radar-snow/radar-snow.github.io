/* Radar SPM — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
var D = "https://www.servicenow.com/docs/r/";
window.RADAR = {
  editions: [
    {
      id: 3,
      date: "2026-12-24",
      period: "10/12 a 24/12/2026",
      summary: [
        { tag: "upgrade", module: "warn", html: "<strong>IA desligada por padrão:</strong> desde a versão de dezembro/2026, skills e agentes de IA dos apps de SPM vêm OFF. O que já está em uso continua ligado." },
        { tag: "demandas", module: "secops", html: "<strong>MCP for SPM 1.8.0:</strong> criar, atualizar e consultar demandas conversando com um assistente de IA, com checagem de demandas parecidas." },
        { tag: "CWM", module: "warn", html: "<strong>Story points de sprint:</strong> scrum tasks não entram mais na soma. Sprints antigos só são corrigidos com um job manual." },
        { tag: "agile", module: "secops", html: "<strong>EAP:</strong> substates e limites de WIP mostram onde o trabalho está parado no Planning board." }
      ],
      items: [
        {
          module: "secops", subs: ["IA (Otto)", "Portfolio Planning", "PPM", "Recursos", "Agile"],
          kicker: "Release de dezembro/2026 · vários apps de SPM",
          title: "Skills de IA do SPM passam a vir desligadas por padrão",
          rows: [
            ["O que mudou", "As release notes dizem que, a partir da versão de dezembro/2026, muitos ativos de IA (skills de IA generativa, AI agents, agentic workflows e AI specialists) ficam <strong>OFF por padrão</strong>. Os que você usa ativamente <strong>continuam ON</strong> depois do upgrade."],
            ["Onde vale", "<ul><li><strong>Portfolio Planning 8.20.0:</strong> skills do Next Experience for Demand Management.</li><li><strong>Strategic Planning 4.20.1:</strong> demandas, product feedback e Enterprise Agile Planning (EAP).</li><li><strong>Project Workspace 7.8.0:</strong> skills do workspace.</li><li><strong>Resource Management Workspace 15.11.10</strong> (número como está na release note; a anterior é 5.11.1): skills do Resource finder.</li><li><strong>Collaborative Work Management 11.0.2:</strong> as nove skills de IA generativa.</li></ul>"],
            ["Onde ligar", "Skills: <strong>AI Admin Hub</strong>. AI agents, agentic workflows e AI specialists: <strong>AI Agent Studio</strong>."],
            ["Também na 7.8.0", "A home do Project Workspace ganhou o seletor <strong>Select a layout</strong>, com as visões List e Gallery. Ele substitui os ícones de grade e lista."]
          ],
          suggestion: "Antes do upgrade, liste as skills de SPM ativas e quem usa cada uma. Depois, confira a lista no AI Admin Hub. Em instância nova ou em skill nunca usada, inclua a ativação no plano de implantação: sem ela, o usuário procura o recurso na tela e não encontra.",
          howto: [
            { featured: true, title: "ativar uma skill de IA do SPM no AI Admin Hub", release: "Brazil · Enterprise Agile Planning",
              basis: "Procedimento \"Activate ServiceNow Otto skills for EAP\" da documentação oficial, atualizado em 14/12/2026.",
              prereqs: ["ServiceNow Otto for Strategic Portfolio Management instalado.", "Role <code>sn_nowassist_admin.nsa_admin</code> ou <code>admin</code>."],
              path: "Admin &gt; AI Admin Hub &gt; AI Skills &gt; Technology &gt; SPM",
              steps: ["Vá em <strong>Admin &gt; AI Admin Hub</strong> e selecione <strong>AI Skills</strong>.", "No painel de navegação, selecione <strong>Technology &gt; SPM</strong>.", "No card da skill, selecione <strong>Activate</strong>.", "Revise os campos de entrada. Use <strong>Save and continue</strong> para avançar em cada etapa.", "Defina o gatilho: <strong>Automatic</strong> (sem ação do usuário) ou <strong>User trigger</strong>.", "Defina e revise os acessos dos usuários.", "Escolha onde a skill aparece (ex.: <strong>In-product desktop</strong>) e, ao lado do botão Display, as roles que podem usá-la.", "Revise a configuração e selecione <strong>Activate</strong>."],
              note: "As etapas variam por skill, e algumas podem não aparecer. O agentic workflow Create stories não é uma skill: ele é ativado no AI Agent Studio.",
              docUrl: D + "it-business-management/enterprise-agile-planning/activate-ai-skills-eap.html" }
          ],
          sources: [
            { title: "Portfolio Planning release notes", url: RN + "portfolio-planning-rn.html", note: "docs oficiais, versão 8.20.0" },
            { title: "Strategic Planning release notes", url: RN + "strategic-planning-rn.html", note: "docs oficiais, versão 4.20.1" },
            { title: "Project Workspace release notes", url: RN + "spm-project-workspace-rn.html", note: "docs oficiais, versão 7.8.0" },
            { title: "Resource Management Workspace release notes", url: RN + "resource-management-workspace-rn.html", note: "docs oficiais, versão 15.11.10" },
            { title: "Collaborative Work Management (CWM) release notes", url: RN + "spm-cwm-rn.html", note: "docs oficiais, versão 11.0.2" },
            { title: "Activate ServiceNow Otto skills for EAP", url: D + "it-business-management/enterprise-agile-planning/activate-ai-skills-eap.html", note: "docs oficiais, atualizado em 14/12/2026" }
          ]
        },
        {
          module: "secops", subs: ["Demandas", "IA (Otto)"],
          kicker: "MCP for Strategic Portfolio Management · versão 1.8.0",
          title: "Criar e acompanhar demandas conversando com um assistente de IA",
          rows: [
            ["O que mudou", "O servidor MCP de SPM ganhou ferramentas de demanda. O usuário descreve a ideia no chat ou compartilha um documento. O assistente preenche os campos, mostra uma prévia e, após a confirmação, cria a demanda em <strong>Draft</strong>, com número e link."],
            ["Ferramentas", "<ul><li><strong>Get Demands:</strong> busca por número, texto, demandas próprias ou campos (não busca por data).</li><li><strong>Get Similar Demands:</strong> procura demandas parecidas, sem mostrar nota de similaridade.</li><li><strong>Get Demand Work Notes and Comments:</strong> lê comentários e, com acesso, work notes.</li><li><strong>Create Demand:</strong> só o título é obrigatório.</li><li><strong>Update Demand:</strong> altera campos, com prévia antes de salvar.</li></ul>"],
            ["Acesso", "<strong>Qualquer usuário</strong> pode usar o Create Demand. As outras ferramentas de demanda exigem no mínimo <code>it_demand_user</code>. O assistente só mostra e altera demandas a que o usuário tem acesso."],
            ["Limites", "<ul><li>A demanda não passa pelo formulário do Service Catalog: as <strong>notificações e o roteamento dele não rodam</strong>. As business rules de demanda continuam valendo.</li><li>O assistente não anexa arquivos, não muda o estado da demanda e não atualiza demandas em Rejected ou Completed.</li></ul>"]
          ],
          suggestion: "Serve bem para quem já escreve a ideia em um documento e desiste no formulário. Antes de liberar, resolva dois pontos: quem faz a triagem das demandas em Draft que chegam sem o roteamento do catálogo, e se o Create Demand deve mesmo ficar aberto a todos.",
          sources: [
            { title: "MCP for Strategic Portfolio Management release notes", url: RN + "mcp-for-spm-rn.html", note: "docs oficiais, versão 1.8.0" },
            { title: "Conversational demand management using MCP for SPM", url: D + "it-business-management/strategic-planning/conversational-demand-creation-mcp.html", note: "docs oficiais, atualizado em 07/12/2026" },
            { title: "Raising and tracking a demand with an AI assistant", url: D + "it-business-management/strategic-planning/raising-tracking-demand-ai-assistant.html", note: "docs oficiais, atualizado em 07/12/2026" },
            { title: "Components installed with MCP for SPM", url: D + "it-business-management/installed-with-mcp-for-spm.html", note: "docs oficiais, roles por ferramenta" }
          ]
        },
        {
          module: "secops", subs: ["Agile"],
          kicker: "Collaborative Work Management · job pós-upgrade",
          title: "Sprints do CWM: scrum tasks saem da soma de story points",
          rows: [
            ["O que mudou", "Antes, os pontos das scrum tasks eram somados aos da story nos campos <strong>Estimated story points</strong> e <strong>Actual story points</strong> do sprint. Agora não são mais. Sprints anteriores ao upgrade mantêm o total antigo até você rodar o job <strong>Recalculate story point excluding scrum task</strong>."],
            ["O que o job corrige", "<ul><li>Sprints em Planning: o Estimated story points.</li><li>Sprints em Current ou Completed: o Actual story points.</li><li>O estimado de sprints já iniciados ou concluídos <strong>não muda</strong>, porque o valor comprometido no início não pode ser reconstruído.</li></ul>"]
          ],
          suggestion: "Se os times pontuam scrum tasks, avise antes de rodar: o realizado de sprints antigos pode cair, e o estimado não. Guarde os números atuais para explicar a diferença em comparações de velocity.",
          howto: [
            { title: "recalcular os story points dos sprints do CWM", release: "Brazil · Collaborative Work Management",
              basis: "Procedimento do job \"Recalculate story point excluding scrum task\" da documentação oficial, atualizado em 10/12/2026.",
              prereqs: ["Role <code>admin</code>.", "Collaborative Work Management já atualizado."],
              path: "All &gt; System Definition &gt; Scheduled Jobs",
              steps: ["Vá em <strong>All &gt; System Definition &gt; Scheduled Jobs</strong>.", "Filtre pelo campo Name e abra <strong>Recalculate story point excluding scrum task</strong>.", "Na mensagem sobre o escopo da aplicação, selecione a opção para editar o registro em Collaborative Work Management.", "Marque <strong>Active</strong>.", "Selecione <strong>Execute Now</strong>. O job roda uma vez."],
              note: "O job vem inativo e pode ser executado mais de uma vez. O system log registra quantos sprints foram processados e atualizados.",
              docUrl: D + "it-business-management/collaborative-work-management/cwm-recalculate-sprint-story-points-job.html" }
          ],
          sources: [
            { title: "Recalculate story point excluding scrum task (CWM)", url: D + "it-business-management/collaborative-work-management/cwm-recalculate-sprint-story-points-job.html", note: "docs oficiais, atualizado em 10/12/2026" }
          ]
        },
        {
          module: "secops", subs: ["Agile"],
          kicker: "Enterprise Agile Planning · Strategic Planning 4.20.0",
          title: "Substates e limites de WIP no Planning board",
          rows: [
            ["O que é", "<ul><li><strong>Substates:</strong> cada time divide um estado da story em etapas próprias (ex.: Code review dentro de Work in progress). O board mostra uma lane por substate. O estado da story continua o mesmo para todos os times.</li><li><strong>Limites de WIP:</strong> a lane mostra a contagem e o limite (ex.: 3/5). Fica âmbar no limite e vermelha acima dele. O limite nunca bloqueia a movimentação.</li></ul>"],
            ["Quem configura", "O scrum master, em <strong>Team Settings</strong>: aba <strong>Substates</strong> e aba <strong>Kanban WIP limits</strong>. Cada time define os seus."],
            ["Contexto", "O recurso é da versão 4.20.0, já citada na edição nº 1 pelo calendário fiscal. Entra agora porque não tinha sido coberto; a página de substates foi atualizada em 14/12."]
          ],
          suggestion: "Comece pela etapa em que o trabalho mais espera, em geral revisão ou homologação. Um substate e um limite de WIP já mostram a fila na daily, sem mudar os estados que alimentam os relatórios.",
          sources: [
            { title: "Strategic Planning release notes", url: RN + "strategic-planning-rn.html", note: "docs oficiais, versão 4.20.0" },
            { title: "Substates in EAP", url: D + "it-business-management/enterprise-agile-planning/substates-in-eap.html", note: "docs oficiais, atualizado em 14/12/2026" }
          ]
        }
      ],
      notes: "A versão de dezembro/2026 trouxe release notes novas para Portfolio Planning, Strategic Planning, Project Workspace, Resource Management Workspace, CWM e MCP for SPM. Não havia versão de dezembro nas páginas de PPM, Goal Framework for SPM, Enterprise-Wide Deployment e Export to PowerPoint. A listagem de artigos de SPM na Community não pôde ser aberta nesta edição, então pode haver posts recentes não cobertos."
    },
    {
      id: 2,
      date: "2026-12-10",
      period: "14/11 a 10/12/2026",
      summary: [
        { tag: "IA", module: "secops", html: "<strong>Status report com IA no Project Workspace:</strong> o ServiceNow Otto prevê a saúde do projeto (cronograma, custo, recursos e escopo) e escreve o resumo executivo." },
        { tag: "IA", module: "secops", html: "<strong>Quem decide o vermelho:</strong> o LLM compara os achados com critérios RAG escritos pelo administrador. Mesmos dados, critérios diferentes, resultado diferente." },
        { tag: "agenda", module: "secops", html: "<strong>SPM Vision Series 2027</strong> em 11 de março (Américas/EMEA, ao vivo): roadmap de SPM e CWM com o time de produto." },
        { tag: "release notes", module: "secops", html: "Sem versões novas dos apps de SPM nas release notes oficiais no período." }
      ],
      items: [
        {
          module: "secops", subs: ["PPM", "IA (Otto)"],
          kicker: "Project Workspace · ServiceNow Otto · release Brazil",
          title: "Status report de projeto gerado por IA: como a saúde é calculada",
          rows: [
            ["O que é", "No Project Workspace, o gerente de projeto gera um status report em que a IA preenche a saúde geral e a de cada dimensão (schedule, cost, resources, scope), um resumo executivo e a justificativa de cada previsão, a partir dos dados semanais do projeto. Ao publicar, a análise sobe para a nova coluna <strong>Project health analysis</strong> na lista de projetos. Um status report comum (sem IA) limpa essa coluna."],
            ["Como a IA decide", "Segundo artigos de funcionários da ServiceNow na Community: cada dimensão roda tópicos de análise que leem tarefas, planos de custo, alocações e riscos, e geram achados com severidade. O LLM recebe esses achados junto com os <strong>critérios RAG</strong> (texto livre) escritos pelo administrador e devolve Red, Amber ou Green. A janela padrão é semanal: de 7 dias antes a 7 dias depois de hoje, de segunda a domingo."],
            ["Métricas padrão", "Uma por dimensão vem selecionada: <strong>Schedule Variance</strong>, <strong>Cost Variance Issues</strong>, <strong>Resource Overallocation</strong> e <strong>Open Risks</strong>. No Schedule Variance, as faixas são Minor (7 a 13 dias de atraso sobre a baseline), Moderate (14 a 29) e Critical (30 ou mais). O administrador pode trocar as métricas e ajustar tópicos por projeto."],
            ["Template", "O relatório pode partir de um template. Para mostrar os campos gerados pela IA no documento, o template precisa de dynamic tokens; sem eles, só o resumo executivo aparece. O template padrão é definido na propriedade <code>sn_pw.ai_project_status_report_default_templateId</code>."]
          ],
          suggestion: "Antes de liberar para os gerentes de projeto, escreva os critérios RAG com o PMO, no mesmo texto que vocês já usam para classificar status (ex.: \"Red se o atraso for Critical ou mais de 30% das tarefas estiverem vencidas\"). Sem isso, cada projeto vira uma interpretação do LLM. Rode algumas semanas em paralelo com o status manual e compare.",
          howto: [
            { featured: true, title: "gerar um status report de projeto com IA", release: "Brazil · Project Workspace",
              basis: "Procedimento \"Generate a project status report using ServiceNow Otto\" da documentação oficial.",
              prereqs: ["Role <code>it_project_manager</code>.", "Project Workspace instalado.", "Opcional: template com dynamic tokens, para os campos da IA aparecerem no documento."],
              path: "Project Workspace &gt; projeto &gt; Status Reports",
              steps: ["Abra um projeto pela home do Project Workspace.", "Abra a página de status reports do projeto selecionando <strong>Status Reports</strong> na lista.", "Na seção Pages, selecione <strong>Generate status report</strong>. Para usar um template, escolha <strong>Generate from template</strong>; sem template, vale o padrão definido pelo admin.", "Revise os campos gerados: saúde geral prevista, saúde por dimensão, resumo executivo e as análises que justificam cada previsão.", "Edite o que for preciso.", "Selecione <strong>Submit</strong> e, se quiser, confira o relatório enviado."],
              note: "Ao publicar um status report com IA, a análise de saúde aparece na coluna Project health analysis da lista do Project Workspace.",
              docUrl: D + "it-business-management/project-workspace/generate-ai-project-status-report.html" }
          ],
          sources: [
            { title: "Generate a project status report using ServiceNow Otto", url: D + "it-business-management/project-workspace/generate-ai-project-status-report.html", note: "docs oficiais" },
            { title: "How AI-Generated Project Status Report Works in Otto for SPM", url: "https://www.servicenow.com/community/spm-articles/how-ai-generated-project-status-report-works-in-otto-for-spm/ta-p/3624305", note: "Community, funcionário ServiceNow" },
            { title: "How Each Health Metric Is Calculated in AI Status Reports in Project Workspace", url: "https://www.servicenow.com/community/spm-articles/how-each-health-metric-is-calculated-in-ai-status-reports-in/ta-p/3624328", note: "Community, funcionário ServiceNow" }
          ]
        }
      ],
      notes: "Semana de poucas novidades: as release notes de SPM (PPM, Portfolio Planning, Strategic Planning, Goal Framework, Resource Management Workspace, MCP for SPM, CWM, Export to PowerPoint e demais apps da família) não mudaram desde a edição nº 1. O destaque veio de artigos técnicos de funcionários da ServiceNow na Community. A agenda ganhou a SPM Vision Series de março/2027 e a série semanal de Office Hours de Resource Management."
    },
    {
      id: 1,
      date: "2026-11-13",
      period: "release Brazil e versões da Store até nov/2026 (edição de estreia)",
      summary: [
        { tag: "PPM", module: "secops", html: "<strong>Portfolio Insights com IA:</strong> novos cards de estouro de orçamento e de variação de custo, com causa raiz e próximos passos sugeridos." },
        { tag: "demandas", module: "secops", html: "<strong>Portfolio Planning 8.19:</strong> partição de demandas por área (Enterprise-Wide Deployment) e smart assessments na triagem de demandas." },
        { tag: "ação", module: "warn", html: "<strong>Metas com calendário fiscal</strong> (4-4-5, 13 períodos...). Trocar o calendário pode deixar targets \"stale\" e travados." },
        { tag: "IA", module: "secops", html: "<strong>MCP for SPM:</strong> assistentes de IA consultam dados de SPM em linguagem natural, agora com acesso às ferramentas por papel." }
      ],
      items: [
        {
          module: "secops", subs: ["PPM", "IA (Otto)"],
          kicker: "Project Portfolio Management · Brazil Early Availability",
          title: "Cards de estouro de orçamento e variação de custo no Portfolio Insights",
          rows: [
            ["O que mudou", "<ul><li><strong>Budget Overrun:</strong> compara a previsão do ano fiscal de cada item do plano com o orçamento aprovado e marca os que vão estourar, com análise de causa raiz por tipo de custo (taxas, esforço acima do previsto, câmbio) e ações sugeridas, como refazer a previsão com finanças ou abrir controle de mudança.</li><li><strong>Cost Variance:</strong> marca planos de custo cujo gasto real está acima ou abaixo do planejado no período, além de um limite configurável, com causas agrupadas e próximos passos.</li><li>A skill de <strong>resumo de demandas</strong> pode ser copiada e personalizada (campos, entidades relacionadas e prompt). Só uma versão fica ativa por vez.</li><li>Demandas também podem ser criadas e acompanhadas pelo Employee Slate.</li></ul>"],
            ["Por que importa", "Desvio de orçamento costuma aparecer só no fechamento. Os cards trazem o alerta e a explicação para dentro do portfólio, durante o ano."]
          ],
          suggestion: "Use o card de Budget Overrun como pauta fixa da reunião mensal de portfólio: a lista de itens marcados, com a causa raiz, já é a agenda. Defina com o PMO o limite de variação antes de ligar o Cost Variance, para não gerar alertas demais.",
          sources: [
            { title: "Project Portfolio Management release notes · Brazil", url: RN + "spm-ppm-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Demandas", "Portfolio Planning"],
          kicker: "Portfolio Planning · versão 8.19.0",
          title: "Demandas particionadas por área e smart assessments na triagem",
          rows: [
            ["O que mudou", "<ul><li><strong>Enterprise-Wide Deployment para demandas:</strong> particiona as demandas por qualquer critério (departamento, unidade de negócio). Cada usuário vê só as demandas, listas, buscas e dashboards das partições permitidas ao seu papel. Inclui \"demand experiences\" (formulário, módulos e atributos por tipo de demanda) e um dashboard por partição.</li><li><strong>Smart assessments para demandas:</strong> disparados quando a demanda vai para Screening, controlados pela propriedade <code>sn_align_ws.enable_smart_assessments</code>. O formulário ficou mais simples e aceita perguntas de texto.</li><li>A exportação do roadmap para PowerPoint passou a aceitar um intervalo de 3 anos.</li></ul>"],
            ["Por que importa", "Empresas com várias áreas usando o mesmo SPM costumam esbarrar em visibilidade: cada diretoria quer ver só o próprio funil de demandas."]
          ],
          suggestion: "Se cada diretoria tem seu processo de demanda, as \"demand experiences\" permitem formulários diferentes sem criar tabelas novas. Antes de particionar, defina com o PMO quem precisa ver todas as partições (governança, finanças).",
          sources: [
            { title: "Portfolio Planning release notes", url: RN + "portfolio-planning-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Metas e estratégia"], alert: true,
          kicker: "Strategic Planning 4.20.0 · Goal Framework for SPM 2.13.0",
          title: "Metas e targets com calendário fiscal",
          rows: [
            ["O que mudou", "Targets, desdobramentos, datas de check-in e lembretes passam a seguir calendários fiscais: Standard, 13 períodos, 4-4-5, 4-5-4 e 5-4-4. O modo é definido para toda a instância na propriedade <code>sn_gfa.calendar_type</code> (<code>gregorian</code>, o padrão, ou <code>fiscal</code>), separada da antiga <code>sn_gf.goal_calendar_type</code>."],
            ["Atenção", "Trocar o calendário pode deixar <strong>\"stale\"</strong> os targets que têm desdobramentos, e eles ficam travados até serem recuperados: rodando o job de reset ou duplicando o target (a cópia não leva comentários, work notes nem histórico). O target também não salva se o calendário fiscal tiver lacunas ou sobreposições no período."]
          ],
          suggestion: "Se a empresa reporta metas no calendário fiscal (comum em varejo com 4-4-5), essa é uma melhoria grande. Faça a troca num clone primeiro, veja quantos targets ficam stale e combine com os donos das metas quando migrar em produção.",
          sources: [
            { title: "Strategic Planning release notes", url: RN + "strategic-planning-rn.html", note: "docs oficiais" },
            { title: "Goal Framework for SPM release notes", url: RN + "goal-framework-for-spm-rn.html", note: "docs oficiais" },
            { title: "Fiscal calendar support for targets", url: D + "it-business-management/goal-framework/fiscal-calendar-goal-framework.html", note: "docs oficiais, atualizado em 02/11/2026" }
          ]
        },
        {
          module: "secops", subs: ["IA (Otto)", "Apps novos"],
          kicker: "MCP for Strategic Portfolio Management · versões 1.4.0 e 1.5.0",
          title: "Assistentes de IA consultando dados de SPM via MCP",
          rows: [
            ["O que é", "Um servidor MCP (app <code>com.sn.spm.mcp</code>, gerido pelo MCP Server Console) que conecta qualquer assistente de IA compatível com MCP à instância. Líderes de estratégia, PMO e gerentes de portfólio consultam dados de SPM em linguagem natural, sem abrir a ServiceNow. Exemplos de ferramentas: buscar metas por dono, departamento ou estratégia e gerar insights de metas com IA."],
            ["Novo na 1.5.0", "<strong>Acesso por papel:</strong> cada ferramenta é mapeada aos papéis de SPM exigidos, e o MCP Server Console aplica esse controle. <strong>Anotações</strong> (title, readOnlyHint, destructiveHint) informam ao assistente quais ferramentas só leem dados."]
          ],
          suggestion: "É um bom caminho para executivos que não entram na ServiceNow: perguntar ao assistente \"quais metas da minha área estão em risco?\". Comece só com ferramentas de leitura e revise as anotações no MCP Server Console antes de liberar.",
          sources: [
            { title: "MCP for Strategic Portfolio Management release notes", url: RN + "mcp-for-spm-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Recursos", "Apps novos"],
          kicker: "Resource Management Workspace 5.11.1 e apps da família SPM",
          title: "Encerrar alocação numa data exata e novos apps do SPM",
          rows: [
            ["O que mudou", "No Resource Management Workspace, a ação <strong>End Assignment</strong> encerra uma alocação de recurso numa data precisa, sem mexer no plano da tarefa. O esforço futuro sai e o heatmap mostra a disponibilidade real."],
            ["Apps na família SPM", "As release notes da Brazil listam também: Collaborative Work Management (tarefas, documentos e planejamento num só workspace), SPM Enterprise-Wide Deployment e Extended Security for Enterprise-Wide Deployment (partições e controles de acesso estendidos a APIs e fluxos agênticos) e Export to PowerPoint (relatórios de status de projeto em PowerPoint)."]
          ],
          suggestion: "O End Assignment resolve um pedido comum dos gerentes de recurso: liberar alguém que terminou antes sem \"bagunçar\" o cronograma do projeto. Vale treinar os gerentes de recurso, já que a ação fica no menu da linha da alocação.",
          howto: [
            { featured: true, title: "encerrar uma alocação de recurso numa data exata", release: "Brazil · Resource Management Workspace 5.11.1",
              basis: "Procedimento \"End a resource assignment\" da documentação oficial.",
              prereqs: ["Role <code>resource_user</code>.", "Funciona em linhas de alocação individuais: não vale para alocações filhas nem na visão de lista."],
              path: "Workspaces &gt; Resource Management Workspace &gt; Resource cards",
              steps: ["Abra o Resource Management Workspace e selecione o ícone de <strong>Resource cards</strong>. Abra o card do recurso.", "Expanda a visão do recurso e encontre a linha da alocação.", "No menu de contexto da linha, selecione <strong>End Assignment</strong>.", "Escolha a data de término. O padrão é a mais recente entre hoje, o início da alocação e o último lançamento de horas.", "Opcional: mude o status da alocação.", "Confirme para aplicar a nova data."],
              note: "Não são aceitas datas antes do início da alocação, depois do fim planejado da tarefa ou antes do último lançamento de horas. As horas já lançadas e a data de início não mudam.",
              docUrl: D + "it-business-management/resource-management/end-resource-assignment-rmw.html" }
          ],
          sources: [
            { title: "Resource Management Workspace release notes", url: RN + "resource-management-workspace-rn.html", note: "docs oficiais" },
            { title: "Strategic Portfolio Management release notes · Brazil", url: RN + "it-business-management-rn-landing.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "Edição de estreia montada a partir das release notes oficiais da família Brazil e das versões da Store dos apps de SPM. O guia de integrações deste módulo entra numa próxima versão."
    }
  ],
  events: [
    { date: "2026-11-30", module: "secops", title: "Resource Management Office Hours", detail: "Sessão semanal de perguntas com o time de Product Management de Resource Management. Segunda, 07:00 PST (12:00 em Brasília), online.", url: "https://www.servicenow.com/community/spm-events/resource-management-office-hours/ev-p/3624025" },
    { date: "2026-12-07", module: "secops", title: "Resource Management Office Hours", detail: "Sessão semanal de perguntas com o time de Product Management de Resource Management. Segunda, 07:00 PST (12:00 em Brasília), online.", url: "https://www.servicenow.com/community/spm-events/resource-management-office-hours/ev-p/3624026" },
    { date: "2026-12-14", module: "secops", title: "Resource Management Office Hours", detail: "Sessão semanal de perguntas com o time de Product Management de Resource Management. Segunda, 07:00 PST (12:00 em Brasília), online.", url: "https://www.servicenow.com/community/spm-events/resource-management-office-hours/ev-p/3624027" },
    { date: null, module: "secops", title: "Resource Management Office Hours (série semanal)", detail: "Toda segunda, 07:00 PST (12:00 em Brasília), pelo Zoom, até junho de 2027. Perguntas direto ao time de Product Management de Resource Management.", url: "https://www.servicenow.com/community/spm-articles/register-for-resource-management-weekly-office-hours/ta-p/3624032" },
    { date: "2027-03-11", module: "secops", title: "SPM Vision Series 2027 (Américas/EMEA, ao vivo)", detail: "Roadmap de SPM e CWM, caso de cliente e Q&amp;A com o time de produto. 8h PT (13h em Brasília). Sessões gravadas com Q&amp;A ao vivo para ANZ e Ásia em 12/03.", url: "https://www.servicenow.com/community/spm-articles/register-today-2027-march-spm-vision-series-roadmap-customer/ta-p/3626583" }
  ]
};
