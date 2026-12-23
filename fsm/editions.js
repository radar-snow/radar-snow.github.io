/* Radar FSM — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
var ST = "https://www.servicenow.com/docs/r/store-release-notes/";
window.RADAR = {
  "editions": [
    {
      "id": 2,
      "date": "2026-12-23",
      "period": "14/11 a 23/12/2026 (Store de novembro e dezembro)",
      "summary": [
        {
          "tag": "upgrade",
          "module": "warn",
          "html": "<strong>IA do FSM agora vem desligada:</strong> a partir do Otto for FSM 11.3.0, agentes, workflows e skills chegam inativos em instalações novas. Upgrade mantém o que já estava ligado. O mínimo passa a ser Australia Patch 10 ou Brazil Patch 4."
        },
        {
          "tag": "dispatch",
          "module": "secops",
          "html": "<strong>Dispatcher Workspace 31.2.0 e 30.4.0:</strong> pacote grande de correções em arrastar e soltar, calendário, fuso horário e filtros de recursos."
        },
        {
          "tag": "capacidade",
          "module": "secops",
          "html": "<strong>Capacity and Reservations 30.3.1:</strong> agendamentos por capacidade passam a reservar capacidade desde o estado Draft."
        },
        {
          "tag": "otimização",
          "module": "secops",
          "html": "<strong>Schedule Optimization 30.0.5:</strong> intraday roda no horário, ignora tarefas travadas e trata melhor crews e bundles."
        },
        {
          "tag": "território",
          "module": "secops",
          "html": "<strong>Territory Planning 31.1.3:</strong> o dispatch group da tarefa passa a acompanhar o território. Um grupo que não pertence a ele é limpo."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": ["IA (Otto)"],
          "kicker": "ServiceNow Otto for FSM · v11.3.0 (dezembro) e v11.2.1 (novembro)",
          "title": "Agentes e skills de IA do FSM passam a vir desligados",
          "rows": [
            ["O que mudou", "<ul><li><strong>Desligado por padrão (11.3.0):</strong> todo agente, agentic workflow e skill de FSM vem inativo na instalação, inclusive na descoberta pelo chat. Isso inclui os agentes Parts Audit e Create work order, os workflows Validate parts e Create a work order e as skills de asset matching.</li><li><strong>Upgrade preserva a configuração:</strong> o que já estava ligado continua ligado. Os registros de liga/desliga dos agentes e workflows deixaram de ser bloqueados, então o admin pode alterá-los.</li><li><strong>Requisito mínimo:</strong> Australia Patch 10 ou Brazil Patch 4.</li><li><strong>KB generation</strong> não depende mais da assinatura FSM - Advanced.</li><li><strong>Resumo de work order task:</strong> cobre todos os estados, inclusive Cancelled, On Hold e customizados, e inclui respostas de Smart Assessment dos tipos Number, Checkbox, Reference e Attachment. Também não afirma mais que informações foram enviadas por e-mail.</li><li><strong>Modelos (11.2.1):</strong> skills e agentes migraram dos modelos descontinuados April e GPT OSS para o GEMA, hospedado pela ServiceNow.</li></ul>"],
            ["Por que importa", "Quem instalar o app do zero não verá nenhuma IA funcionando até ativar cada peça. A doc avisa que ligar uma não liga as outras: a ordem é skill, depois agente, depois workflow."]
          ],
          "suggestion": "Inclua a ativação no roteiro de go-live e nos testes de cada ambiente: um ambiente novo e um atualizado podem se comportar de forma diferente com a mesma versão. Antes do upgrade, confira o patch da instância e registre quais agentes e skills estão ligados.",
          "howto": [
            {
              "featured": true,
              "title": "ativar uma skill do Otto for FSM",
              "release": "Brazil · Otto for FSM (dezembro/2026)",
              "basis": "Procedimento \"Configure ServiceNow Otto for Field Service Management (FSM)\" da documentação oficial.",
              "prereqs": [
                "Roles <code>wm_admin</code> e <code>sn_aia.admin</code>.",
                "Plugin ServiceNow Otto for FSM (<code>sn_fsm_gen_ai</code>) instalado.",
                "Painel do ServiceNow Otto ligado na instância. Para uso no mobile, o assistente ServiceNow Otto Virtual Agent for FSM precisa estar ativo."
              ],
              "path": "All &gt; AI Admin Hub &gt; AI Skills",
              "steps": [
                "Selecione <strong>Customer</strong> e depois <strong>FSM</strong>.",
                "No card da feature desejada (Work Order Task, Knowledge, Chat ou Parts validation), selecione <strong>View details</strong>.",
                "Em <strong>All available skills</strong>, selecione <strong>Activate skill</strong>.",
                "Escolha os inputs ou triggers da skill e selecione <strong>Save and continue</strong>.",
                "Defina a disponibilidade: <strong>Skill is always available</strong> ou <strong>Customize skill availability</strong>. Selecione <strong>Save and continue</strong>.",
                "Escolha onde exibir: <strong>In-product</strong> (app Mobile Agent) ou <strong>ServiceNow Otto panel</strong>. Selecione <strong>Save and continue</strong>.",
                "Revise as escolhas e selecione <strong>Activate</strong>.",
                "Só para Work Order Task Summarization: habilite também as UI actions <strong>Generate closure notes</strong> de Close complete e Close incomplete."
              ],
              "note": "Ativar a skill não ativa agentes nem workflows. Eles são ligados à parte, no AI Agent Studio.",
              "docUrl": "https://www.servicenow.com/docs/r/field-service-management/work-order-management/configure-now-assist-fsm.html"
            },
            {
              "title": "ativar o agente Create work order",
              "release": "Brazil · Otto for FSM (dezembro/2026)",
              "basis": "Página \"Create work order AI agent\" da documentação oficial.",
              "prereqs": [
                "Assistente ServiceNow Otto Virtual Agent for FSM ativo, para usar o agente nesse canal."
              ],
              "path": "All &gt; AI Agent Studio",
              "steps": [
                "No seletor de aplicação, escolha <strong>Field Service Management AI agent collection</strong>.",
                "Selecione <strong>Agentic solutions</strong> e abra a aba <strong>AI Agents</strong>.",
                "Selecione <strong>Create work order</strong> e depois <strong>Activate</strong>.",
                "Em <strong>Channels</strong>, ligue <strong>Otto chat assistants</strong> e selecione <strong>ServiceNow Otto Virtual Agent for FSM</strong>."
              ],
              "note": "Este agente não exige skill. Ativá-lo não liga o workflow Create a work order, que é o caminho de acesso pelo painel do Otto. A role que pode usar o agente é <code>wm_agent</code>.",
              "docUrl": "https://www.servicenow.com/docs/r/intelligent-experiences/fsm-create-work-order-ai-agent.html"
            }
          ],
          "sources": [
            { "title": "ServiceNow Otto for FSM · version history", "url": ST + "store-rn-fsm-now-assist-fsm.html", "note": "Store, versões 11.3.0 e 11.2.1" },
            { "title": "Configure ServiceNow Otto for FSM", "url": "https://www.servicenow.com/docs/r/field-service-management/work-order-management/configure-now-assist-fsm.html", "note": "docs oficiais · Brazil" }
          ]
        },
        {
          "module": "secops",
          "subs": ["Dispatcher Workspace"],
          "kicker": "FSM Configurable Dispatcher Workspace · v31.2.0 e v30.4.0 (dezembro)",
          "title": "Dispatcher Workspace: correções no calendário e no arrastar e soltar",
          "rows": [
            ["O que mudou", "<ul><li><strong>Arrastar e soltar:</strong> a tarefa aparece no calendário na hora, sem Refresh, e não recebe mais datas de 1969/1970 quando a tarefa sobreposta não tem hora de fim.</li><li><strong>Fuso horário:</strong> um deeplink abre o calendário no dia certo quando a data do dispatcher difere da data UTC.</li><li><strong>Recursos:</strong> o filtro Agents lista membros ad hoc do território, e recursos fixados funcionam quando as datas não são ignoradas.</li><li><strong>Eventos:</strong> tipos customizados voltam a criar eventos, e o campo User volta a listar os recursos.</li><li><strong>Território:</strong> o campo Territory volta a ficar disponível ao editar a tarefa pelo painel de informações.</li><li><strong>Notas operacionais:</strong> a lista aparece no grupo Dispatching para dispatchers que não são admin.</li><li><strong>Só na 31.2.0:</strong> crews podem receber tarefas por arrastar e soltar com o modal de atribuição ligado, e confirmar pelo calendário move a tarefa de Scheduled para Assigned. Com \"Allow assignment override\" desligado, soltar um agente ou crew compartilhado na faixa de outro território é bloqueado.</li></ul>"],
            ["Por que importa", "As duas versões também reforçam os controles de acesso das notas operacionais e a validação de queries do workspace."]
          ],
          "suggestion": "Monte um roteiro curto de regressão com os casos que mais geram chamado: soltar tarefa sobre outra, abrir por deeplink perto da meia-noite, filtrar membros ad hoc e atribuir a uma crew. Se houve carga de tarefas pelo calendário, procure registros com datas de 1969 ou 1970.",
          "sources": [
            { "title": "FSM Configurable Dispatcher Workspace · version history", "url": ST + "store-rn-fsm-config-dispatcher-workspace.html", "note": "Store, versões 31.2.0 e 30.4.0" }
          ]
        },
        {
          "module": "secops",
          "subs": ["Agendamento"],
          "kicker": "Capacity and Reservations Management · v30.3.1 (dezembro)",
          "title": "Agendamento por capacidade reserva vaga desde o Draft",
          "rows": [
            ["O que mudou", "<ul><li><strong>Reserva antecipada:</strong> agendamentos feitos por capacidade seguram capacidade a partir do estado Draft. Os estados podem ser alterados com override do script include <code>FSMCapacityConstants</code>.</li><li><strong>Vários buckets:</strong> quando a tarefa ocupa mais de um capacity bucket, o horário só é oferecido se todos tiverem saldo e não houver intervalo entre eles. A capacidade é descontada de cada um.</li><li><strong>Overrides:</strong> com dois overrides no mesmo dia, disponibilidade, métricas e agendamento usam o de maior ranking.</li><li><strong>Métricas:</strong> recalcular a demanda não zera mais, por engano, a capacidade reservada e atribuída.</li><li><strong>Acesso:</strong> gestores de território só criam capacity assignments nos territórios que gerenciam.</li></ul>"],
            ["Por que importa", "A disponibilidade mostrada ao cliente pode mudar após a atualização: rascunhos passam a consumir capacidade e tarefas longas exigem buckets contíguos."]
          ],
          "suggestion": "Antes de atualizar, conte quantas tarefas ficam paradas em Draft. Se forem muitas, combine uma rotina de limpeza ou avalie o override dos estados, para não bloquear horários com agendamentos abandonados.",
          "sources": [
            { "title": "Field Service Capacity and Reservations Management · version history", "url": ST + "store-rn-fsm-field-service-capacity-reservations-mgmt.html", "note": "Store, versão 30.3.1" }
          ]
        },
        {
          "module": "secops",
          "subs": ["Schedule Optimization", "Agendamento"],
          "kicker": "Schedule Optimization v30.0.5 · Dynamic Scheduling Host v30.3.2 e v30.2.0",
          "title": "Otimização intraday no horário e crews tratadas corretamente",
          "rows": [
            ["O que mudou", "<ul><li><strong>Intraday:</strong> a execução não é mais pulada quando a anterior termina segundos antes do intervalo. Tarefas travadas e jobs antigos são ignorados.</li><li><strong>Agenda real:</strong> a otimização considera compromissos pessoais e folgas que se sobrepõem ao período.</li><li><strong>Crews:</strong> o agente de uma crew não é mais descartado quando a crew cobre só parte do turno, e a crew anterior é removida antes da nova atribuição.</li><li><strong>Bundles:</strong> seguem para o otimizador com as habilidades combinadas e o valor de otimização somado das tarefas.</li><li><strong>Dynamic Scheduling 30.3.2 (dezembro):</strong> volta o log de atividade, que ajuda a entender por que uma tarefa foi ou não atribuída. Tarefas não ficam mais presas em Pending Dispatch por configurações duplicadas.</li><li><strong>Dynamic Scheduling 30.2.0 (novembro):</strong> respeita o tempo máximo de deslocamento antes e depois do turno, definido no schedule attribute plan do agente.</li></ul>"],
            ["Por que importa", "Boa parte das correções também saiu na linha 29.x do Schedule Optimization (v29.1.12)."]
          ],
          "suggestion": "Se você usa bundles ou crews, compare uma execução antes e depois da atualização: tarefas atribuídas, não atribuídas e tempo de deslocamento. Os resultados podem mudar sem nenhuma alteração de política.",
          "sources": [
            { "title": "Schedule Optimization · version history", "url": ST + "store-rn-fsm-schedule-optimization.html", "note": "Store, versões 30.0.5 e 29.1.12" },
            { "title": "Dynamic Scheduling Host · version history", "url": ST + "store-rn-fsm-dynamic-scheduling-host.html", "note": "Store, versões 30.3.2 e 30.2.0" }
          ]
        },
        {
          "module": "secops",
          "subs": ["Territórios", "Mobile"],
          "kicker": "Territory Planning v31.1.3 · Field Service Mobile v31.1.2 · outros apps",
          "title": "Dispatch group segue o território, e o mobile limita o cache offline",
          "rows": [
            ["O que mudou", "<ul><li><strong>Territory Planning 31.1.3:</strong> com territórios em uso, um dispatch group que não pertence ao território da tarefa é limpo. Se o território tem só um grupo, ele é preenchido automaticamente.</li><li><strong>Realocação de técnico:</strong> só as tarefas das datas da realocação perdem a atribuição. Antes, todas as tarefas do técnico no território eram afetadas.</li><li><strong>Acesso:</strong> só territory managers podem criar territórios.</li><li><strong>Field Service Mobile 31.1.2:</strong> duas propriedades opcionais limitam quantos dias à frente tarefas e work orders ficam em cache para uso offline. My Schedule mostra eventos mesmo sem o Shift Scheduling instalado.</li><li><strong>FSM Playbooks 2.0.6:</strong> só o usuário atribuído à tarefa pode concluir atividades do playbook.</li><li><strong>Shift Scheduling 7.3.11 (dezembro), 8.1.5 e 7.3.7 (novembro):</strong> a propriedade <code>enable_embedded_lunch</code> vem como <code>false</code> por padrão.</li></ul>"],
            ["Por que importa", "As mudanças de dispatch group e de playbook alteram o comportamento do dia a dia. A nota da Store não informa o nome das duas propriedades de cache offline."]
          ],
          "suggestion": "Revise os grupos ligados a cada território antes de atualizar, para não ver tarefas sem dispatch group. Se um supervisor costuma concluir atividades de playbook pelo técnico, ajuste o processo.",
          "sources": [
            { "title": "Field Service Territory Planning · version history", "url": ST + "store-rn-fsm-field-service-territory-planning.html", "note": "Store, versão 31.1.3" },
            { "title": "Field Service Mobile · version history", "url": ST + "store-rn-fsm-field-service-mobile.html", "note": "Store, versão 31.1.2" },
            { "title": "Playbooks for Field Service Management · version history", "url": ST + "store-rn-fsm-playbooks.html", "note": "Store, versão 2.0.6" },
            { "title": "Shift Scheduling for Field Service · version history", "url": ST + "store-rn-fsm-shift-scheduling.html", "note": "Store, versões 7.3.11, 8.1.5 e 7.3.7" }
          ]
        }
      ],
      "notes": "Em 23/12/2026, a página de release notes do FSM (Brazil) ainda não tinha a seção \"2026 December\": esta edição vem do histórico de versões dos apps na Store. As datas da Store trazem só mês e ano, então algum item de novembro pode ser anterior à edição nº 1. O blog e a página de eventos de FSM na Community não abriram nesta coleta."
    },
    {
      "id": 1,
      "date": "2026-11-13",
      "period": "atualizações mensais de set a nov/2026 (edição de estreia)",
      "summary": [
        {
          "tag": "dispatch",
          "module": "secops",
          "html": "<strong>Dispatcher Workspace 11.1:</strong> notas operacionais por dia, formato de hora configurável no calendário e opção de evitar rotas com balsa."
        },
        {
          "tag": "campo",
          "module": "secops",
          "html": "<strong>Field Service Mobile 3.1:</strong> técnico antecipa, estende ou encerra pausas, e o agendamento por \"chegar até\" só mostra horários que cabem no dia do técnico."
        },
        {
          "tag": "otimização",
          "module": "secops",
          "html": "<strong>Schedule Optimization:</strong> territórios sobrepostos, novas regras de matching (habilidade e raio) e nível e validade de habilidades."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "Dispatcher Workspace"
          ],
          "kicker": "FSM Configurable Dispatcher Workspace Bundle · v11.1",
          "title": "Notas operacionais, formato de hora e rotas sem balsa",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Notas operacionais:</strong> dispatchers registram notas do dia para técnicos, equipes, equipamentos e tarefas de work order. Só dispatchers e administradores veem essas notas.</li><li><strong>Formato de hora do calendário</strong> pela propriedade <code>sn_fsm_disp_wrkspc.dispatcher_workspace.calendar_display_time_format</code> (padrão HH:mm, sem segundos).</li><li><strong>Evitar balsas</strong> nas rotas do mapa pela propriedade <code>sn_fsm_disp_wrkspc.dispatcher_workspace.avoid_ferry_routes</code>: a rota usa estradas mesmo que demore mais, e só usa balsa quando não há caminho por terra.</li></ul>"
            ]
          ],
          "suggestion": "As notas operacionais substituem bem os recados por fora do sistema (\"técnico X sai mais cedo hoje\", \"van Y na oficina\"). Combine com os dispatchers um padrão de uso para não virarem um segundo canal de chat.",
          "sources": [
            {
              "title": "Field Service Management release notes · Brazil",
              "url": RN + "field-service-management-rn-landing.html",
              "note": "docs oficiais"
            }
          ],
          "howto": [
            {
              "featured": true,
              "title": "criar uma nota operacional no Dispatcher Workspace",
              "release": "Brazil · Dispatcher Workspace 11.1",
              "basis": "Procedimento \"Create an operational note\" da documentação oficial.",
              "prereqs": [
                "Role <code>wm_dispatcher</code>."
              ],
              "path": "All &gt; Field Service &gt; Dispatching &gt; Dispatcher Workspace",
              "steps": [
                "Abra o Dispatcher Workspace.",
                "Abra o formulário da nota por um destes caminhos: menu de três pontos no card do recurso ou da tarefa de work order &gt; <strong>Open operational note</strong>, ou clique com o botão direito num evento do calendário.",
                "Escreva a descrição (obrigatória, texto simples, até 4.000 caracteres).",
                "Escolha as datas de início e fim. O padrão é hoje, e a nota cobre dias inteiros.",
                "Escolha o tipo de referência e o registro (técnico, equipe, equipamento ou tarefa).",
                "Selecione <strong>Submit</strong>."
              ],
              "note": "Cada registro só pode ter uma nota por dia: se as datas se sobrepuserem, a nota não é salva. Técnicos não veem as notas, e uma nota apagada não pode ser recuperada. As notas não afetam a otimização nem o agendamento dinâmico. O ícone aparece no Gantt só na visão de dia.",
              "docUrl": "https://www.servicenow.com/docs/r/field-service-management/field-service-scheduling/create-operational-note.html"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Mobile",
            "Agendamento"
          ],
          "kicker": "Atualização mensal de outubro/2026",
          "title": "Pausas no app, agendamento mais realista e questionários mais rápidos",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Field Service Mobile v3.1:</strong> o técnico pode fazer a pausa antes do horário, estender uma pausa em andamento até o limite da empresa ou encerrá-la mais cedo, quando permitido. A agenda reflete o horário real.</li><li><strong>Appointment Booking v1.1:</strong> agendamentos do tipo \"chegar até\" só mostram horários em que o técnico consegue terminar o serviço antes do fim do dia, evitando overbooking.</li><li><strong>Field Service Questionnaires com Smart Assessments v4.0:</strong> templates montados a partir de um banco de perguntas padrão, sem escrever cada pergunta.</li></ul>"
            ]
          ],
          "suggestion": "Se há reclamação de atendimentos marcados que \"nunca cabiam no dia\", a mudança no Appointment Booking ataca exatamente isso. Meça a taxa de reagendamento antes e depois de atualizar.",
          "sources": [
            {
              "title": "Field Service Management release notes · Brazil",
              "url": RN + "field-service-management-rn-landing.html",
              "note": "docs oficiais, seção 2026 October"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Schedule Optimization"
          ],
          "kicker": "Atualização mensal de setembro/2026",
          "title": "Schedule Optimization com territórios sobrepostos e habilidades com validade",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>v1.2:</strong> a otimização priorizada de eventos considera territórios sobrepostos, com um raio de busca configurado no qualifier.</li><li><strong>v1.2:</strong> quatro novas dimensões de matching (tarefas e técnicos por habilidade, tarefas e técnicos dentro de um raio), combináveis com AND e OR.</li><li><strong>v2.0:</strong> passa a considerar o nível da habilidade e a data de expiração dela ao avaliar requisitos.</li></ul>"
            ]
          ],
          "suggestion": "A validade de habilidades é útil para certificações obrigatórias (NR-10, trabalho em altura etc.): evita que o otimizador mande para o serviço um técnico com certificação vencida. Garanta que as datas de expiração estão cadastradas antes de ligar.",
          "sources": [
            {
              "title": "Field Service Management release notes · Brazil",
              "url": RN + "field-service-management-rn-landing.html",
              "note": "docs oficiais, seção 2026 September"
            }
          ]
        }
      ],
      "notes": "Edição de estreia montada a partir das release notes oficiais da família Brazil (o FSM publica atualizações mensais). O guia de integrações deste módulo entra numa próxima versão."
    }
  ],
  "events": [
    { date: null, module: "secops", title: "Field Service Management Academy (webinar mensal)", detail: "Toda segunda quarta-feira do mês, 8h PT. Um único cadastro vale para as próximas sessões.", url: "https://info.servicenow.com/LiveOnServiceNow-FSM.html" }
  ]
};
