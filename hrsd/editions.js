/* Radar HRSD — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
window.RADAR = {
  "editions": [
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
