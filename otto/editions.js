/* Radar Otto — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
window.RADAR = {
  editions: [
    {
      id: 6,
      date: "2026-12-25",
      period: "12 a 25 de dezembro de 2026",
      summary: [
        { tag: "governança", module: "secops", html: "<strong>AI Passport chegou à doc:</strong> no Brazil Patch 4, o Super Intelligence Control Tower emite um registro assinado para cada agente, com validade de 30 dias, revogação e API de verificação." },
        { tag: "upgrade", module: "warn", html: "<strong>Antes do Patch 4, revise três pontos do Control Tower:</strong> MCP servers do Arc somem até entrarem numa política, a administração sai do papel de AI steward e o uso por usuário passa a mostrar IDs em hash." },
        { tag: "release", module: "secops", html: "<strong>Brazil Patch 4 e Patch 3m saíram em 22/12.</strong> O 3m ainda traz o Control Tower, o AI Admin Center e o AI Agent Advisor de novembro, não os de dezembro." },
        { tag: "admin", module: "warn", html: "<strong>AI Admin Hub vai ser substituído pelo AI Admin Center</strong>, que ganha a versão 6.3. Os modelos Now LLM V2 têm retirada prevista para a release de dezembro, com troca pelo Gemma." },
        { tag: "tutorial", module: "secops", html: "<strong>Tutorial da semana:</strong> como emitir um AI Passport para um agente no Control Tower." }
      ],
      items: [
        {
          module: "secops", subs: ["Governança de IA"],
          kicker: "Super Intelligence Control Tower · Brazil Patch 4",
          title: "AI Passport entra no Control Tower: identidade assinada e revogável para cada agente",
          rows: [
            ["O que mudou", "<ul><li>O <strong>AI Passport</strong>, que em 01/12 só aparecia no comunicado, agora está documentado e listado como novidade do <strong>Brazil Patch 4</strong>.</li><li>É um registro assinado que diz quem é o agente, para que serve, quais modelos, tools e prompts usa e qual é a sua classificação de risco.</li><li>Vale <strong>30 dias</strong>. Um job reemite cinco dias antes do fim, ligado por padrão (<code>sn_ai_passport.scheduled.reissuance.enabled</code>).</li><li>Sistemas externos, como um gateway, consultam o passaporte, as chaves públicas e o status de revogação por API. A conta usada precisa do papel <code>sn_ai_passport.verifier</code>.</li><li>Conter um agente no Control Tower também revoga o passaporte, se houver. Ao reativar o agente, segue um pedido para restaurá-lo.</li></ul>"],
            ["Quem pode ter", "Só agente gerenciado no Control Tower, com estado Deployed, status Approved, ID de referência, responsável (managed by) e classificação de risco. Risco <em>Unacceptable</em> impede a emissão."],
            ["Limite importante", "O passaporte é uma <strong>declaração, não uma credencial</strong>: sozinho, não dá acesso a nada. E revogar o passaporte <strong>não para o agente</strong> na plataforma dele. Quem recebe a chamada precisa checar a revogação e bloquear."],
            ["Também no Patch 4", "<ul><li>O inventário passa a se atualizar sozinho por amostras de trace (sub-agentes, modelos, prompts e tools).</li><li>Descoberta via NVIDIA NeMo Relay e políticas Gate que bloqueiam tools nos dispositivos dos usuários.</li><li>Layouts de página e widgets próprios, e um assistente de configuração na Home (<strong>Complete setup</strong>).</li></ul>"],
            ["Por que importa", "Os dados que provam que um agente é confiável costumam ficar espalhados e sem assinatura. Com o passaporte, outro sistema consegue conferir esses dados antes de aceitar uma ação."]
          ],
          suggestion: "Comece por um agente que fala com sistema de terceiros, como pagamento ou folha. Complete responsável e classificação de risco no inventário, emita o passaporte em homologação e combine com o time de integração quem vai checar a revogação. Sem essa checagem do outro lado, o passaporte só documenta.",
          howto: [
            {
              featured: true,
              title: "Emitir um AI Passport para um agente",
              release: "Brazil Patch 4 (Super Intelligence Control Tower)",
              basis: "Procedimento oficial \"How to issue a passport\"",
              prereqs: ["Papel sn_ai_governance.ai_steward", "Agente já no Control Tower, gerenciado, Deployed e Approved, com ID de referência, managed by e classificação de risco preenchidos", "Classificação de risco diferente de Unacceptable"],
              path: "Super Intelligence Control Tower &gt; Inventory",
              steps: [
                "No Super Intelligence Control Tower, selecione <strong>Inventory</strong> e abra o agente.",
                "Na aba <strong>Overview</strong>, em <strong>Key details</strong>, selecione <strong>View</strong> ao lado de AI Passport. Outra opção: na página do asset, <strong>Actions &gt; Issue passport</strong>.",
                "Revise os valores: identidade, responsáveis, modelos, tools, prompts, uso e finalidade.",
                "Se algo estiver errado, edite o registro do agente no Control Tower. O rascunho do passaporte se atualiza.",
                "Selecione <strong>Issue passport</strong>. O status muda para <strong>Active</strong>, e o passaporte já pode ser consultado pela API."
              ],
              note: "O passaporte vale 30 dias. Se a opção de emitir não aparecer, o agente não cumpre alguma das condições e nenhum rascunho foi criado.",
              docUrl: "https://www.servicenow.com/docs/r/intelligent-experiences/aict-issue-an-agent-passport.html"
            }
          ],
          sources: [
            { title: "Super Intelligence Control Tower release notes (Brazil Patch 4)", url: RN + "ai-control-tower-rn.html", note: "docs oficiais" },
            { title: "AI Passport", url: "https://www.servicenow.com/docs/r/intelligent-experiences/aict-agent-passport.html", note: "docs oficiais (22/12/2026)" },
            { title: "How to issue a passport", url: "https://www.servicenow.com/docs/r/intelligent-experiences/aict-issue-an-agent-passport.html", note: "docs oficiais (procedimento)" },
            { title: "How to revoke an AI Passport", url: "https://www.servicenow.com/docs/r/intelligent-experiences/aict-revoke-an-agent-passport.html", note: "docs oficiais (procedimento)" },
            { title: "AI Passport APIs", url: "https://www.servicenow.com/docs/r/intelligent-experiences/aict-passport-apis.html", note: "docs oficiais" },
            { title: "AI agent containment using kill switch protocol manually", url: "https://www.servicenow.com/docs/r/intelligent-experiences/gov-sec-exploring-ai-agent-containment.html", note: "docs oficiais (15/12/2026)" }
          ]
        },
        {
          module: "secops", subs: ["Governança de IA"],
          alert: true,
          kicker: "Super Intelligence Control Tower · impacto de upgrade",
          title: "Três mudanças do Control Tower no Patch 4 que os usuários vão sentir depois do upgrade",
          rows: [
            ["MCP servers no Arc", "Um MCP server só fica disponível para quem está coberto por uma <strong>política do Arc</strong> que o inclua, e a política padrão não inclui nenhum. Servers adicionados antes desta release <strong>deixam de aparecer</strong> até entrarem numa política, e quem já estava conectado precisa conectar de novo. Conectores nativos, como Microsoft 365 e GitHub, não são afetados."],
            ["Papéis", "<ul><li>A administração da plataforma (descoberta, conexões Veza e de segurança, enforcement points, controles de valor e usuários) passa para o papel <code>sn_ai_governance.workspace_admin</code>. O <strong>AI steward</strong> fica com a governança: políticas, aprovações, achados de segurança e conexões de trace.</li><li>Há grupos prontos por persona, incluindo a nova <strong>AI executive</strong>, só leitura.</li><li>Para gerir os grupos pela página Users and roles, a propriedade <code>com.glide.role_management.provision.enabled</code> precisa estar em true. Ela vem false, e só o <code>security_admin</code> pode mudar.</li></ul>"],
            ["Uso por usuário", "A aba By user passa a mostrar um <strong>ID em hash</strong> no lugar do nome, mesmo onde antes apareciam nomes. O admin do Control Tower pode escolher entre hash, nomes reais ou esconder a aba, em <strong>Settings &gt; Rules and templates &gt; Templates &gt; Value controls</strong>, no item <code>user.details.display</code>."],
            ["Outros nomes", "A política <em>Explicit Block</em> agora se chama <strong>Gate</strong>. A action <em>Pull Traceloop Guardrail Spans</em> do Flow Designer foi descontinuada: aparece inativa, mas não foi apagada."],
            ["Por que importa", "Sem preparo, o upgrade pode virar chamado: ferramenta sumida no Arc, steward sem acesso às configurações e relatório de consumo sem nomes."]
          ],
          suggestion: "Antes do upgrade, liste os MCP servers usados no Arc e quem usa cada um, e deixe as políticas desenhadas. Coloque no grupo Control Tower Admin os stewards que também cuidam da plataforma. E alinhe com privacidade e RH se o relatório de uso deve ficar em hash antes de voltar a exibir nomes.",
          sources: [
            { title: "Super Intelligence Control Tower release notes (Brazil Patch 4, What's changed)", url: RN + "ai-control-tower-rn.html", note: "docs oficiais" },
            { title: "Create an MCP server for an Arc policy", url: "https://www.servicenow.com/docs/r/intelligent-experiences/gov-pol-arc-create-mcp-server.html", note: "docs oficiais (procedimento, 14/12/2026)" },
            { title: "Configuring users and roles", url: "https://www.servicenow.com/docs/r/intelligent-experiences/aict-configuring-users-and-roles.html", note: "docs oficiais" },
            { title: "Configure user identity display for usage data", url: "https://www.servicenow.com/docs/r/intelligent-experiences/md-configure-user-identity-display.html", note: "docs oficiais (procedimento)" }
          ]
        },
        {
          module: "secops", subs: ["Administração", "Agentes de IA"],
          kicker: "Brazil Patch 4 e Patch 3m · 22/12/2026",
          title: "Brazil Patch 4 e Patch 3m no mesmo dia: o que cada um traz para a IA",
          rows: [
            ["O que mudou", "<ul><li><strong>Brazil Patch 4:</strong> 461 correções (segurança no KB3240670).</li><li><strong>Brazil Patch 3m:</strong> 250 correções, mais as apps de IA (segurança no KB3242980).</li><li>Também saíram o Patch 3 Hotfix 1 (22/12) e os hotfixes W51 (17/12). Os W50 aparecem como indisponíveis.</li></ul>"],
            ["Atenção ao 3m", "A lista de apps do Patch 3m traz <strong>AI Control Tower 7.1.9, AI Admin Center 6.2.5 e AI Agent Advisor 1.5.1</strong>, todos de 05/11. As novidades de dezembro do AI Admin Center (6.3) e do Advisor (1.6) não estão nele. O ServiceNow Otto AI Agents vai na 9.2.3, de 03/12, e o Generative AI Controller na 15.3.0."],
            ["Correções de IA no Patch 4", "<ul><li><strong>PRB2088628:</strong> cliente externo com token OAuth do Okta não conseguia autenticar no ServiceNow MCP Server.</li><li><strong>PRB2142719:</strong> chamadas em streaming pelo Flow Designer falhavam de forma intermitente, com risco de falta de memória.</li><li><strong>PRB2127736:</strong> e-mail tratado pelo \"Trigger Intent to Action\" não criava o plano de execução do agente.</li><li><strong>PRB2086340:</strong> widget de agente atualizado podia ficar na versão antiga por até 24 horas no chat.</li><li><strong>PRB2096749:</strong> a busca global mostrava a faceta de uma fonte a quem não tem acesso à tabela.</li><li><strong>PRB2088930:</strong> usuários com <code>snc_read_only</code> recebiam \"page not found\" na Home do Control Tower.</li></ul>"],
            ["Por que importa", "Patch 4 e Patch 3m não são a mesma coisa com nomes diferentes. Quem escolher o 3m esperando os recursos de dezembro do Control Tower vai receber as versões de novembro."]
          ],
          suggestion: "Decida pelo que vocês precisam. Se a prioridade é AI Passport ou corrigir o MCP Server com Okta, olhe para o Patch 4 e confira as versões das apps na Store. Depois do upgrade, compare as versões instaladas com a doc antes de procurar um recurso novo.",
          sources: [
            { title: "Brazil Patch 4", url: RN + "brazil-patch-4.html", note: "docs oficiais (22/12/2026)" },
            { title: "Brazil Patch 3m (correções e versões das apps)", url: RN + "bp3m-release-notes.html", note: "docs oficiais (22/12/2026)" },
            { title: "Patches and hotfixes", url: RN + "available-versions.html", note: "docs oficiais (atualizado em 22/12/2026)" }
          ]
        },
        {
          module: "secops", subs: ["Administração", "Deprecações"],
          alert: true,
          kicker: "AI Admin Center 6.3 · AI Agent Advisor 1.6 · Now LLM Service",
          title: "AI Admin Hub a caminho da descontinuação, AI Admin Center 6.3 e a troca dos modelos Now LLM V2 pelo Gemma",
          rows: [
            ["AI Admin Hub", "A doc diz que o <strong>AI Admin Hub</strong> (<code>sn_nowassist_admin</code>) está sendo preparado para descontinuação e será substituído pelo <strong>AI Admin Center</strong>. Dá para continuar usando por tempo limitado; não há data. O workspace Next Experience do AI Admin Center também será descontinuado: a experiência nova é a Lux."],
            ["AI Admin Center 6.3", "<ul><li>Consumo de assists somado de <strong>todas as instâncias</strong> da conta.</li><li>Aba de <strong>intenções</strong> detectadas nas conversas de cada assistente.</li><li>Checagem prévia ao configurar uma análise de oportunidades e busca por ferramentas de IA de plugins ainda não instalados (também no AI Agent Advisor 1.6).</li><li>A descoberta de oportunidades de automação agora vem <strong>desligada por padrão</strong>: é preciso configurar e rodar uma análise.</li></ul>"],
            ["Modelos", "Os modelos <strong>Now LLM V2</strong> (large e small) estão fechados para desenvolvimento novo. A retirada está prevista para a <strong>release de dezembro</strong>, com substituição pelo <strong>Gemma</strong>. A página de modelos ainda não tem a seção de dezembro, então a retirada não está confirmada como concluída."],
            ["Desambiguação", "Em clientes novos do chat standard ou enhanced, <code>sn_aia.type_2_disamb</code> passa a vir <strong>high</strong>, ou seja, o assistente faz mais perguntas antes de responder. O mesmo vale para quem desinstala e reinstala o ServiceNow Otto AI Agents. No premium chat, o controle é por assistente."],
            ["Por que importa", "Custom skills e agentes que fixam o Now LLM V2 podem mudar de comportamento quando o modelo for trocado. E documentação interna baseada no AI Admin Hub vai envelhecer."]
          ],
          suggestion: "No AI Admin Hub, abra a lista de skills e veja a coluna LLM service. Separe o que usa Now LLM V2 e teste com o Gemma antes da troca, começando pelas custom skills. Em paralelo, passe a rotina de administração para o AI Admin Center na experiência Lux.",
          sources: [
            { title: "AI Admin Hub release notes", url: RN + "ai-admin-hub-rn.html", note: "docs oficiais" },
            { title: "AI Admin Center release notes (versão 6.3)", url: RN + "ai-admin-center-rn.html", note: "docs oficiais" },
            { title: "AI Agent Advisor release notes (versão 1.6)", url: RN + "ai-agent-advisor-rn.html", note: "docs oficiais" },
            { title: "Model provider updates", url: "https://www.servicenow.com/docs/r/intelligent-experiences/servicenow-large-language-model-now-llm/now-llm-model-updates.html", note: "docs oficiais (01/12/2026)" }
          ]
        },
        {
          module: "secops", subs: ["Agentes de IA"],
          kicker: "AI Agent Studio · AI Desktop Actions · dezembro/2026",
          title: "Agentes direto no painel do Otto, e AI Desktop Actions aprende com as próprias execuções",
          rows: [
            ["AI Agent Studio", "Um agente de IA pode ser usado <strong>direto no painel do Otto</strong> e nos assistentes, sem precisar ser embrulhado num workflow agêntico. O canal se liga na configuração guiada do agente, com o papel <code>sn_aia.admin</code>."],
            ["AI Desktop Actions (Patch 4)", "Ações adaptativas na web podem gravar os passos de uma execução que deu certo e <strong>repeti-los</strong> na próxima vez no mesmo site. Fica desligado por padrão: a propriedade é <code>sn_naa.adaptive_learning.enabled</code>. Os blocos guardam os passos, não os valores digitados."],
            ["Ativos OFF por padrão", "O aviso da edição anterior agora aparece também nas release notes do AI Agent Studio e do AI Desktop Actions: ativos de IA vêm desligados a partir de dezembro, e o que está em uso continua ligado."],
            ["Por que importa", "Publicar um agente simples no painel fica com uma peça a menos para manter. E repetir passos gravados pode reduzir tempo e chamadas ao modelo em tarefas web repetitivas."]
          ],
          suggestion: "Reveja workflows agênticos que só existem para expor um único agente no chat: podem ser candidatos a simplificação. Para o Desktop Actions, ligue o aprendizado em homologação, com um site estável e uma tarefa repetida, e compare o tempo das execuções.",
          sources: [
            { title: "AI Agent Studio release notes (December 2026)", url: RN + "ai-agents-rn.html", note: "docs oficiais" },
            { title: "Select channels for an AI agent", url: "https://www.servicenow.com/docs/r/intelligent-experiences/channels-access-aia-new.html", note: "docs oficiais (procedimento)" },
            { title: "AI Desktop Actions release notes (Brazil Patch 4)", url: RN + "agentic-desktop-rn.html", note: "docs oficiais" },
            { title: "Reusable skills for adaptive desktop actions for web", url: "https://www.servicenow.com/docs/r/application-development/wa-reusable-skills.html", note: "docs oficiais (11/12/2026)" }
          ]
        }
      ],
      notes: "Edição de duas semanas (não houve edição em 18/12). As release notes do Control Tower associam as novidades ao Brazil Patch 4, mas não dizem a versão da app da Store; confirme na Store antes de planejar. Várias páginas foram republicadas em 22 e 23/12 e mantêm datas antigas no cabeçalho. AI Search, Autonomous Workforce e Content Understanding não têm seção nova. Os KBs citados estão atrás de login e não foram lidos. Na newsroom, os títulos dos comunicados do período não indicam produto novo do escopo."
    },
    {
      id: 5,
      date: "2026-12-11",
      period: "5 a 11 de dezembro de 2026",
      summary: [
        { tag: "release", module: "secops", html: "<strong>Brazil Patch 3 saiu em 08/12</strong>, com 222 correções. Várias são de agentes de IA, AI Search e do painel do Otto. Hotfixes W50 do Patch 3 e do Patch 2m saíram em 10/12." },
        { tag: "upgrade", module: "warn", html: "<strong>Ativos de IA desligados por padrão:</strong> as release notes do Control Tower avisam que, a partir da release de dezembro de 2026, muitas skills, agentes, workflows agênticos e AI specialists vêm OFF. O que já está em uso continua ON." },
        { tag: "agentes", module: "secops", html: "<strong>Craft Sharing Protocol (09/12):</strong> protocolo aberto da ServiceNow Research para guardar e compartilhar o que pessoas e agentes aprendem no trabalho. Versão v0.19, no GitHub, ainda sem recurso na instância." },
        { tag: "tutorial", module: "secops", html: "<strong>Tutorial da semana:</strong> como ativar uma skill de IA pelo AI Admin Hub, com ativação em um passo ou Advanced setup." }
      ],
      items: [
        {
          module: "secops", subs: ["Administração", "Agentes de IA"],
          alert: true,
          kicker: "Brazil Patch 3 · 08/12/2026",
          title: "Brazil Patch 3 corrige agentes de IA, AI Search e o painel do Otto; doc avisa que ativos de IA vêm desligados a partir de dezembro",
          rows: [
            ["O que mudou", "<ul><li>O <strong>Brazil Patch 3</strong> saiu em 08/12/2026, com 222 correções. Em 10/12 saíram os hotfixes <strong>Brazil Patch 3 W50</strong> (KB3240034) e <strong>Brazil Patch 2m W50</strong> (KB3240031), atrás de login.</li><li>Correções de IA de plataforma no Patch 3:<ul><li><strong>PRB2139525:</strong> uma tool assíncrona com transformação de entrada por GenAI deixava a sessão do usuário personificando o agente; a requisição seguinte virava guest e o usuário era deslogado.</li><li><strong>PRB2121845:</strong> quando um agente chamava uma skill que chamava outra, os componentes seguintes (como um script) não rodavam.</li><li><strong>PRB2122019:</strong> suporte a chamadas aninhadas de agentes a partir do nó AI Connector de um tópico.</li><li><strong>PRB2091219:</strong> em instância com separação de domínio, tools de agentes rodando fora do Glide usavam o domínio do usuário run-as, e não o da conversa.</li><li><strong>PRB2129231:</strong> ajuste de versão no AI Security and Privacy ligado ao consumo excessivo de assists.</li><li><strong>AI Search:</strong> erro \"Search GQL\" sem resultados no upgrade de Zurich/Australia para Brazil (PRB2106537).</li><li><strong>Painel do Otto:</strong> atalho de voz que falhava com o painel aberto (PRB2077076) e o pop-up \"Say hello to ServiceNow Otto\" que atrapalhava a autenticação do Clone Admin Console (PRB2090838).</li></ul></li></ul>"],
            ["Atenção para dezembro", "As release notes do Super Intelligence Control Tower dizem que, <strong>a partir da release de dezembro de 2026</strong>, muitos ativos de IA (skills generativas, agentes, workflows agênticos e AI specialists) ficam <strong>OFF por padrão</strong>. Ativos em uso continuam ON depois do upgrade. Skills se ligam no AI Admin Hub; agentes, workflows e AI specialists, no AI Agent Studio. A doc não diz em qual build isso entra."],
            ["Por que importa", "O PRB2139525 derrubava a sessão de usuários comuns, não só do admin. E com ativos novos vindo desligados, quem testar um recurso de IA depois do upgrade pode achar que ele sumiu, quando só precisa ser ativado."]
          ],
          suggestion: "Antes de aplicar o Patch 3, liste as skills e os agentes que estão ativos hoje e guarde a lista. Depois do upgrade, compare: o que estava em uso deve continuar ON, e o resto você ativa de propósito, com papel e local de exibição escolhidos. Se vocês têm agentes com tools assíncronas ou skills encadeadas, priorize testar esses fluxos na homologação.",
          howto: [
            {
              featured: true,
              title: "Ativar uma skill de IA no AI Admin Hub",
              release: "Brazil (ativação em um passo desde o Patch 1)",
              basis: "Procedimento oficial \"Activate an AI skill\"",
              prereqs: ["Papel sn_generative_ai.nsa_admin (o admin não herda esse papel)", "Ativação em um passo só para skills padrão com configuração padrão; não vale para Next Experience nesta release nem para skills copiadas ou custom"],
              path: "All &gt; AI Admin Hub &gt; Skills",
              steps: [
                "Navegue até <strong>All &gt; AI Admin Hub &gt; Skills</strong>. Se já estiver no AI Admin Hub, selecione a aba <strong>AI Skills</strong>.",
                "No painel de navegação, escolha o workflow em que a skill está classificada, como <em>Technology</em> ou <em>Customer</em>.",
                "No card da skill, selecione <strong>Activate Skill</strong> e escolha entre a ativação em um passo e o <strong>Advanced setup</strong>.",
                "Em um passo: ligue os locais da instância onde a skill deve aparecer e selecione <strong>Activate</strong>.",
                "No Advanced setup: em <strong>Choose inputs</strong>, escolha tabela e campos de entrada (alguns são só leitura).",
                "Em <strong>Define availability</strong>, deixe a skill sempre disponível ou defina condições no condition builder.",
                "Em <strong>Define access</strong>, ajuste ACLs e papéis (pelo menos um papel é obrigatório) e, em <strong>Select display</strong>, ligue os locais de exibição.",
                "Revise em <strong>Review and activate</strong> e ative a skill."
              ],
              note: "Use Save and continue para avançar no wizard e Back para voltar. Agentes, workflows agênticos e AI specialists se ativam no AI Agent Studio, não aqui.",
              docUrl: "https://www.servicenow.com/docs/r/intelligent-experiences/configure-a-now-assist-skill.html"
            }
          ],
          sources: [
            { title: "Brazil Patch 3", url: RN + "brazil-patch-3.html", note: "docs oficiais (08/12/2026)" },
            { title: "Patches and hotfixes (datas do Patch 3 e dos hotfixes W50)", url: RN + "available-versions.html", note: "docs oficiais (atualizado em 10/12/2026)" },
            { title: "Super Intelligence Control Tower release notes (aviso de ativos OFF por padrão)", url: RN + "ai-control-tower-rn.html", note: "docs oficiais" },
            { title: "Activate an AI skill", url: "https://www.servicenow.com/docs/r/intelligent-experiences/configure-a-now-assist-skill.html", note: "docs oficiais (procedimento)" }
          ]
        },
        {
          module: "secops", subs: ["Agentes de IA"],
          kicker: "ServiceNow Research · 09/12/2026",
          title: "ServiceNow lança o Craft Sharing Protocol, padrão aberto para agentes reaproveitarem o que as pessoas ensinam",
          rows: [
            ["O que mudou", "<ul><li>Em 09/12, a ServiceNow lançou o <strong>Craft Sharing Protocol (CSP)</strong>, um protocolo aberto criado pela ServiceNow Research com os forward-deployed engineers.</li><li>O CSP guarda como um <strong>\"craft\"</strong> o que uma pessoa resolveu com um agente: o que funcionou, por quê e quando se aplica. Colegas e outros agentes podem reaproveitar esse conhecimento. Um craft pode embutir uma Agent Skill.</li><li>Ele complementa o MCP (agente com ferramentas e dados) e o A2A (agente com agente).</li><li>Controles: uma pessoa nomeada aprova criar, compartilhar, importar e atualizar cada craft; cada revisão tem uma impressão digital única; um Store Owner pode retirar um craft errado; os crafts ficam em repositórios da própria empresa; nomes e credenciais podem ser removidos antes de compartilhar.</li></ul>"],
            ["Status", "Especificação <strong>v0.19</strong>, inicial, com implementação de referência, cliente de linha de comando, um plugin para Claude Code e um store baseado no GitHub. 29 parceiros de lançamento vão pilotar (entre eles Accenture, Deloitte, EY, Google Cloud e IBM). O comunicado não cita recurso no AI Agent Studio nem na instância."],
            ["Por que importa", "Hoje a memória de um agente fica presa à sessão ou à pessoa. O CSP aponta para um conhecimento de agentes que circula na empresa com aprovação humana e rastreio, um tema que deve chegar à governança de agentes."]
          ],
          suggestion: "Ainda não é algo para ligar na instância. Vale para o time de arquitetura de IA acompanhar o GitHub do protocolo e pensar quais conhecimentos de suporte (causa raiz recorrente, quem aprova o quê) fariam sentido virar crafts aprovados, e quem seria o dono do repositório.",
          sources: [
            { title: "ServiceNow releases open-source Craft Sharing Protocol that enables enterprises to get smarter as their people and AI agents solve problems", url: "https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-releases-open-source-Craft-Sharing-Protocol-that-enables-enterprises-to-get-smarter-as-their-people-and-AI-agents-solve-problems/default.aspx", note: "newsroom oficial (09/12/2026)" }
          ]
        }
      ],
      notes: "As release notes de AI Agent Studio, AI Admin Center, AI Agent Advisor, Autonomous Workforce e AI Search não mudaram desde a última edição; a do AI Admin Hub segue com data de 02/11. O aviso de ativos OFF por padrão aparece só nas release notes do Control Tower e não diz o build. Correções de agentes específicos de módulo no Patch 3 (ITSM, HRSD, CSM) ficam nos radares desses módulos. O comunicado de 08/12 sobre resiliência criptográfica usa o nome Super Intelligence Control Tower, mas trata de produtos de segurança e fica fora deste radar."
    },
    {
      id: 4,
      date: "2026-12-04",
      period: "28 de novembro a 4 de dezembro de 2026",
      summary: [
        { tag: "governança", module: "secops", html: "<strong>AI Control Tower + Amazon Bedrock AgentCore:</strong> no re:Invent (01/12), a ServiceNow anunciou políticas sincronizadas entre as duas plataformas, com limite de tokens por equipe. Está em preview, sem data de disponibilidade." },
        { tag: "segurança", module: "secops", html: "<strong>AI Passport:</strong> cada agente apresenta seu contexto de negócio e governança antes de usar uma ferramenta, e o passaporte pode ser desligado na hora. Ainda não está na doc." },
        { tag: "hoje", module: "secops", html: "<strong>O que já dá para usar:</strong> o Control Tower já bloqueia e desbloqueia agentes do Bedrock e do Bedrock AgentCore como <em>control enforcement points</em>, inclusive pelo kill switch." },
        { tag: "tutorial", module: "secops", html: "<strong>Tutorial da semana:</strong> como conectar o AWS Bedrock AgentCore ao Control Tower para aplicar políticas e o kill switch." }
      ],
      items: [
        {
          module: "secops", subs: ["Governança de IA"],
          kicker: "AI Control Tower · AWS re:Invent · 01/12/2026",
          title: "AI Control Tower vai sincronizar políticas com o Amazon Bedrock AgentCore e ganha o AI Passport (preview)",
          rows: [
            ["O que mudou", "<ul><li>No AWS re:Invent, em 01/12, a ServiceNow anunciou uma integração do <strong>Super Intelligence Control Tower</strong> (o AI Control Tower) com o <strong>Amazon Bedrock AgentCore</strong>.</li><li>A ideia é definir a política de uso de IA uma vez e sincronizá-la nas duas plataformas. Exemplo do anúncio: um limite de tokens para os agentes de uma equipe, com alerta para quem passar dele. Isso traz controle de custo (FinOps) para o mesmo modelo das regras de segurança e acesso.</li><li><strong>AI Passport:</strong> o agente apresenta seu contexto de negócio e governança (incluindo limites de tokens e de gasto) e faz check-in antes de acessar as ferramentas de um fluxo. Se não deve mais ter acesso, o passaporte é desligado na hora, sem novo deploy.</li><li>Numa demo técnica, o Control Tower usa o AWS Greenlight para propor correções quando acha lacunas nas regras de um agente, e o AgentCore aponta nos logs a ação exata em que o agente saiu dos limites.</li></ul>"],
            ["Status", "Em desenvolvimento e em teste com clientes selecionados. A ServiceNow diz que vai divulgar a disponibilidade depois. AI Passport e a sincronização de políticas ainda não aparecem na doc."],
            ["O que já existe", "Na doc da Brazil, o Control Tower já tem o AWS Bedrock e o AWS Bedrock AgentCore como <em>control enforcement points</em>: as políticas e o kill switch bloqueiam e desbloqueiam agentes que rodam lá. Também dá para monitorar agentes do AgentCore com uma conexão de trace do AWS CloudWatch."],
            ["Por que importa", "Quem constrói agentes fora da ServiceNow costuma ter uma regra em cada plataforma, e elas se desencontram. O anúncio aponta para o Control Tower como ponto único de política, auditoria e custo, inclusive para agentes que rodam na AWS."]
          ],
          suggestion: "Se a empresa já tem agentes no Bedrock AgentCore, conecte o enforcement point agora e teste o kill switch num agente de homologação. Assim, quando o AI Passport e a sincronização de políticas saírem, o inventário e as credenciais já estarão prontos. Vale também levantar com FinOps quais equipes precisariam de limite de tokens.",
          howto: [
            {
              featured: true,
              title: "Conectar o AWS Bedrock AgentCore ao Control Tower",
              release: "Brazil",
              basis: "Procedimento oficial \"Add an AWS Bedrock or AWS Bedrock Agent Core connection\"",
              prereqs: ["Papel sn_ai_governance.ai_steward", "Conta de serviço IAM com GetResourcePolicy, PutResourcePolicy e DeleteResourcePolicy no namespace bedrock-agentcore: (recursos runtime/*)", "Access key ID e secret access key dessa conta"],
              path: "Control Tower &gt; Settings &gt; Integrations &gt; Control Enforcement Points",
              steps: [
                "Abra <strong>Connection &amp; Credential Aliases</strong> (<code>sys_alias.list</code>), selecione <strong>New</strong>, defina Type como <em>Credential</em> e selecione <strong>Submit</strong>.",
                "No alias criado, crie uma credencial: Credential type <em>AWS Credentials</em>, a access key e a secret key da conta de serviço, e Auth algorithm <em>Amazon Bedrock AgentCore AICT-AiSP</em>. Selecione <strong>Submit</strong>.",
                "Navegue até <strong>Control Tower &gt; Settings &gt; Integrations &gt; Control Enforcement Points</strong>.",
                "Na sub-aba <strong>Available connectors</strong>, selecione <strong>AWS Bedrock Agent Core</strong>.",
                "Preencha Name, escolha em Connection Alias o alias que você criou e marque <strong>Active</strong>.",
                "Selecione <strong>Submit</strong>."
              ],
              note: "O conector aparece na sub-aba Established connections. A partir daí o Control Tower aplica políticas e o kill switch aos agentes do AgentCore. Para o Bedrock clássico, o caminho é o mesmo, com outras permissões IAM (namespace bedrock:) e o Auth algorithm Amazon Bedrock Agent AICT-AiSP.",
              docUrl: "https://www.servicenow.com/docs/r/intelligent-experiences/aict-configure-aws-bedrock-security-connection.html"
            }
          ],
          sources: [
            { title: "ServiceNow brings real-time governance and management to AI agents built on AWS", url: "https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-brings-real-time-governance-and-management-to-AI-agents-built-on-AWS/default.aspx", note: "newsroom oficial (01/12/2026)" },
            { title: "Add an AWS Bedrock or AWS Bedrock Agent Core connection", url: "https://www.servicenow.com/docs/r/intelligent-experiences/aict-configure-aws-bedrock-security-connection.html", note: "docs oficiais (procedimento)" },
            { title: "Control enforcement points", url: "https://www.servicenow.com/docs/r/intelligent-experiences/gov-pol-enforcement-points.html", note: "docs oficiais" },
            { title: "Add an AWS CloudWatch trace connection", url: "https://www.servicenow.com/docs/r/intelligent-experiences/aict-configure-aws-cloudwatch-trace.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "As release notes de AI Agent Studio, AI Control Tower, AI Agent Advisor e AI Search não mudaram desde a última edição, e a busca da doc não mostrou páginas novas do escopo depois de 26/11. O Australia Patch 2 Hotfix 1, documentado em 03/12, não tem correções de IA. O AI Passport e a sincronização de políticas com o AgentCore só aparecem no comunicado, sem data. O texto da newsroom de 03/12 sobre resiliência criptográfica cita o Super Intelligence Control Tower no título, mas trata de produtos de segurança (Crypto Inventory em early access) e fica fora deste radar."
    },
    {
      id: 3,
      date: "2026-11-27",
      period: "21 a 27 de novembro de 2026",
      summary: [
        { tag: "governança", module: "secops", html: "<strong>Shadow AI documentado:</strong> o AI Proxy, embutido no Agent Client Collector, intercepta chamadas a provedores de IA nos endpoints e manda os eventos para o AI Control Tower." },
        { tag: "políticas", module: "secops", html: "<strong>Políticas do AI Control Tower</strong> bloqueiam agente, modelo ou domínio por usuário ou departamento, ou tiram um agente do ar quando há ameaça." },
        { tag: "release", module: "secops", html: "<strong>Hotfix W48</strong> saiu em 25/11 para o Brazil Patch 2 e o Patch 2m (detalhes no KB3237605 e no KB3237607, atrás de login)." },
        { tag: "tutorial", module: "secops", html: "<strong>Tutorial da semana:</strong> como criar uma política de bloqueio no AI Control Tower." }
      ],
      items: [
        {
          module: "secops", subs: ["Governança de IA"],
          kicker: "AI Control Tower · Agent Client Collector · doc de 26/11/2026",
          title: "AI Proxy leva o AI Control Tower aos endpoints para detectar e bloquear shadow AI",
          rows: [
            ["O que mudou", "<ul><li>A doc ganhou em 26/11 duas páginas de visão geral: <strong>AI Proxy</strong> e <strong>AI Control Tower</strong> (na seção do Agent Client Collector, famílias Brazil e Australia).</li><li>O AI Proxy é um proxy HTTPS leve dentro do Agent Client Collector (ACC). Ele intercepta chamadas de saída para provedores de IA, identifica o processo que fez a chamada e envia eventos estruturados ao AI Control Tower. Tráfego que não é de IA passa sem inspeção.</li><li>Os provedores são classificados como <em>Authorized</em> (o tráfego segue depois da checagem de política) ou <em>Unauthorized</em> (o tráfego é bloqueado).</li><li>O uso é mapeado por usuário, dispositivo e departamento. A visão geral também cita classificação de dados sensíveis (PII, dados financeiros, propriedade intelectual) em prompts e uploads, conforme política e consentimento.</li><li>Os procedimentos de instalação e de políticas já estavam na doc desde 02/10 e não tinham entrado no Radar.</li></ul>"],
            ["Pré-requisitos", "ACC na arquitetura sem MID Server (ICS, <em>MID-less</em>), plugin ITOM Cloud Services Core (sn_itom_cloud_svc), instância habilitada no ITOM Cloud Services (via Customer Support) e o app <strong>ITOM Shadow AI governance</strong> instalado. O AI Proxy é ligado na instalação do agente com o parâmetro <code>AI_PROXY_ENABLED=\"true\"</code>. Papel: agent_client_collector_admin."],
            ["Por que importa", "Até aqui o AI Control Tower governava a IA que roda na plataforma. Com o AI Proxy, ele passa a ver também ChatGPT, ferramentas de navegador e modelos usados direto nas máquinas, que é onde costuma estar o maior risco de vazamento de dados."],
            ["Atenção", "As páginas novas usam o nome <strong>AI Control Tower</strong>, enquanto as release notes já falam em Super Intelligence Control Tower. É o mesmo produto."]
          ],
          suggestion: "Um bom começo é um piloto em modo de observação: instale o AI Proxy num grupo pequeno de máquinas, veja quais provedores aparecem e só depois classifique o que é autorizado. Combine a lista com segurança da informação e jurídico antes de bloquear, e avise os usuários, porque a inspeção de prompts envolve consentimento e LGPD.",
          howto: [
            {
              featured: true,
              title: "Criar uma política de bloqueio no AI Control Tower",
              release: "Brazil, com ITOM Shadow AI governance",
              basis: "Procedimento oficial \"Create AI Control Tower (AICT) policies\"",
              prereqs: ["Papel agent_client_collector_admin", "ACC configurado sem MID Server (ICS)", "ITOM Shadow AI governance instalado"],
              path: "All &gt; AI Control Tower &gt; AI Assets &gt; Govern &gt; Policies",
              steps: [
                "Navegue até <strong>All &gt; AI Control Tower &gt; AI Assets</strong>.",
                "No filtro à esquerda, expanda <strong>Govern</strong> e selecione <strong>Policies</strong>.",
                "Selecione <strong>Create policy</strong>.",
                "Em <em>Choose a policy type</em>, escolha <em>An explicit block</em> (bloqueia um usuário ou departamento) ou <em>A threat response</em> (tira um agente do ar quando detecta ameaça).",
                "Para um bloqueio: em <em>Who</em>, escolha usuário ou departamento; em <em>What</em>, escolha AI agent, model ou domain (para agente, monte o filtro de campos se precisar).",
                "Se quiser avisar o usuário, adicione o follow-up <em>Notify</em> em <em>Add follow-up</em>.",
                "Selecione <strong>Publish</strong>."
              ],
              note: "A ação aparece em Policy summary. A política é sincronizada com as políticas do Agent Client Collector, e é o ACC que a executa no endpoint. Na resposta a ameaça, o follow-up pode abrir um ticket na fila de um grupo ou notificar o usuário.",
              docUrl: "https://www.servicenow.com/docs/r/it-operations-management/agent-client-collector/create-aict-policies.html"
            }
          ],
          sources: [
            { title: "AI Proxy", url: "https://www.servicenow.com/docs/r/it-operations-management/agent-client-collector/ai_proxy_concept.html", note: "docs oficiais (26/11/2026)" },
            { title: "AI Control Tower (visão geral no Agent Client Collector)", url: "https://www.servicenow.com/docs/r/it-operations-management/agent-client-collector/ai-control-tower-concept.html", note: "docs oficiais (26/11/2026)" },
            { title: "Set up an AI proxy", url: "https://www.servicenow.com/docs/r/it-operations-management/agent-client-collector/ai-proxy-setup.html", note: "docs oficiais (procedimento)" },
            { title: "Create AI Control Tower (AICT) policies", url: "https://www.servicenow.com/docs/r/it-operations-management/agent-client-collector/create-aict-policies.html", note: "docs oficiais (procedimento)" }
          ]
        }
      ],
      notes: "Semana curta (feriado de Thanksgiving nos EUA): as release notes de AI Agent Studio, AI Control Tower, AI Agent Advisor e AI Search não mudaram desde a última edição, e a newsroom não trouxe anúncio de produto do escopo. Os hotfixes W48 de 25/11 estão em KBs atrás de login (KB3237605 e KB3237607) e não foram lidos. A página de AI Proxy não informa versão mínima do ACC nem do app ITOM Shadow AI governance, então não citei uma."
    },
    {
      id: 2,
      date: "2026-11-21",
      period: "14 a 21 de novembro de 2026",
      summary: [
        { tag: "release", module: "secops", html: "<strong>Brazil Patch 2m saiu em 20/11:</strong> a primeira release mensal \"m\", que junta o patch da família com a versão mais recente de todas as apps de IA." },
        { tag: "busca", module: "secops", html: "<strong>AI Search detecta campos high-churn:</strong> campos que mudam o tempo todo podem sair do índice, o que reduz a carga de reindexação." },
        { tag: "governança", module: "secops", html: "<strong>AI Control Tower aparece como Super Intelligence Control Tower</strong> na doc e na newsroom. Na Ignite, a ServiceNow mostrou a integração com o Microsoft Agent 365." },
        { tag: "tutorial", module: "secops", html: "<strong>Tutorial da semana:</strong> como revisar os campos high-churn e tirá-los do índice com segurança." }
      ],
      items: [
        {
          module: "secops", subs: ["Administração"],
          kicker: "Brazil Patch 2m · 20/11/2026",
          title: "Releases mensais \"m\" trazem as apps de IA mais recentes junto com o patch",
          rows: [
            ["O que mudou", "<ul><li>O <strong>Brazil Patch 2m</strong> saiu em 20/11/2026. É a primeira release mensal identificada por um \"m\" no nome.</li><li>As releases \"m\" incluem tudo do patch base da família, <strong>a versão mais recente de todas as aplicações de IA</strong> e as dependências não-IA dessas apps.</li><li>O 2m herda as 348 correções do Brazil Patch 2 (de 05/11). Entre as correções de IA: limite de memória ao renderizar PDFs no Document Intelligence (Content Understanding), fila de eventos do AI Search que travava a indexação e links de respostas sintetizadas do AI Search que não abriam em nova aba.</li><li>As correções de segurança estão no KB3234986.</li></ul>"],
            ["Por que importa", "Até aqui, as apps de IA chegavam pela Store, uma por uma, num ritmo diferente do patch. Com a release \"m\", um único upgrade deixa a instância com o patch e a pilha de IA atualizados."]
          ],
          suggestion: "Para quem atualiza a pilha de IA app por app, a release \"m\" pode virar o ciclo padrão de manutenção: menos combinações de versões para testar e menos risco de dependências desencontradas. Vale validar antes em subprodução, porque o pacote instala as apps de IA mais recentes de uma vez.",
          sources: [
            { title: "Brazil Patch 2m release notes", url: RN + "bp2m-release-notes.html", note: "docs oficiais" },
            { title: "Available patches and hotfixes (datas do Patch 2 e do Patch 2m)", url: RN + "available-versions.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["AI Search"],
          kicker: "AI Search · Brazil Patch 2 e Patch 2m",
          title: "AI Search aponta os campos que mudam demais e deixa o admin tirá-los do índice",
          rows: [
            ["O que mudou", "<ul><li>Um job agendado analisa a indexação recente e registra os campos que mudam com muita frequência na tabela <strong>AI Search Datasource Churn Audit</strong> [ais_datasource_churn_audit], com Admin Decision <em>Pending</em>.</li><li>Cada campo recebe Frequency Score e Field Type Score (data, número e booleano pontuam alto). Um campo só é marcado como high-churn quando as duas notas são altas.</li><li>O admin decide entre <em>Exclude From Indexing</em> e <em>Continue Indexing</em>.</li><li><strong>Safety Guard:</strong> se o campo é usado em ACL, filtro de search source ou regra de result improvement, o score fica <em>Blocked</em> e o campo não pode ser excluído.</li></ul>"],
            ["Por que importa", "Menos reindexação desnecessária, índice menor e busca mais rápida, inclusive para as respostas do Otto que dependem do AI Search."],
            ["Cuidado", "O Safety Guard <strong>não detecta</strong> campos usados em ACL com script nem em business rule Before Query. Nesses casos, não exclua o campo."]
          ],
          suggestion: "Instâncias com muitos campos de status e contadores atualizados por integração tendem a ter vários candidatos. Uma revisão mensal da tabela de auditoria, junto com o time dono das ACLs, ajuda a cortar reindexação sem quebrar permissões de busca.",
          howto: [
            {
              featured: true,
              title: "Revisar campos high-churn e excluí-los da indexação",
              release: "Brazil Patch 2 ou posterior",
              basis: "Procedimento oficial \"Review high-churn field audit results\"",
              prereqs: ["Papel admin", "AI Search em uso, com fontes indexadas"],
              path: "All &gt; ais_datasource_churn_audit.list",
              steps: [
                "No filtro de navegação, digite <code>ais_datasource_churn_audit.list</code> e pressione Enter.",
                "Abra um registro com Admin Decision igual a <em>Pending</em>.",
                "Veja por que o campo foi marcado: Churn Score, Frequency Score, Field Type Score e Detection Note.",
                "Se o Churn Score for <em>Blocked</em>, deixe o Admin Decision como <em>Pending</em>: há ACL, filtro de search source ou regra de result improvement que depende do campo.",
                "Nos demais casos, defina o Admin Decision como <em>Exclude From Indexing</em> ou <em>Continue Indexing</em>.",
                "Selecione Update."
              ],
              note: "O campo excluído continua no índice até a tabela de origem ser reindexada. Dá para desfazer trocando para Continue Indexing, mas não para voltar a Pending. Campos decididos não são reavaliados nas próximas auditorias.",
              docUrl: "https://www.servicenow.com/docs/r/platform-administration/ai-search/review-churn-audit-results-ais.html"
            }
          ],
          sources: [
            { title: "AI Search release notes · Brazil Patch 2", url: RN + "ai-search-rn.html", note: "docs oficiais" },
            { title: "High-churn field detection", url: "https://www.servicenow.com/docs/r/platform-administration/ai-search/high-churn-field-detection-ais.html", note: "docs oficiais" },
            { title: "Review high-churn field audit results", url: "https://www.servicenow.com/docs/r/platform-administration/ai-search/review-churn-audit-results-ais.html", note: "docs oficiais (procedimento)" }
          ]
        },
        {
          module: "secops", subs: ["Governança de IA", "Marca"],
          kicker: "Super Intelligence Control Tower · newsroom 17/11/2026",
          title: "AI Control Tower aparece como Super Intelligence Control Tower e se integra ao Microsoft Agent 365",
          rows: [
            ["O que mudou", "<ul><li>As release notes e a newsroom já chamam o produto de <strong>Super Intelligence Control Tower</strong>. O conteúdo da Brazil continua o mesmo (políticas do ServiceNow Arc, acesso por cliente MCP no AI Gateway etc.).</li><li>A migração para a experiência redesenhada do Control Tower está documentada no KB3144679 (Now Support).</li><li>Na Microsoft Ignite (17/11), a ServiceNow mostrou o Control Tower integrado ao <strong>Microsoft Agent 365</strong>: os dois lados compartilham agentes de IA, aplicam políticas antes de o agente agir e registram as ações, inclusive as passagens entre agentes da ServiceNow e da Microsoft.</li></ul>"],
            ["Por que importa", "Quem procura \"AI Control Tower\" na doc vai encontrar o novo nome. Para quem tem agentes nos dois ecossistemas, a integração aponta para governança num lugar só."]
          ],
          suggestion: "Atualize o nome em documentos internos e treinamentos para evitar confusão. Se a empresa já usa Copilot ou Agent 365, inclua o inventário de agentes da Microsoft no planejamento de governança, e confirme na doc a disponibilidade da integração antes de prometer prazo (o anúncio foi uma demonstração).",
          sources: [
            { title: "Super Intelligence Control Tower release notes", url: RN + "ai-control-tower-rn.html", note: "docs oficiais" },
            { title: "Microsoft Ignite: ServiceNow delivers governable autonomous IT to Azure", url: "https://newsroom.servicenow.com/press-releases/details/2026/Microsoft-Ignite-ServiceNow-delivers-governable-autonomous-IT-to-Azure/default.aspx", note: "newsroom oficial" }
          ]
        }
      ],
      notes: "Semana de republicação em massa da doc (19/11); considerei só o que é novo de fato. A detecção de campos high-churn chegou no Brazil Patch 2 (05/11) e não tinha entrado na edição de estreia. Os recursos de Otto específicos de módulo (Virtual Agent, SIR, Platform Analytics etc.) ficam nos radares desses módulos. O resumo gerado por IA que aparece na página da doc não foi usado como fonte; o tutorial segue só o procedimento oficial."
    },
    {
      id: 1,
      date: "2026-11-13",
      period: "release Brazil e versões da Store até nov/2026 (edição de estreia)",
      summary: [
        { tag: "marca", module: "secops", html: "<strong>Now Assist agora é ServiceNow Otto.</strong> O nome muda nos produtos (o Now Assist Admin Console virou AI Admin Hub), e os entitlements continuam os mesmos." },
        { tag: "governança", module: "secops", html: "<strong>AI Control Tower:</strong> políticas que definem quais ferramentas cada cliente MCP pode usar e regras para o ServiceNow Arc." },
        { tag: "agentes", module: "secops", html: "<strong>AI Agent Studio redesenhado:</strong> detecção de gatilhos descontrolados e ACLs negadas por padrão para os novos tipos agênticos." },
        { tag: "ação", module: "warn", html: "<strong>NLU será descontinuado</strong> numa release futura (ainda suportado na Brazil)." }
      ],
      items: [
        {
          module: "secops", subs: ["Administração", "Marca"],
          kicker: "AI Admin Hub e AI Admin Center · release Brazil e versão 6.1",
          title: "Now Assist vira ServiceNow Otto, com ativação de skill em um passo",
          rows: [
            ["O que mudou", "<ul><li>Now Assist passou a se chamar <strong>ServiceNow Otto</strong> nos produtos. Os entitlements não mudam.</li><li>O AI Admin Hub (antigo Now Assist Admin Console) ativa skills padrão em <strong>um único passo</strong>. O assistente guiado continua para configurações personalizadas.</li><li>O chat premium do Otto alterna entre visões interativas, mostra prévia de arquivos gerados (Word, PowerPoint, Excel e PDF) e permite perguntar sobre um trecho destacado.</li></ul>"],
            ["AI Admin Center 6.1", "Saúde das apps de IA (integridade e versão), <strong>pré-checagem de upgrade</strong>, painel de consumo de assists por asset, usuário e departamento, métricas de deflexão personalizadas e descoberta de intenções com sugestão de agentes de IA."]
          ],
          suggestion: "O painel de consumo de assists é o que a gestão vai pedir primeiro: use-o para mostrar quais áreas mais usam o Otto e onde vale investir. A pré-checagem de upgrade também ajuda a planejar a ida para a próxima família.",
          sources: [
            { title: "AI Experiences release notes · Brazil (AI Admin Hub e AI Admin Center)", url: RN + "intelligent-experiences-rn-landing.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Governança de IA"],
          kicker: "AI Control Tower · Brazil Patch 2",
          title: "AI Control Tower controla clientes MCP e o ServiceNow Arc",
          rows: [
            ["O que mudou", "<ul><li><strong>Políticas de acesso por cliente no AI Gateway:</strong> cada cliente MCP só usa as ferramentas que sua política permite, quando o controle de acesso do servidor está ligado.</li><li><strong>Gestão de políticas do ServiceNow Arc:</strong> regras que controlam o uso do Arc.</li><li>Configurações de segurança reorganizadas em subabas (Overview, Runtime, Post-runtime e Security insights), com consentimento de consumo de assists. A lista de agentes contidos passou a se chamar Agent containment list.</li></ul>"]
          ],
          suggestion: "Com vários servidores MCP chegando (ITSM, SPM, EA, CMDB), o controle por cliente no AI Gateway vira essencial: defina com segurança da informação uma política padrão só de leitura e libere ferramentas de escrita caso a caso.",
          sources: [
            { title: "AI Control Tower release notes", url: RN + "ai-control-tower-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Agentes de IA"],
          kicker: "AI Agent Studio · release Brazil",
          title: "AI Agent Studio redesenhado e mais seguro por padrão",
          rows: [
            ["O que mudou", "<ul><li>Configuração e avaliação de agentes simplificadas, com rastreio de problemas e sugestões de otimização nas páginas de resultado.</li><li><strong>Detecta e desativa gatilhos descontrolados</strong> de agentes, evitando consumo não intencional.</li><li><strong>ACLs negadas por padrão</strong> para os novos tipos de ACL agêntica.</li><li>Configuração e implantação de AI specialists, headers personalizados para agentes externos, migração de skills para o Mosaic e playground em modo AI-native.</li></ul>"]
          ],
          suggestion: "A proteção contra gatilhos descontrolados evita sustos na conta de assists. Antes de publicar agentes novos, revise as ACLs agênticas, porque o padrão agora é negar.",
          sources: [
            { title: "AI Agent Studio release notes · Brazil", url: RN + "ai-agents-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Agentes de IA", "Deprecações"], alert: true,
          kicker: "Autonomous Workforce 3.2 · Natural Language Understanding",
          title: "AI specialists mais completos, e o NLU a caminho da descontinuação",
          rows: [
            ["Autonomous Workforce 3.2", "Os AI specialists ganharam regras de passagem para humanos, leitura de anexos (prints, PDFs, logs), perfil configurável (nome, ícone, papel e grupo), tarefas pré-prontas ajustáveis sem engenharia de prompt, monitoramento de desempenho e atribuição por regra. Eles só agem quando têm confiança na solução; o resto vai para um humano. A busca avançada vem ligada por padrão."],
            ["NLU", "O Natural Language Understanding é suportado na Brazil, mas <strong>será descontinuado numa release futura</strong>. O Document Intelligence agora se chama Content Understanding."]
          ],
          suggestion: "Se o Virtual Agent ainda depende de modelos NLU, comece a mapear os tópicos e planeje a migração para as experiências com LLM antes que a descontinuação vire prazo.",
          sources: [
            { title: "AI Experiences release notes · Brazil (Autonomous Workforce, NLU, Content Understanding)", url: RN + "intelligent-experiences-rn-landing.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "Edição de estreia montada a partir das release notes oficiais de AI Experiences da família Brazil. Os recursos de Otto específicos de cada módulo (ITSM, HAM, SAM, HRSD etc.) aparecem nos radares desses módulos. Não encontrei procedimento oficial das novidades desta edição para um tutorial; ele entra quando houver."
    }
  ],
  events: [
    { date: "2027-01-19", module: "secops", title: "AI Academy: ServiceNow Arc", detail: "Sessão ao vivo com perguntas, às 11h30 EST (13h30 de Brasília). Inscrição pela página da AI Academy.", url: "https://www.servicenow.com/community/intelligence-ml-articles/ai-academy/ta-p/2522624" }
  ]
};
