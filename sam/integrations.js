/* Radar SAM — guia de integrações (lista passada pelo time em 13/11/2026).
   level dos problemas: "oficial" (docs/KB ServiceNow), "fabricante" (doc do fornecedor),
   "servicenow" (funcionário ServiceNow na Community), "comunidade" (relato de usuário). */
var __D = "https://www.servicenow.com/docs/r/it-asset-management/";
var __SL = __D + "saas-license-management/";
var __SA = __D + "software-asset-management/";
var __PROFILE_PATH = "Core UI: All &gt; Software Asset &gt; SaaS License &gt; Direct Integration Profiles · Workspace: License operations &gt; User subscriptions &gt; Direct integration profiles";
window.RADAR_INT = {
  "reviewed": "2026-12-23",
  "release": "Brazil",
  "tag": "SAM",
  "items": [
    {
      "id": "m365",
      "name": "Microsoft Graph API (Microsoft 365)",
      "area": "SaaS License",
      "what": "Usa a Microsoft Graph API para trazer assinaturas, usuários e uso do Microsoft 365 para o Software Asset Management, reconciliar com as instalações nos dispositivos e apontar licenças a reduzir ou recuperar.",
      "app": "Software Asset Management Professional for Microsoft · SaaS License Management",
      "builtBy": "ServiceNow",
      "compat": [
        "Plugins: Software Asset Management Professional for Microsoft (<code>com.snc.samp.microsoft</code>) e Software Asset Management - SaaS License Management (<code>sn_sam_saas_int</code>, pela Store).",
        "O Microsoft 365 é híbrido: o licenciamento cruza as assinaturas na nuvem com as instalações locais nos dispositivos.",
        "Microsoft Dynamics 365 e Power Apps têm integração própria, fora deste guia.",
        "Se usar o Software Asset Workspace, o perfil não pode ser criado pela Core UI."
      ],
      "vendorSide": [
        "App registrado no Microsoft Entra ID, com Client ID, Client secret e o Tenant ID.",
        "<strong>Baixar assinaturas</strong> (obrigatório): <code>User.Read.All</code> e <code>LicenseAssignment.Read.All</code>, papel Application developer. Só leitura.",
        "<strong>Uso por usuário</strong> (opcional): <code>Reports.Read.All</code>, papéis Application developer e Power platform administrator. Necessário para recomendações por baixo uso, como E3 para E1.",
        "<strong>Recuperar licenças</strong> (opcional): <code>GroupMember.ReadWrite.All</code> e <code>LicenseAssignment.ReadWrite.All</code>."
      ],
      "snSide": [
        "<code>sam_integrator</code> para criar o integration profile."
      ],
      "setup": [
        {
          "title": "Registrar o app no Entra ID",
          "path": "Azure portal &gt; Microsoft Entra ID &gt; App registrations",
          "steps": [
            "Registre um app (\"Register a Microsoft Entra ID application\" na doc) e anote Client ID, Client secret e Tenant ID.",
            "Dê só as permissões do Graph de cada processo que for usar, conforme a tabela de permissões mínimas da doc, e conceda o admin consent."
          ]
        },
        {
          "title": "Criar o integration profile",
          "path": __PROFILE_PATH,
          "steps": [
            "Selecione New e <strong>Microsoft 365 Integration Profile</strong>.",
            "Preencha Display name, Client Id, Client secret e Tenant name or Id.",
            "Salve e publique o perfil."
          ]
        },
        {
          "title": "Seguir o success guide",
          "path": "Microsoft 365 SaaS License Management success guide",
          "steps": [
            "Valide os dados de assinatura, instalação e uso.",
            "Importe os entitlements de assinatura do Microsoft 365.",
            "Reconcilie para compliance.",
            "Identifique as oportunidades de economia e otimize as licenças."
          ]
        }
      ],
      "validate": [
        "Os usuários e as assinaturas do Microsoft 365 aparecem no SaaS License Management, e a reconciliação roda sem erro de autorização."
      ],
      "issues": [
        {
          "added": "2026-12-23",
          "level": "oficial",
          "status": "ver KB",
          "date": "2026-05",
          "problem": "Com <strong>Download Activity</strong> marcado, a validação da conexão do Microsoft 365 falha quando a API do Power BI responde com erro (por exemplo, 401), mesmo sem Power BI configurado. Os jobs de atividade ficam bloqueados (PRB1911342)",
          "fix": "A KB diz que o Power BI deveria ser opcional e que esse comportamento, visto desde a Yokohama, não é o pretendido. Ela manda repetir o Validate connection até dar sucesso e remete às KB2343420 e KB2270532 (a KB2270532 exige login; nenhuma das duas foi lida aqui). Para o 401 <code>ServicePrincipalIsNotAllowedByTenantAdminSwitch</code>, a correção é habilitar no Power BI <strong>Allow service principals to use Power BI APIs</strong> ou pôr o service principal em um grupo permitido. <em>Sugestão:</em> veja o status no <code>sys_outbound_http_log</code> e, se não usa Power BI, abra chamado citando o PRB.",
          "src": {
            "title": "KB2491069: Troubleshooting SAM - Import M365 User Subscriptions job",
            "url": "https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB2491069"
          }
        },
        {
          "added": "2026-12-23",
          "level": "oficial",
          "status": "resolvido",
          "date": "2026-05",
          "problem": "Depois do upgrade de versões anteriores à Yokohama para Yokohama ou Zurich, os jobs do Microsoft 365 e da Adobe falham pedindo para ativar o SaaS License Management, mesmo com o plugin instalado (PRB1864635)",
          "fix": "A KB aponta validação incorreta do plugin e indica a correção no SaaS License Management <strong>15.0.17</strong>. <em>Sugestão:</em> confira a versão instalada antes de mexer no perfil.",
          "src": {
            "title": "KB2491069: Troubleshooting SAM - Import M365 User Subscriptions job",
            "url": "https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB2491069"
          }
        },
        {
          "added": "2026-12-23",
          "level": "oficial",
          "status": "observação",
          "date": "2026-09",
          "problem": "O job <strong>SAM - Import M365 User Subscriptions</strong> roda, mas nada muda; ou as assinaturas entram com o campo User vazio",
          "fix": "Segundo a KB, o job ignora perfis sem <code>\"validate_connection\":\"success\"</code> em <code>custom_properties</code>: é preciso clicar em Validate Connection e ter sucesso. O campo User fica vazio quando o e-mail da Microsoft não bate com o do <code>sys_user</code>. Licença ausente para todos pode ser exclusion rule. <em>Sugestão:</em> confira nessa ordem: validação do perfil, <code>samp_job_log</code>, e-mails e exclusion rules.",
          "src": {
            "title": "KB2732924: Technical Deep Dive – SAM - Import M365 User Subscriptions",
            "url": "https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB2732924"
          }
        },
        {
          "added": "2026-12-16",
          "level": "comunidade",
          "status": "contorno",
          "date": "2025-06",
          "problem": "Com o Software Asset Management Professional for Microsoft e o SaaS License Management instalados, e até depois de repair dos plugins, o Microsoft 365 não aparece como opção de integration profile",
          "fix": "Solução aceita: o suporte da ServiceNow enviou um XML para recriar o registro <code>sys_wizard_answer</code> que faltava, e a configuração seguiu. Outra resposta aponta o Microsoft Publisher Pack ausente e sugere reinstalar <code>com.sn_samp_master_ws</code>. <em>Sugestão:</em> confirme o publisher pack da Microsoft e abra chamado citando o <code>sys_wizard_answer</code> ausente.",
          "src": {
            "title": "Microsoft 365 Integration Profile Missing as an option (ServiceNow Community)",
            "url": "https://www.servicenow.com/community/sam-forum/microsoft-365-integration-profile-missing-as-an-option/td-p/3283617"
          }
        }
      ],
      "docs": [
        { "title": "Integrating with Microsoft 365", "url": __SA + "integrate-with-microsoft.html" },
        { "title": "Create a Microsoft 365 integration profile", "url": __SA + "set-up-microsoft-office-365.html" },
        { "title": "Microsoft 365 SaaS License Management success guide", "url": __SA + "manage-o365-licenses.html" }
      ]
    },
    {
      "id": "adobe-cloud",
      "name": "Adobe Cloud",
      "area": "SaaS License",
      "what": "Traz as assinaturas do Adobe Creative Cloud, Experience Cloud e Document Cloud para o Software Asset Management, para compliance e otimização de licenças.",
      "app": "Software Asset Management Professional for Adobe (publisher pack) · SaaS License Management",
      "builtBy": "ServiceNow",
      "compat": [
        "Só funciona com o plano <strong>Adobe Creative Cloud for Enterprise</strong>. Planos Teams, Education ou Individuals não permitem a integração.",
        "Plugins: Software Asset Management Professional for Adobe (<code>com.sn_samp_adobe</code>) e Software Asset Management - SaaS License Management (<code>com.sn_sam_saas_int</code>).",
        "Autenticação por credencial <strong>OAuth Server to Server</strong> da Adobe."
      ],
      "vendorSide": [
        "Usuário Administrator na Adobe para baixar as assinaturas.",
        "Credencial OAuth Server to Server criada no lado da Adobe (detalhes no Adobe Authentication Guide)."
      ],
      "snSide": [
        "<code>sam_integrator</code> para criar o integration profile."
      ],
      "setup": [
        {
          "title": "Configurar a integração",
          "path": "Software Asset Management · SaaS License",
          "steps": [
            "Confira os pré-requisitos da página \"Integrating with Adobe Cloud\".",
            "Instale o Software Asset Management Professional for Adobe (<code>com.sn_samp_adobe</code>).",
            "Instale o Software Asset Management - SaaS License Management (<code>com.sn_sam_saas_int</code>).",
            "Crie a integração do Adobe Cloud com a credencial OAuth Server to Server, seguindo os passos da doc."
          ]
        }
      ],
      "validate": [
        "As assinaturas da Adobe aparecem no Software Asset Management e entram nos relatórios de compliance."
      ],
      "issues": [
        {
          "added": "2026-12-23",
          "level": "oficial",
          "status": "contorno",
          "date": "2024-08",
          "problem": "O job <strong>SAM - Import Adobe User Subscriptions</strong> falha mesmo com o token OAuth gerado; o log mostra <code>SamImportUserSubscriptionsAdobe: Failed to run job</code>",
          "fix": "A KB identificou o Organization_ID do integration profile sem o sufixo <code>@AdobeOrg</code>. A resolução é incluir <strong>@AdobeOrg</strong> no final. <em>Sugestão:</em> copie o ID completo do lado da Adobe e valide de novo antes de recriar a credencial.",
          "src": {
            "title": "KB1700148: Adobe SAM - Import Adobe User Subscriptions job is failing even though the OAUTH generated successfully",
            "url": "https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB1700148"
          }
        },
        {
          "added": "2026-12-09",
          "level": "comunidade",
          "status": "contorno",
          "date": "2025-05",
          "problem": "O job <strong>SAM - Import Adobe User Subscriptions</strong> falha com <code>SampAdobeAdminUnhandled exception</code> e uma página 404 Not Found (openresty). Outro usuário viu a mensagem pedindo para ativar o SaaS License Management, mesmo com o plugin instalado. Relato repetido por vários usuários entre maio e setembro de 2025",
          "fix": "Um usuário indicou atualizar o plugin SaaS License Management (na época, para a 15.0.17) e conferir se o registro de conexão tem o <strong>org ID</strong> da Adobe. Não há solução aceita nem resposta da ServiceNow no tópico. <em>Sugestão:</em> mantenha o SaaS License Management na versão mais recente da sua família, confira o org ID e a credencial OAuth Server to Server, e veja o <code>sys_outbound_http_log</code> antes de abrir chamado.",
          "src": {
            "title": "SAM - Import Adobe User Subscriptions Failing (ServiceNow Community)",
            "url": "https://www.servicenow.com/community/sam-forum/sam-import-adobe-user-subscriptions-failing/td-p/3267309"
          }
        }
      ],
      "docs": [
        { "title": "Integrating with Adobe Cloud", "url": __SA + "adobe-cloud-integration.html" },
        { "title": "Integrate with SaaS applications", "url": __SL + "create-integration-profile.html" }
      ]
    },
    {
      "id": "miro",
      "name": "Miro",
      "area": "SaaS License",
      "what": "Traz as assinaturas e a atividade dos usuários do Miro Enterprise para identificar e recuperar licenças sem uso.",
      "app": "SaaS License Management (integração direta com Miro Enterprise)",
      "builtBy": "ServiceNow",
      "compat": [
        "Para <strong>Miro Enterprise</strong>.",
        "Plugin Software Asset Management - SaaS License Management (<code>sn_sam_saas_int</code>), pela Store.",
        "Autenticação por app OAuth 2.0 criado no Miro."
      ],
      "vendorSide": [
        "Usuário <strong>Company admin</strong> no Miro.",
        "Escopo <code>organizations:read</code> para baixar assinaturas e trazer atividade. Recuperar licença não pede escopo extra."
      ],
      "snSide": [
        "<code>sam_integrator</code> para criar o integration profile."
      ],
      "setup": [
        {
          "title": "Criar o app OAuth 2.0 no Miro",
          "path": "Miro Platform &gt; Your Apps",
          "steps": [
            "Entre com credenciais de Company Admin. Se não houver times na organização, ou para testar com dados fictícios, crie um developer team.",
            "No ícone da organização, abra <strong>Your Apps</strong> e selecione <strong>Create a new app</strong>.",
            "Dê um nome, escolha o time e selecione Create app.",
            "Em <strong>App Credentials</strong>, copie Client ID e Client secret.",
            "Em <strong>Redirect URI for OAuth 2.0</strong>, informe a URL indicada na doc."
          ]
        },
        {
          "title": "Criar o integration profile",
          "path": __PROFILE_PATH,
          "steps": [
            "Crie o perfil do Miro com o Client ID e o Client secret, seguindo a página \"Integrating with Miro Enterprise\"."
          ]
        }
      ],
      "validate": [
        "Os usuários do Miro e a última atividade de cada um aparecem no SaaS License Management."
      ],
      "issues": [
        {
          "added": "2026-12-16",
          "level": "comunidade",
          "status": "contorno",
          "date": "2025-09",
          "problem": "Depois de instalar o SaaS License Management, o Direct Integration Profile do Miro não aparece. Outro usuário relatou que a versão 15.0.18 do SaaS License Management não instalava direito o recurso opcional do Miro",
          "fix": "A solução aceita é ativar o aplicativo SaaS do Miro dentro do SaaS License Management (a opção da integração com Workday não tem relação). Outra resposta lembra que o recurso não está disponível em PDI. No caso da 15.0.18, o suporte recomendou voltar à 15.0.17. <em>Sugestão:</em> confira se o Miro Spoke e o recurso do Miro foram ativados e se o SaaS License Management está na versão atual da sua família antes de abrir chamado.",
          "src": {
            "title": "install plugin for the Miro integration: Software Asset Management - SaaS License Management (ServiceNow Community)",
            "url": "https://www.servicenow.com/community/itsm-forum/install-plugin-for-the-miro-integration-software-asset/td-p/3387915"
          }
        }
      ],
      "docs": [
        { "title": "Integrating with Miro Enterprise", "url": __SL + "integrate-with-miro-enterprise.html" }
      ]
    },
    {
      "id": "salesforce",
      "name": "Salesforce CRM",
      "area": "SaaS License",
      "what": "Traz as assinaturas do Salesforce CRM (Sales Cloud, Service Cloud, Platform, Communities e Chatter) para acompanhar licenças e recuperar as que estão sem uso.",
      "app": "SaaS License Management (integração direta com Salesforce CRM)",
      "builtBy": "ServiceNow",
      "compat": [
        "Serviços: Sales Cloud, Service Cloud, Platform, Customer Community, Partner Community, Company Community e Chatter.",
        "Funciona com organizações Salesforce Classic e Lightning.",
        "Com o Software Asset Workspace, a doc indica criar a integração pelo <strong>SaaS Playbook</strong> (\"Create a Salesforce CRM integration\").",
        "Serviços cobrados fora do modelo por usuário podem ser acompanhados com custom license metrics."
      ],
      "vendorSide": [
        "Conta Salesforce com licença de usuário e as permissões <strong>View Setup and Configuration</strong> e <strong>API Enabled</strong>.",
        "App conectado com grant Authorization code (escopos <code>api</code> e <code>refresh_token, offline_access</code>) ou Client Credentials (escopo <code>api</code>)."
      ],
      "snSide": [
        "<code>sam_integrator</code> para criar o integration profile."
      ],
      "setup": [
        {
          "title": "Criar a integração",
          "path": "Software Asset Workspace: SaaS Playbook · Core UI: " + __PROFILE_PATH,
          "steps": [
            "No Salesforce, crie o app conectado com o grant escolhido e as permissões mínimas.",
            "No Software Asset Workspace, use o SaaS Playbook \"Create a Salesforce CRM integration\". Fora do workspace, crie o perfil direto.",
            "Informe as credenciais do app conectado e publique."
          ]
        }
      ],
      "validate": [
        "As licenças de cada serviço Salesforce aparecem no SaaS License Management com os usuários atribuídos."
      ],
      "issues": [
        {
          "added": "2026-12-16",
          "level": "fabricante",
          "status": "limitação",
          "date": "2026-07",
          "problem": "Desde julho de 2026 a Salesforce exige PKCE em apps novos (external client apps e connected apps) com grant Authorization code, e a opção fica travada. A doc da ServiceNow manda desmarcar <strong>Require Proof Key for Code Exchange (PKCE) Extension for Supported Authorization Flows</strong>. Em app criado depois disso, o pedido do token OAuth falha com <code>missing required code challenge</code> (relato na Community, outubro de 2026)",
          "fix": "Segundo a Salesforce, a regra vale para apps criados a partir de julho de 2026 (desde agosto, em todos os apps novos); apps anteriores não são afetados, salvo Partner Applications. Ela também exige rotação de refresh token e TTL de 30 dias para refresh tokens ociosos. A doc da ServiceNow aceita o grant Client Credentials a partir do <code>sn_sam_saas_int</code> 16.1.0. Na Community, um usuário sugeriu marcar <strong>Always Use PKCE</strong> no application registry do perfil OAuth, sem confirmação. <em>Sugestão:</em> para app novo, prefira Client Credentials, que não usa authorization code; se precisar do Authorization code, teste o PKCE em subprodução e acompanhe a doc da ServiceNow.",
          "src": {
            "title": "Salesforce: OAuth Security Controls Are Enforced for New External Client Apps and Connected Apps",
            "url": "https://help.salesforce.com/s/articleView?id=release-notes.rn_security_oauth_controls_new_apps.htm&release=262&type=5"
          }
        },
        {
          "added": "2026-11-26", "level": "oficial", "status": "observação", "date": "2026-05",
          "problem": "A segurança da empresa não permite dar ao usuário de integração as permissões administrativas da doc (como Customize Application e Manage Connected Apps)",
          "fix": "A KB diz que não é defeito: as permissões administrativas só são exigidas para recursos avançados, como license reclamation. Para só monitorar licenças bastam <strong>View Setup and Configuration</strong> e <strong>API Enabled</strong>, os escopos OAuth <code>api</code> e <code>refresh_token</code> e leitura dos objetos de usuários e licenças (às vezes <strong>View All Users</strong>). <em>Sugestão:</em> comece só com monitoramento e peça as permissões administrativas quando for ativar a recuperação de licenças.",
          "src": { "title": "KB2936481: Configuring ServiceNow SAM Pro Integration with Salesforce CRM Using Read-Only Access", "url": "https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB2936481" }
        }
      ],
      "docs": [
        { "title": "Integrating with Salesforce CRM", "url": __SL + "integrate-with-salesforce-crm.html" },
        { "title": "Create a Salesforce CRM integration (SaaS Playbook)", "url": __SL + "playbook-salesforce-crm.html" }
      ]
    },
    {
      "id": "github-cloud",
      "name": "GitHub Enterprise Cloud",
      "area": "SaaS License",
      "what": "Traz as assinaturas e a atividade dos usuários do GitHub Enterprise Cloud para acompanhar licenças e recuperar as que estão sem uso.",
      "app": "SaaS License Management (integração direta com GitHub Enterprise Cloud, via GitHub Spoke)",
      "builtBy": "ServiceNow",
      "compat": [
        "Só para organizações no plano <strong>Enterprise</strong> do GitHub.",
        "Na instalação do SaaS License Management (<code>sn_sam_saas_int</code>), marque o recurso opcional <strong>GitHub Spoke</strong>.",
        "<strong>Upgrade:</strong> quem vem da Yokohama ou da Zurich precisa reconfigurar o integration profile do GitHub Enterprise Cloud.",
        "Existe integração separada para GitHub Enterprise Server."
      ],
      "vendorSide": [
        "Usuário <strong>Organization owner</strong>, que consiga ler todos os repositórios da organização.",
        "Personal access token (classic) com <code>read:org</code> para assinaturas, mais <code>repo</code> e <code>read:audit_log</code> para atividade, e <code>write:org</code> para recuperar licenças."
      ],
      "snSide": [
        "<code>sam_integrator</code> para criar o integration profile."
      ],
      "setup": [
        {
          "title": "Gerar o token no GitHub",
          "path": "GitHub: Settings &gt; Developer Settings &gt; Personal access tokens &gt; Tokens (classic)",
          "steps": [
            "Entre com uma conta Organization owner e abra Settings pela foto do perfil.",
            "Em <strong>Developer Settings &gt; Personal access tokens &gt; Tokens (classic)</strong>, selecione Generate new token (classic).",
            "Descreva o uso no campo Note e marque só os escopos dos processos que for usar."
          ]
        },
        {
          "title": "Criar o integration profile",
          "path": __PROFILE_PATH,
          "steps": [
            "Na Core UI: New &gt; <strong>GitHub Cloud Integration Profile</strong>. No workspace: New, escolha <strong>GitHub Cloud</strong> e Continue.",
            "Preencha Display Name e os demais campos com o token gerado.",
            "Publique o perfil (o Status muda de Draft para Published)."
          ]
        }
      ],
      "validate": [
        "Os membros da organização e a atividade de cada um aparecem no SaaS License Management."
      ],
      "issues": [
        {
          "added": "2026-11-13", "level": "oficial", "status": "mudança", "date": "2026-09",
          "problem": "Depois do upgrade da Yokohama ou da Zurich para a Brazil, o perfil do GitHub Enterprise Cloud precisa ser reconfigurado",
          "fix": "A doc da Brazil pede para reconfigurar o integration profile e marcar o recurso opcional <strong>GitHub Spoke</strong> no Application Manager ao instalar o SaaS License Management. <em>Sugestão:</em> inclua no checklist do upgrade.",
          "src": { "title": "Integrate with GitHub Enterprise Cloud (docs oficiais)", "url": __SL + "integrate-github-cloud.html" }
        },
        {
          "added": "2026-11-26", "level": "oficial", "status": "ver KB", "date": "2026-03",
          "problem": "Integração configurada conforme a doc, mas o software model e a reclamation rule não são criados e as assinaturas importadas ficam sem Product, Publisher e Software Model; o <code>sys_outbound_http_log</code> mostra erro 404 numa das chamadas",
          "fix": "Segundo a KB, a causa é o token do GitHub sem os escopos exigidos (a API do GitHub devolve 404 em chamadas sem autorização suficiente, mesmo com o recurso existente). A resolução é revisar o integration profile pela doc e garantir as permissões do token. <em>Sugestão:</em> confira os escopos <code>read:org</code>, <code>repo</code> e <code>read:audit_log</code> antes de abrir chamado.",
          "src": { "title": "KB2904553: GitHub SaaS Integration Failing to Create Software Model and Download Subscriptions", "url": "https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB2904553" }
        }
      ],
      "docs": [
        { "title": "Integrate with GitHub Enterprise Cloud", "url": __SL + "integrate-github-cloud.html" },
        { "title": "Request SaaS License Management", "url": __SL + "request-saas-license-management.html" }
      ]
    },
    {
      "id": "openlm",
      "name": "OpenLM",
      "area": "Engenharia",
      "what": "Leva para o Software Asset Management o uso de licenças de engenharia (concorrentes) coletado pelo OpenLM nos servidores de licença: uso, negações (denials), atividade de usuários e alertas.",
      "app": "OpenLM Adapter Integration (Store) · Software Asset Management Professional for Engineering Applications",
      "builtBy": "App da ServiceNow Store (detalhes de setup na ficha do app); a parte de SAM é da ServiceNow",
      "compat": [
        "Exige o app Software Asset Management Professional for Engineering Applications (<code>sn_samp_eng_app</code>).",
        "O OpenLM se conecta a servidores de licença como FlexLM, Sentinel, Reprise, Autodesk, DSLS e IBM LUM.",
        "A doc da ServiceNow remete o setup do OpenLM à seção <strong>Supporting Links and Docs</strong> da página do OpenLM Adapter Integration na Store."
      ],
      "vendorSide": [
        "Ambiente OpenLM conectado aos servidores de licença de engenharia."
      ],
      "snSide": [
        "Papel de administrador do Software Asset Management para instalar e configurar."
      ],
      "setup": [
        {
          "title": "Instalar e configurar",
          "path": "ServiceNow Store · Guided Setup",
          "steps": [
            "Peça o Software Asset Management Professional for Engineering Applications.",
            "Instale o OpenLM Adapter Integration da Store.",
            "Configure pelo Guided Setup, seguindo os documentos da ficha do app na Store."
          ]
        }
      ],
      "validate": [
        "O dashboard <strong>Engineering License</strong> (Software asset analytics) mostra uso concorrente, picos diários e negações.",
        "Em License operations aparecem os servidores de licença e as licenças de engenharia descobertas."
      ],
      "issues": [],
      "docs": [
        { "title": "Engineering license management", "url": __SA + "concurrent-licenses.html" },
        { "title": "Engineering license servers", "url": __SA + "eng-license-server.html" }
      ]
    }
  ]
};
