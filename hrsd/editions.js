/* Radar HRSD — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
window.RADAR = {
  "editions": [
    {
      "id": 4,
      "date": "2026-12-29",
      "period": "22 a 29 dez/2026 (EmployeeWorks, Otto e correções da Store)",
      "summary": [
        {
          "tag": "upgrade",
          "module": "warn",
          "html": "<strong>EmployeeWorks Web App Extended</strong> agora é outro plugin: <code>sn_ex_emp_hub_mw_adv</code>. O ID antigo mudou de nome e virou app de apoio."
        },
        {
          "tag": "IA",
          "module": "warn",
          "html": "<strong>Casos de RH em respostas do Otto:</strong> um relato na Community aponta o Knowledge Graph como origem provável. Vale testar o acesso no seu portal."
        },
        {
          "tag": "EmployeeWorks",
          "module": "secops",
          "html": "<strong>Delegação planejada</strong> nas preferências e visões de itens abertos e concluídos em Tasks and Requests."
        },
        {
          "tag": "correções",
          "module": "secops",
          "html": "<strong>Recommended Actions 45.0.3 e Alumni Center 4.3.6</strong> corrigem acesso em RH e o perfil de ex-funcionários."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "EmployeeWorks"
          ],
          "kicker": "EmployeeWorks Web App Extended · dez/2026",
          "title": "O plugin do EmployeeWorks Extended mudou de ID",
          "rows": [
            [
              "O que mudou",
              "<ul><li>Até novembro, o nome ServiceNow EmployeeWorks Web App Extended era do plugin <code>sn_ex_emp_hub_adv</code>. Ele agora se chama <strong>Employee Experience Extended App Services</strong>, funciona como app de apoio e é instalado automaticamente.</li><li>O app a instalar daqui para frente é o novo <strong>ServiceNow EmployeeWorks Web App Extended</strong>, com o ID <code>sn_ex_emp_hub_mw_adv</code>.</li><li>O Employee Slate (built for Now Assist) passa a se chamar <strong>Now Assist Virtual Agent Web App</strong> (<code>sn_ex_emp_hub_na</code>).</li></ul>"
            ],
            [
              "Por que importa",
              "O mesmo nome já pertenceu a dois plugins. A ServiceNow orienta conferir o ID na Store, não só o nome. Configurações, dados e funções continuam iguais, segundo o post."
            ],
            [
              "Atenção",
              "<ul><li>Quem testou a versão de outubro ou novembro em subprodução ainda encontra essa versão na Store para instalar em produção.</li><li>Problema conhecido: antes da Australia Patch 10 ou da Brazil Patch 4, o ServiceNow Otto for Setup pode mostrar o nome antigo após instalar o Now Assist Virtual Agent Web App 1.7.2. O app funciona. A correção é atualizar a instância e instalar o Otto for Setup 7.0.0.</li></ul>"
            ]
          ],
          "suggestion": "Procure os dois IDs na lista de apps de cada instância e registre qual está instalado antes da próxima atualização. Troque também o ID em documentos de implantação e em pipelines que instalam o app pelo identificador.",
          "sources": [
            {
              "title": "EmployeeWorks and Now Assist Virtual Agent Web App: what to install starting December 2026",
              "url": "https://www.servicenow.com/community/sn-employeeworks-blog/employeeworks-and-now-assist-virtual-agent-web-app-what-to/ba-p/3630830",
              "note": "blog de funcionário ServiceNow, 22/12/2026"
            },
            {
              "title": "ServiceNow EmployeeWorks Web App Extended release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-esm-sn-employeeworks-web-app-extended.html",
              "note": "Store Version History, v1.0.2, 17/12/2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "EmployeeWorks"
          ],
          "kicker": "EmployeeWorks Web App · dez/2026",
          "title": "Delegação planejada e visão de itens abertos e concluídos",
          "rows": [
            [
              "Delegates",
              "<ul><li>A pessoa define um delegado com início e fim, em <strong>Preferences &gt; Delegates</strong>, e escolhe quais tarefas ele cobre. Em setembro só dava para delegar item a item.</li><li>A aba só aparece com o plugin <strong>Granular Delegation</strong> instalado e as regras configuradas. Quem já delega no Employee Center não precisa configurar nada novo.</li></ul>"
            ],
            [
              "Tasks and Requests",
              "Um controle no topo mostra se a lista é de itens abertos ou finalizados. Sem tarefas abertas, a página pode abrir direto na aba Requests, e o admin liga ou desliga essa troca na própria página."
            ],
            [
              "Microsites",
              "Os microsites do Employee Center Pro podem ser reutilizados nas páginas de tópico. A doc pede para revisá-los no modo escuro, que o Employee Center não tinha, e avisa que cores fixadas pelo autor podem sobrepor o tema."
            ]
          ],
          "suggestion": "Antes das férias coletivas ou de licenças longas, combine com os gestores o uso da delegação com datas, para aprovações de RH não ficarem paradas. Confira nas regras quais tarefas sensíveis de RH podem ser delegadas.",
          "sources": [
            {
              "title": "What's New in ServiceNow EmployeeWorks Web App (December 2026)",
              "url": "https://www.servicenow.com/community/sn-employeeworks-blog/what-s-new-in-servicenow-employeeworks-web-app-december-2026/ba-p/3630823",
              "note": "blog de funcionário ServiceNow, 22/12/2026"
            },
            {
              "title": "Delegates",
              "url": "https://www.servicenow.com/docs/r/employee-service-management/employee-experience-foundation/delegates-empworks.html",
              "note": "docs oficiais, atualizado em 22/12/2026"
            },
            {
              "title": "Microsites",
              "url": "https://www.servicenow.com/docs/r/employee-service-management/va-web-app-extended-microsites.html",
              "note": "docs oficiais, atualizado em 09/12/2026"
            }
          ],
          "howto": [
            {
              "featured": true,
              "title": "ajustar ou desligar os Favoritos no EmployeeWorks",
              "release": "Brazil, versões de dezembro/2026 do EmployeeWorks Web App",
              "basis": "Procedimento \"Configure Favorites\" da documentação oficial.",
              "prereqs": [
                "Role <code>admin</code>.",
                "Os Favoritos vêm ligados por padrão."
              ],
              "path": "All &gt; AI Experience &gt; ServiceNow EmployeeWorks Web App",
              "steps": [
                "Navegue até <strong>All &gt; AI Experience &gt; ServiceNow EmployeeWorks Web App</strong>.",
                "Abra a aba <strong>AI Experience Properties</strong> e selecione a propriedade de favoritos.",
                "Para desligar, defina <code>enable</code> como <code>false</code> no campo <strong>Value</strong>.",
                "Para trocar o ícone, defina <code>icon</code> com o nome de um ícone.",
                "Para renomear a página, defina <code>title</code> com um nome diferente de Favorites.",
                "Salve e confira o resultado no portal."
              ],
              "note": "Desligar esconde a ação de favoritar, o item da barra lateral e a página Favorites. Se você usa outro dos plugins compatíveis, repita os passos nele. <em>Sugestão:</em> em portais em português, aproveite o <code>title</code> para traduzir o nome da página.",
              "docUrl": "https://www.servicenow.com/docs/r/employee-service-management/employee-experience-foundation/eslate-configure-favorites.html"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "IA (Otto)",
            "Case and Knowledge"
          ],
          "kicker": "Otto e AI Search no Employee Center · Community, 25/12/2026",
          "title": "Casos de RH podem aparecer em respostas do Otto no Employee Center",
          "rows": [
            [
              "O relato",
              "Um cliente viu dados de HR Case em respostas geradas pelo Otto na busca do <code>/esc</code>, mesmo sem HR Case entre as fontes do Search Profile. O log do prompt trazia a seção \"KG_INFORMATION (HR Case)\"."
            ],
            [
              "O que a ServiceNow respondeu",
              "<ul><li>Um funcionário apontou o <strong>Knowledge Graph</strong> como origem provável: os Summary Genius Results podem usar esse conteúdo além das fontes indexadas.</li><li>Ele ressalva que isso não prova que aqueles casos deveriam ser visíveis para quem buscou. Se a pessoa recebeu dados de um caso que não pode ler, a orientação é tratar como possível exposição, guardar as evidências e abrir um caso no suporte.</li></ul>"
            ],
            [
              "O que dá para ajustar",
              "<ul><li>Rever o schema do Knowledge Graph usado pela experiência ou desativar o Summary Genius Result afetado.</li><li>O KB2925695 cita a propriedade <code>sn_ais_assist.disable_knowledge_graph_nlq_on_portal</code>. O artigo trata de registros de usuário na busca do portal e avisa que ela também desliga o Knowledge Graph no Virtual Agent, no Now Assist Panel e nos Genius Results.</li></ul>"
            ]
          ],
          "suggestion": "É um relato único e ainda sem solução aceita. Mesmo assim, faça um teste simples em subprodução: busque o mesmo assunto como o dono do caso e como alguém sem acesso, e compare as respostas e o log do prompt.",
          "sources": [
            {
              "title": "HR Cases Appearing in Otto-Generated Answers in Employee Center",
              "url": "https://www.servicenow.com/community/hrsd-forum/hr-cases-appearing-in-otto-generated-answers-in-employee-center/td-p/3631512",
              "note": "fórum HRSD, com resposta de funcionário ServiceNow, 25/12/2026"
            },
            {
              "title": "KB2925695: User Records are searchable on portal when Knowledge Graph is enabled",
              "url": "https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB2925695",
              "note": "ServiceNow Support"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "IA (Otto)",
            "EmployeeWorks"
          ],
          "kicker": "IA desligada por padrão · versões de dez/2026",
          "title": "Release notes divergem sobre a IA que já está em uso",
          "rows": [
            [
              "O que dizem",
              "<ul><li><strong>Otto for HRSD 13.7.1:</strong> os workflows em uso param de rodar até serem ativados.</li><li><strong>EmployeeWorks Web App 1.7.1:</strong> muitos recursos de IA passam a vir desligados, mas os que estão em uso <strong>continuam ligados</strong> após o upgrade.</li></ul>"
            ],
            [
              "Por que importa",
              "Para RH, a nota específica do Otto for HRSD é a mais restritiva e segue publicada assim. O alerta da edição nº 3 continua valendo."
            ]
          ],
          "suggestion": "Não conte com nenhum dos dois comportamentos. Anote o estado das skills, dos agentes e dos workflows antes de atualizar em subprodução e compare depois.",
          "sources": [
            {
              "title": "EmployeeWorks Web App Version 1.7.1",
              "url": "https://www.servicenow.com/docs/r/release-notes/employeeworks-rn-2026-12.html",
              "note": "release notes da Brazil, atualizado em 14/12/2026"
            },
            {
              "title": "ServiceNow Otto for HRSD release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hr-now-assist-hrsd.html",
              "note": "Store Version History, v13.7.1, 17/12/2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Case and Knowledge",
            "Employee Center"
          ],
          "kicker": "ServiceNow Store · dez/2026",
          "title": "Correções em Recommended Actions, Alumni Center e Employee Profile",
          "rows": [
            [
              "Recommended Actions 45.0.3",
              "<ul><li>Corrige o acesso às recomendações em HRSD quando o processamento assíncrono está ligado.</li><li>A ação Open record abre o formulário certo para subtipos de caso filho.</li><li>Abrir a janela de Add link in worknote não conclui mais a orientação.</li></ul>"
            ],
            [
              "Alumni Center 4.3.6",
              "Ex-funcionários passam a conseguir atualizar seus dados pessoais no perfil e ver todos os seus casos no painel lateral do HR Case. O item Get Support aparece na posição certa e abre a janela de suporte."
            ],
            [
              "Employee Profile 14.3.4",
              "Corrige problemas no widget My Team e nos campos Assignable by."
            ]
          ],
          "suggestion": "Se o time desistiu das Recommended Actions porque elas não apareciam nos casos de RH, vale testar de novo após atualizar. No Alumni Center, teste com um usuário externo real, não com um admin.",
          "sources": [
            {
              "title": "Recommended Actions release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-csm-rec-actions.html",
              "note": "Store Version History, 17/12/2026"
            },
            {
              "title": "Alumni Center release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hr-alumni-service-center.html",
              "note": "Store Version History, 17/12/2026"
            },
            {
              "title": "Employee Profile release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hr-employee-profile.html",
              "note": "Store Version History, 17/12/2026"
            }
          ]
        }
      ],
      "notes": "Nenhum app de HR da Store recebeu versão nova depois de 17/12/2026. As correções do último item são daquela leva e não tinham entrado na edição nº 3. Os dois posts do EmployeeWorks saíram em 22/12, dia da edição anterior."
    },
    {
      "id": 3,
      "date": "2026-12-22",
      "period": "25 nov a 22 dez/2026 (versões da ServiceNow Store e EmployeeWorks)",
      "summary": [
        {
          "tag": "ação",
          "module": "warn",
          "html": "<strong>Otto for HRSD 13.7.1:</strong> skills, AI agents e agentic workflows de RH passam a vir desligados. Workflows em uso param até alguém ativá-los de novo."
        },
        {
          "tag": "mobile",
          "module": "secops",
          "html": "<strong>EmployeeWorks no Now Mobile</strong> está em disponibilidade geral, sem app novo para instalar."
        },
        {
          "tag": "EmployeeWorks",
          "module": "secops",
          "html": "<strong>Favoritos, microsites e jornadas unificadas</strong> chegam ao EmployeeWorks nas versões de dezembro."
        },
        {
          "tag": "casos",
          "module": "secops",
          "html": "<strong>Agent Workspace for HR 4.7.0:</strong> resumo do histórico de casos de Employee Relations da pessoa envolvida."
        },
        {
          "tag": "integração",
          "module": "secops",
          "html": "<strong>Workday HR spoke 3.3.0 e SuccessFactors spoke 4.13.1</strong> corrigem perda de registros, paginação e mapeamento de campos."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "IA (Otto)",
            "Case and Knowledge"
          ],
          "alert": true,
          "kicker": "ServiceNow Otto for HRSD · Store 13.7.1 (dez/2026)",
          "title": "IA de RH passa a vir desligada, e o que está em uso para até ser ativado",
          "rows": [
            [
              "O que mudou",
              "<ul><li>As skills, os AI agents e os agentic workflows de RH agora são entregues <strong>desligados por padrão</strong>.</li><li>Segundo a release note, os workflows em uso hoje <strong>param de rodar até serem ativados</strong> no Now Assist Admin ou no AI Agent Studio.</li></ul>"
            ],
            [
              "Também nesta versão",
              "<ul><li>Artigos de conhecimento de RH e seus anexos podem ser normalizados e indexados por intenção, para respostas mais precisas.</li><li>A detecção de temas sensíveis reconhece relatos de autolesão, depressão e divórcio, e oferece um agente humano ou um caso confidencial. Perguntas genéricas de RH deixam de ser marcadas como sensíveis.</li><li>Agentes de RH não alcançam mais registros fora do escopo autorizado.</li><li>A HR Case Summarization passa a funcionar no Google Gemini.</li></ul>"
            ]
          ],
          "suggestion": "Antes de atualizar, liste as skills, os agentes e os workflows de RH que estão ativos. Atualize primeiro em subprodução, reative o que for necessário e teste. Em produção, combine a reativação na mesma janela da atualização, para o RH não ficar sem o recurso.",
          "sources": [
            {
              "title": "ServiceNow Otto for HRSD release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hr-now-assist-hrsd.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "EmployeeWorks"
          ],
          "kicker": "EmployeeWorks Web App · Now Mobile",
          "title": "EmployeeWorks chega ao celular em disponibilidade geral",
          "rows": [
            [
              "O que mudou",
              "A experiência do EmployeeWorks agora está em disponibilidade geral dentro do Now Mobile. O admin pode defini-la como padrão, deixar o usuário alternar com a experiência clássica ou limitar o acesso por role."
            ],
            [
              "Atenção",
              "<ul><li>O EmployeeWorks Web App precisa estar configurado antes.</li><li>As notificações são só dentro do app. Não há push nem uso offline, e a doc orienta desativar o push do Now Mobile.</li><li>Experiências customizadas do Now Mobile precisam ser refeitas para o EmployeeWorks. Elas seguem acessíveis pelo experience switcher.</li></ul>"
            ]
          ],
          "suggestion": "Comece com um grupo piloto por role e com o experience switcher ligado. Se o RH depende de push para lembrar tarefas de onboarding ou aprovações, avalie esse ponto antes de tornar o EmployeeWorks a experiência padrão.",
          "sources": [
            {
              "title": "EmployeeWorks is now generally available on mobile",
              "url": "https://www.servicenow.com/community/sn-employeeworks-articles/employeeworks-is-now-generally-available-on-mobile/ta-p/3601521",
              "note": "funcionário ServiceNow na Community, atualizado em 02/12/2026"
            },
            {
              "title": "What's New in ServiceNow EmployeeWorks Web App (November 2026)",
              "url": "https://www.servicenow.com/community/sn-employeeworks-blog/what-s-new-in-servicenow-employeeworks-web-app-november-2026/ba-p/3619154",
              "note": "blog de funcionário ServiceNow, 08/11/2026"
            },
            {
              "title": "ServiceNow EmployeeWorks Web App Mobile Experience",
              "url": "https://www.servicenow.com/docs/r/employee-service-management/employee-experience-foundation/employeeworks-mobile-experience.html",
              "note": "docs oficiais, atualizado em 17/12/2026"
            }
          ],
          "howto": [
            {
              "featured": true,
              "title": "ligar o EmployeeWorks no Now Mobile",
              "release": "Brazil Patch 02 ou Australia Patch 8, e posteriores",
              "basis": "Procedimento \"Set up mobile experience from ServiceNow EmployeeWorks Web App Configuration console\" da documentação oficial.",
              "prereqs": [
                "Roles <code>mobile_admin</code> e <code>mobile_admin_experience</code>.",
                "EmployeeWorks Web App já configurado.",
                "Em versões anteriores (Brazil Patch 00 e 01, Australia Patch 7 e anteriores, Zurich Patch 13), a doc manda seguir o setup manual."
              ],
              "path": "ServiceNow EmployeeWorks Web App &gt; Configure &gt; Mobile Experience &gt; Mobile setup",
              "steps": [
                "Em <code>sys_properties.list</code>, habilite a propriedade <code>sn_ex_emp_hub_mw.enable_mobile_experience</code>.",
                "Navegue até <strong>ServiceNow EmployeeWorks Web App &gt; Configure</strong>.",
                "Em <strong>Mobile Experience</strong>, selecione <strong>Mobile setup</strong>.",
                "Habilite <strong>Make EmployeeWorks available on mobile</strong>.",
                "Em <strong>Define roles below to limit access to specific groups</strong>, indique quem pode usar.",
                "Se quiser que ele abra por padrão, habilite <strong>Set EmployeeWorks as default mobile experience</strong>.",
                "Para permitir a troca com a experiência clássica, selecione <strong>Enable experience switcher</strong>.",
                "Selecione <strong>Mark as configured</strong>."
              ],
              "note": "Se o switcher não aparecer, a doc de suporte pede que o usuário saia e entre de novo no app. <em>Sugestão:</em> no piloto, preencha as roles e deixe a opção de experiência padrão desligada.",
              "docUrl": "https://www.servicenow.com/docs/r/employee-service-management/employee-experience-foundation/configure-mobile-experience-of-employeeworks.html"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "EmployeeWorks",
            "Lifecycle"
          ],
          "kicker": "EmployeeWorks e jornadas · versões de dezembro/2026",
          "title": "Favoritos, microsites e jornadas em lista única no EmployeeWorks",
          "rows": [
            [
              "EmployeeWorks",
              "<ul><li><strong>Favoritos</strong> para artigos, itens de catálogo, páginas de tópico e apps, com página própria. Os favoritos do Employee Center já aparecem lá.</li><li><strong>Microsites</strong> publicados direto nas páginas de tópico, pelo fluxo do Content Publishing.</li><li>Página de notícias e eventos renovada, com comentários, reações e RSVP com lista de espera.</li><li>A disponibilidade dos delegados aparece na aba de preferências.</li></ul>"
            ],
            [
              "Jornadas",
              "<ul><li><strong>Employee Journeys 1.3.0:</strong> jornadas e casos de lifecycle events em uma lista única, com filtro por estado e o que exige atenção primeiro. Gestores caem direto nas jornadas do time, e mentores veem na aba Teams as jornadas em que participam.</li><li><strong>Journey designer 7.9.0:</strong> cria o registro Journey Progress também para casos de lifecycle events avulsos, com um job agendado que preenche a data de vencimento mais antiga.</li></ul>"
            ],
            [
              "Versões",
              "Employee Slate for Moveworks 1.7.1, Employee Slate for Otto 1.7.2 e Employee Slate Advanced 2.6.1 (microsites e notícias estão no Advanced)."
            ]
          ],
          "suggestion": "Um microsite de onboarding ou de benefícios em uma página de tópico pode substituir páginas soltas de intranet. Para quem usa lifecycle events sem jornadas, a lista única dá ao gestor uma visão que antes ficava espalhada.",
          "sources": [
            {
              "title": "Employee Slate for Moveworks release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-esm-employee-slate-for-moveworks.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            },
            {
              "title": "Employee Slate for Otto release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-esm-employee-slate-for-now-assist.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            },
            {
              "title": "Employee Slate Advanced release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-esm-employee-slate-advanced.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            },
            {
              "title": "Employee Journeys for EmployeeWorks and Employee Slate release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-esm-employee-journeys-employeeworks-employee-slate.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            },
            {
              "title": "Journey designer release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hr-journey-designer.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Case and Knowledge",
            "Employee Center"
          ],
          "kicker": "Agent Workspace for HR 4.7.0 · Manager Hub 4.10.6 (dez/2026)",
          "title": "Histórico de Employee Relations no workspace e correções no Manager Hub",
          "rows": [
            [
              "Agent Workspace",
              "<ul><li><strong>Novo:</strong> a ação Case History resume os casos anteriores de Employee Relations de uma pessoa envolvida.</li><li><strong>Corrigido:</strong> as work notes digitadas não somem mais ao trocar o HR service na criação do caso, e o formulário Report Knowledge Gap ganhou o botão Save.</li><li>A linha do tempo dos casos de Employee Relations não ocupa mais espaço fixo no topo.</li></ul>"
            ],
            [
              "Manager Hub",
              "<ul><li>O card Upcoming Team Events atualiza os detalhes ao navegar entre eventos.</li><li>As fotos do time aparecem quando há anexo de foto, mesmo com o campo principal vazio.</li><li>O botão Generate mostra o texto traduzido em idiomas diferentes do inglês.</li></ul>"
            ]
          ],
          "suggestion": "O resumo de histórico expõe dados sensíveis de Employee Relations. Revise quem tem acesso a esses casos antes de liberar a ação. Quem usa o Manager Hub em português deve testar os botões traduzidos após atualizar.",
          "sources": [
            {
              "title": "Agent Workspace for HR Case Management release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hr-agent-workspace-hr-case-mgmt.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            },
            {
              "title": "Manager Hub release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hr-manager-hub.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Integrações"
          ],
          "kicker": "Integration Hub · spokes de dezembro/2026",
          "title": "Workday e SuccessFactors: correções em dados que podiam se perder",
          "rows": [
            [
              "Workday HR spoke 3.3.0",
              "<ul><li>Corrige registros W-4 de contingent workers descartados enquanto a ação informava sucesso.</li><li>Corrige o mapeamento de saída de ações como Look up Workers Stream.</li><li>Traz duas ações com autenticação pessoal: detalhes de licença e de folga.</li></ul>"
            ],
            [
              "SuccessFactors spoke 4.13.1",
              "<ul><li>Corrige a paginação, que da página 2 em diante enviava o ID da sessão como \"undefined\".</li><li>Corrige campos trocados em Look up Worker Profiles Stream e Look up Users.</li><li>Corrige ações com campos de data e hora na Brazil.</li></ul>"
            ],
            [
              "AI agents dos spokes",
              "Workday HR, SuccessFactors, Oracle HCM, Docusign, OneDrive e Entra ID passam a trazer os AI agents <strong>inativos por padrão</strong>."
            ]
          ],
          "suggestion": "Depois de atualizar, rode uma carga completa em subprodução e compare a contagem de pessoas com a do sistema de origem. Falhas que retornam sucesso não aparecem no log de erro. Os detalhes por integração estão no guia de integrações deste módulo.",
          "sources": [
            {
              "title": "Workday HR spoke release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-integrationhub-rn-workday-hr.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            },
            {
              "title": "SuccessFactors spoke release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-integrationhub-rn-successfactors.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            },
            {
              "title": "Oracle HCM Cloud spoke release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-integrationhub-rn-oracle-hcm-cloud-spoke.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            },
            {
              "title": "Docusign eSignature Spoke release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-integrationhub-rn-docusign.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            },
            {
              "title": "Microsoft OneDrive spoke release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-integrationhub-rn-onedrive-spoke.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            },
            {
              "title": "Microsoft Entra ID Spoke release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-integrationhub-rn-ms-azure-ad-spoke.html",
              "note": "Store Version History, atualizado em 17/12/2026"
            }
          ]
        }
      ],
      "notes": "As release notes da família Brazil de Employee Center e Employee Center Pro não mudaram desde setembro. As novidades vêm dos apps da ServiceNow Store publicados em 17/12/2026 e da Community. O blog do EmployeeWorks é de 08/11 e não tinha entrado nas edições anteriores; a página de disponibilidade no mobile foi atualizada em 02/12. Employee Center, Employee Center Pro, Content Publishing e Content Experiences só receberam versões de compatibilidade em dezembro."
    },
    {
      "id": 2,
      "date": "2026-11-24",
      "period": "14 a 24 nov/2026 (versões da ServiceNow Store)",
      "summary": [
        {
          "tag": "IA",
          "module": "secops",
          "html": "<strong>Otto for Employee Experience 4.4.4:</strong> Claude Sonnet 4.6 e Google Flash 3.5 viram o padrão da skill de resumo, e os modelos antigos saem."
        },
        {
          "tag": "integração",
          "module": "secops",
          "html": "<strong>Cornerstone OnDemand 1.5.3:</strong> corrige texto traduzido que não aparecia e a classe utilitária que não podia ser customizada."
        },
        {
          "tag": "Store",
          "module": "secops",
          "html": "<strong>Manutenção:</strong> Employee experience taxonomy 28.3.1 com suporte à Brazil, Impact Value Management - HR 5.1.1 com correção na coleta de dados."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "IA (Otto)",
            "Employee Center"
          ],
          "kicker": "ServiceNow Otto for Employee Experience · Store 4.4.4 (nov/2026)",
          "title": "Novos modelos padrão na skill de resumo do Otto for Employee Experience",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Claude Sonnet 4.6</strong> e <strong>Google Flash 3.5</strong> passam a ser os modelos padrão da skill de resumo.</li><li>Os modelos mais antigos de Claude e Google Flash foram retirados.</li></ul>"
            ],
            [
              "Por que importa",
              "A skill de resumo do app é a de Company News and Events, lançada na versão 2.0.3. Trocar o modelo pode mudar o tamanho e o tom dos resumos que o colaborador vê no Employee Center."
            ]
          ],
          "suggestion": "Depois de atualizar o app, compare alguns resumos de notícias e eventos com os de antes. Se a comunicação interna tem um padrão de texto, valide com ela antes de liberar em produção. Se a instância apontava a skill para um modelo antigo, confira se ela continua funcionando.",
          "sources": [
            {
              "title": "ServiceNow Otto for Employee Experience release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hr-now-assist-employee-experience.html",
              "note": "Store Version History, atualizado em 19/11/2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Integrações",
            "Employee Center"
          ],
          "kicker": "ServiceNow Store · versões de novembro/2026",
          "title": "Correções no Cornerstone OnDemand e apps prontos para a Brazil",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>HR Service Delivery Integration with Cornerstone OnDemand 1.5.3:</strong> corrige o texto traduzido que não era exibido corretamente e a classe utilitária que não podia ser customizada.</li><li><strong>Employee experience taxonomy 28.3.1:</strong> atualização para suportar a release Brazil.</li><li><strong>Impact Value Management - HR 5.1.1:</strong> resolve um problema no Data Collection app de HRSD. Compatível com Zurich, Australia e Brazil.</li></ul>"
            ],
            [
              "Também atualizados",
              "Content Publishing (37.6.4), Content Experiences (33.3.4), Content Analytics (31.1.1) e Performance Analytics - Portal Analytics (30.2.2), só para suportar as versões mais novas dos apps dependentes."
            ]
          ],
          "suggestion": "Quem usa a Cornerstone com títulos de treinamento em vários idiomas deve priorizar a 1.5.3, que segue as correções de localização da 1.4.1. Para quem planeja o upgrade para a Brazil, inclua a taxonomia 28.3.1 no pacote de apps da Store a atualizar.",
          "sources": [
            {
              "title": "HR Service Delivery Integration with Cornerstone OnDemand release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hr-integration-with-cornerstone-ondemand.html",
              "note": "Store Version History, atualizado em 19/11/2026"
            },
            {
              "title": "Employee experience taxonomy release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hr-employee-exp-taxonomy.html",
              "note": "Store Version History, atualizado em 19/11/2026"
            },
            {
              "title": "Impact Value Management - HR release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hr-impact-value-mgmt-hr.html",
              "note": "Store Version History, atualizado em 19/11/2026"
            }
          ]
        }
      ],
      "notes": "Semana curta: as release notes da família Brazil de HRSD, Employee Center, Employee Center Pro e EmployeeWorks não mudaram desde setembro. As novidades vêm das versões de apps de HR na ServiceNow Store publicadas em 19/11/2026. Não houve procedimento oficial novo para virar tutorial nesta edição."
    },
    {
      "id": 1,
      "date": "2026-11-13",
      "period": "release Brazil (set a nov/2026, edição de estreia)",
      "summary": [
        {
          "tag": "IA",
          "module": "secops",
          "html": "<strong>Respostas de atividade geradas por IA</strong> para work notes e comentários em casos de RH, e um agente que acelera a implantação do HRSD."
        },
        {
          "tag": "EmployeeWorks",
          "module": "secops",
          "html": "<strong>EmployeeWorks Web App</strong> com tarefas redesenhadas e assinatura eletrônica (credenciais a partir do Australia Patch 8 e do Brazil Patch 2)."
        },
        {
          "tag": "deprecação",
          "module": "warn",
          "html": "<strong>Saem:</strong> HRSD Process Mining Content Pack, Virtual Agent Conversations de RH e Issue Auto resolution for HR."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "Case and Knowledge",
            "IA (Otto)"
          ],
          "kicker": "Case and Knowledge Management · Brazil Early Availability",
          "title": "IA nas respostas de casos e um agente de implantação",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Geração de respostas de atividade com IA:</strong> cria, revisa e refina work notes e comentários em casos de RH.</li><li><strong>HR Service Delivery Implementation agent:</strong> encurta o caminho entre a instalação e um HRSD funcionando, com uma experiência de administração centralizada e baseada em IA.</li></ul>"
            ]
          ],
          "suggestion": "Para as respostas com IA, defina com o time de RH um tom de voz e quando o agente deve revisar antes de enviar. Em casos sensíveis (desligamento, saúde, assédio), a revisão humana deve ser obrigatória.",
          "sources": [
            {
              "title": "HR Service Delivery · Brazil Early Availability",
              "url": RN + "hr-service-delivery-rn-2026-09.html",
              "note": "docs oficiais"
            }
          ],
          "howto": [
            {
              "featured": true,
              "title": "ativar a geração de respostas com IA nos casos de RH",
              "release": "Brazil · Otto for HRSD",
              "basis": "Procedimento \"Configure Activity Response Generation for HR Case\" da documentação oficial.",
              "prereqs": [
                "Role <code>sn_hr_core.admin</code>."
              ],
              "path": "All &gt; Now Assist Admin &gt; Skills",
              "steps": [
                "Selecione o workflow <strong>Employee</strong> e o produto <strong>HRSD</strong>.",
                "Na skill <strong>Activity Response Generation for HR case</strong>, selecione <strong>Activate skill</strong>.",
                "Em <strong>General details</strong>, ajuste nome e descrição.",
                "Em <strong>Choose Inputs</strong>, revise os campos usados (tabela HR case: Description, Short Description, Additional comments, Work notes, State e Priority).",
                "Em <strong>Define availability</strong>, deixe sempre disponível ou defina condições.",
                "Em <strong>Define access</strong> e <strong>Select display</strong>, escolha quem pode usar. O padrão é <code>sn_hr_core.case_writer</code>."
              ],
              "note": "Cada etapa do setup guiado tem <strong>Save and continue</strong>. Papéis criados depois do upgrade precisam ser adicionados à mão nas duas etapas de acesso, e só aparecem em Select display os papéis incluídos em Define access. <em>Sugestão:</em> restrinja o acesso a um grupo piloto antes de liberar para todo o RH.",
              "docUrl": "https://www.servicenow.com/docs/r/employee-service-management/now-assist-for-hrsd/now-assist-hrsd-activity.html"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "EmployeeWorks",
            "Lifecycle"
          ],
          "kicker": "Case and Knowledge Management · Brazil Early Availability",
          "title": "EmployeeWorks Web App redesenhado e assinatura eletrônica",
          "rows": [
            [
              "O que mudou",
              "O EmployeeWorks Web App ganhou interface redesenhada e ajuda por chat com IA para os tipos de tarefa Approval, Checklist, E-signature, Schedule a meeting, Mark When Complete, Upload documents, URL e View video. Com a assinatura eletrônica, o colaborador assina documentos com segurança e a cópia assinada é salva automaticamente no registro dele."
            ],
            [
              "Atenção",
              "<ul><li>Alguns registros de Restricted Caller Access (RCA) exigem aprovação manual para o recurso funcionar.</li><li>As credenciais de e-signature só são suportadas a partir do <strong>Australia Patch 8</strong> e do <strong>Brazil Patch 2</strong>.</li><li>Plugins necessários: licença do EmployeeWorks Web App, Case and Knowledge Management for EmployeeWorks e E-signature for EmployeeWorks.</li></ul>"
            ]
          ],
          "suggestion": "A assinatura eletrônica cabe bem em admissão (contrato, termos de confidencialidade) e em mudanças de cargo. Confira a versão de patch da instância antes de prometer o recurso ao RH, e valide com o jurídico a validade da assinatura para cada tipo de documento.",
          "sources": [
            {
              "title": "HR Service Delivery · Brazil Early Availability",
              "url": RN + "hr-service-delivery-rn-2026-09.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Deprecações"
          ],
          "alert": true,
          "kicker": "HR Service Delivery · release Brazil",
          "title": "Três recursos de HRSD descontinuados",
          "rows": [
            [
              "O que saiu",
              "<ul><li><strong>HRSD Process Mining Content Pack</strong> (<code>com.sn_hr_process_optimization</code>): descontinuado. O Process Mining Content Pack unificado substitui e é instalado automaticamente no upgrade. O antigo continua ativo, e as configurações migram sozinhas.</li><li><strong>Virtual Agent Conversations no HRSD:</strong> descontinuado e indisponível para novas ativações.</li><li><strong>Issue Auto resolution for HR:</strong> descontinuado e indisponível para novas ativações.</li></ul>"
            ],
            [
              "Substituição",
              "Para Virtual Agent Conversations e Issue Auto resolution, as release notes apontam os SKUs \"AI Native\" como a experiência atual."
            ]
          ],
          "suggestion": "Se o RH usa conversas de Virtual Agent ou a resolução automática, essas configurações não podem mais ser ativadas em instâncias novas e não vão evoluir. Leve o tema ao account team para entender o que muda de licença com os SKUs AI Native.",
          "sources": [
            {
              "title": "HR Service Delivery · Brazil Early Availability",
              "url": RN + "hr-service-delivery-rn-2026-09.html",
              "note": "docs oficiais"
            }
          ]
        }
      ],
      "notes": "Edição de estreia montada a partir das release notes oficiais da família Brazil. As release notes de Employee Center e do Otto for HRSD também foram consultadas, sem novidade relevante além de melhorias de acessibilidade. O guia de integrações deste módulo entra numa próxima versão."
    }
  ],
  "events": [
    {
      "date": "2027-01-27",
      "module": "secops",
      "title": "Employee Experience Confidential Roadmap (webinar)",
      "detail": "Webinar trimestral da ServiceNow com destaques do roadmap de 2027 e Q&amp;A. Há sessões em 27 e 28/01. Exige inscrição com e-mail corporativo e está sob NDA. As datas podem mudar.",
      "url": "https://www.servicenow.com/community/sn-employeeworks-articles/servicenow-employee-experience-confidential-roadmap-webinars/ta-p/2540056"
    }
  ]
};
