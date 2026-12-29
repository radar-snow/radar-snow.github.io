/* Radar ITSM — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
window.RADAR = {
  "editions": [
    {
      "id": 6,
      "date": "2026-12-29",
      "period": "23 a 29/12/2026 (Brazil Patch 4, Australia Patch 10 e Zurich Patch 14, lançados em 22/12)",
      "summary": [
        {
          "tag": "catálogo",
          "module": "warn",
          "html": "<strong>ACL de campo passa a valer nos reference qualifiers:</strong> a mudança atinge campos e variáveis de catálogo e está no Brazil Patch 4, no Australia Patch 10 e no Zurich Patch 14. Teste os formulários com usuários sem role antes do upgrade."
        },
        {
          "tag": "on-call",
          "module": "warn",
          "html": "<strong>A mudança do On-Call já está disponível:</strong> Brazil Patch 4 e Australia Patch 10 saíram em 22/12. Quem tem business rule com <code>setUseEngines(false)</code> precisa checar antes de atualizar."
        },
        {
          "tag": "change",
          "module": "secops",
          "html": "<strong>Change Lockdown:</strong> o Brazil Patch 4 corrige uma UI policy action que podia sumir em silêncio no upgrade e o flow de aprovação que abria como corrompido."
        },
        {
          "tag": "ia",
          "module": "secops",
          "html": "<strong>KB content creation AI agent:</strong> gerava artigos mesmo com a skill KB generation desligada. Corrigido no Brazil Patch 4 e no Australia Patch 10."
        },
        {
          "tag": "tutorial",
          "module": "secops",
          "html": "<strong>Tutorial da semana:</strong> como conferir no incidente se o escalonamento de on-call chegou a quem devia."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "Service Catalog",
            "Upgrade e segurança"
          ],
          "alert": true,
          "kicker": "Brazil Patch 4 · Australia Patch 10 · Zurich Patch 14 · PRB2152598 · KB3241264",
          "title": "Reference qualifiers passam a respeitar as ACLs de campo",
          "rows": [
            [
              "O que mudou",
              "As ACLs de campo são aplicadas na avaliação dos reference qualifiers de campos e de variáveis de catálogo. No Brazil Patch 4, é o primeiro item da lista de correções de maior impacto."
            ],
            [
              "Onde",
              "Nas três famílias, nos patches de 22/12/2026."
            ],
            [
              "O que a doc não diz",
              "As release notes trazem só o título. Os detalhes estão no KB3241264, citado nas notas da Australia e da Zurich, que exige login e não foi lido."
            ],
            [
              "Por que importa",
              "<em>Interpretação do Radar:</em> um filtro que usa um campo que o solicitante não pode ler pode passar a devolver outra lista, ou lista vazia, no portal."
            ]
          ],
          "suggestion": "Leia o KB3241264 no Now Support antes de agendar o upgrade. Em subprod, liste as variáveis de referência com reference qualifier, veja quais campos cada filtro usa e teste os itens mais pedidos como um usuário sem role. Testar só como admin tende a esconder o problema.",
          "sources": [
            {
              "title": "Brazil Patch 4 release notes",
              "url": "https://www.servicenow.com/docs/r/release-notes/brazil-patch-4.html",
              "note": "docs oficiais"
            },
            {
              "title": "Australia Patch 10 release notes",
              "url": "https://www.servicenow.com/docs/r/australia/release-notes/australia-patch-10.html",
              "note": "docs oficiais"
            },
            {
              "title": "Zurich Patch 14 release notes",
              "url": "https://www.servicenow.com/docs/r/zurich/release-notes/zurich-patch-14.html",
              "note": "docs oficiais"
            },
            {
              "title": "KB3241264",
              "url": "https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB3241264",
              "note": "KB oficial, exige login; não lido"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Incident",
            "Upgrade e segurança"
          ],
          "alert": true,
          "kicker": "On-Call Scheduling · Brazil Patch 4 · Australia Patch 10 · PRB2088853",
          "title": "On-Call: a mudança anunciada na edição nº 5 já pode ser instalada",
          "rows": [
            [
              "O que mudou",
              "Os dois patches saíram em 22/12. A doc confirma que, por padrão, a ação da trigger rule começa depois que o registro é salvo no banco."
            ],
            [
              "Propriedade",
              "<code>com.snc.on_call_rotation.trigger_rule.safe_event_dispatch</code> vem como <code>true</code>. Em <code>false</code>, a instância pode processar a regra antes do salvamento, e a notificação pode falhar de forma intermitente."
            ],
            [
              "Atenção",
              "Mesmo com <code>true</code>, o escalonamento pode falhar se uma business rule desliga os engines com <code>setUseEngines(false)</code>. As configurações afetadas estão na edição nº 5 e no KB3235156."
            ],
            [
              "Também novo",
              "<code>com.snc.trigger_rules.wf_context_flush_days_ago</code> define por quantos dias ficam os registros de <code>trigger_rule_wf_context</code> antes da limpeza diária. O padrão é 45."
            ]
          ],
          "suggestion": "Antes do upgrade, procure business rules ativas com <code>setUseEngines</code> nas tabelas com trigger rule e nas tabelas pai. Depois, crie um incidente de teste, reatribua para outro grupo e siga o tutorial abaixo para ver quem foi acionado.",
          "howto": [
            {
              "featured": true,
              "title": "acompanhar um escalonamento de on-call pelo incidente",
              "release": "Brazil",
              "basis": "Procedimento \"Track the progress of an escalation\" da documentação oficial.",
              "prereqs": [
                "Qualquer role que permita ler incidentes.",
                "Log de escalonamento ligado: propriedade <code>com.snc.on_call_rotation.log_escalations</code> em <code>true</code>, que é o padrão."
              ],
              "path": "Incident &gt; abrir o incidente &gt; campo Assignment group",
              "steps": [
                "Abra o incidente que acionou o on-call.",
                "No campo <strong>Assignment group</strong>, veja o ícone <strong>On-Call Escalation Tracking</strong>. Verde indica escalonamento ativo; preto, encerrado.",
                "Selecione o ícone para abrir a janela de acompanhamento.",
                "Em <strong>Escalation Path</strong>, confira o horário de início, o grupo e o turno responsável.",
                "Na linha do tempo, veja as respostas: check verde preenchido é aceito, check vazio é pulado e X vermelho é recusado.",
                "Selecione o horário ou o nome da pessoa para ver, na aba <strong>Contact Information</strong>, horários, meios de contato e respostas."
              ],
              "note": "O escalonamento é cancelado quando o incidente muda para um grupo sem trigger rule correspondente. Quem tem <code>rota_admin</code> ou <code>admin</code> também pode consultar All &gt; On-Call Scheduling &gt; Escalations &gt; Escalation Logs.",
              "docUrl": "https://www.servicenow.com/docs/r/it-service-management/on-call-scheduling/track-escalation-progress-oncall.html"
            }
          ],
          "sources": [
            {
              "title": "Brazil Patch 4 release notes",
              "url": "https://www.servicenow.com/docs/r/release-notes/brazil-patch-4.html",
              "note": "docs oficiais"
            },
            {
              "title": "Australia Patch 10 release notes",
              "url": "https://www.servicenow.com/docs/r/australia/release-notes/australia-patch-10.html",
              "note": "docs oficiais"
            },
            {
              "title": "System properties for On-Call Scheduling",
              "url": "https://www.servicenow.com/docs/r/it-service-management/on-call-scheduling/on-call-properties.html",
              "note": "docs oficiais, atualizado em 11/12/2026"
            },
            {
              "title": "Track the progress of an escalation",
              "url": "https://www.servicenow.com/docs/r/it-service-management/on-call-scheduling/track-escalation-progress-oncall.html",
              "note": "docs oficiais"
            },
            {
              "title": "KB3235156",
              "url": "https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB3235156",
              "note": "KB oficial citado na doc; não lido"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Change",
            "Upgrade e segurança"
          ],
          "kicker": "Brazil Patch 4 · PRB2115891 e PRB2101966",
          "title": "Change Lockdown: regra que sumia no upgrade e flow que abria corrompido",
          "rows": [
            [
              "UI policy action ausente",
              "O registro de fábrica do <code>com.snc.change_management.lockdown</code> tinha um sys_id que podia colidir com outro já existente. Nesse caso, o upgrade pulava o arquivo e a regra do formulário de change não existia na instância."
            ],
            [
              "Como aparece",
              "Sem erro na tela. O sinal é uma linha \"Duplicate entry\" com o sys_id <code>4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f</code> no log de upgrade do banco."
            ],
            [
              "Flow de aprovação",
              "O flow \"Change Lockdown - Request Approval\" abria com a mensagem de flow corrompido depois do upgrade."
            ]
          ],
          "suggestion": "Se você usa Change Lockdown, consulte <code>sys_ui_policy_action</code> por esse sys_id. Se não houver registro, a restrição não está valendo no formulário, e vale antecipar o Patch 4.",
          "sources": [
            {
              "title": "Brazil Patch 4 release notes",
              "url": "https://www.servicenow.com/docs/r/release-notes/brazil-patch-4.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Service Operations Workspace",
            "Incident",
            "Service Catalog"
          ],
          "kicker": "Brazil Patch 4 · correções que não estavam no Patch 3 nem no 3m",
          "title": "Correções no SOW, no incidente e no catálogo",
          "rows": [
            [
              "SOW",
              "Enviar e-mail pela aba Communicate do incidente falhava às vezes com erro inesperado (PRB1959387). Apagar o texto de um filtro de coluna não removia o filtro da lista (PRB2101604). O componente Catalog Item mostrava só um anexo (PRB2064954)."
            ],
            [
              "Incident",
              "ACLs criadas por apps com escopo em <code>task_time_worked</code> podiam esconder os registros de tempo de quem não tem o role daquele app. Faltavam ACLs globais (PRB2086436)."
            ],
            [
              "Catálogo",
              "Catalog client scripts com UI type desktop não rodavam nas variáveis do RITM na experiência AIUX (PRB2138663)."
            ],
            [
              "Change",
              "A tradução da descrição das perguntas de Assess Risk não aparecia no SOW (PRB2059559)."
            ],
            [
              "Desempenho",
              "O job PA Forecast Job Schedule podia consumir memória até derrubar nós em instâncias grandes (PRB2085646)."
            ],
            [
              "Em outras famílias",
              "O Australia Patch 10 também traz PRB2064954, PRB2138663 e PRB2085646. No Zurich Patch 14, quem tem só <code>catalog_builder_editor</code> volta a ver UI policy e client script no Catalog Builder (PRB2091274)."
            ]
          ],
          "suggestion": "Se técnicos reclamam que o time worked sumiu, procure ACLs de apps com escopo em <code>task_time_worked</code> antes de mexer em roles: o PRB2086436 descreve esse sintoma.",
          "sources": [
            {
              "title": "Brazil Patch 4 release notes",
              "url": "https://www.servicenow.com/docs/r/release-notes/brazil-patch-4.html",
              "note": "docs oficiais"
            },
            {
              "title": "Australia Patch 10 release notes",
              "url": "https://www.servicenow.com/docs/r/australia/release-notes/australia-patch-10.html",
              "note": "docs oficiais"
            },
            {
              "title": "Zurich Patch 14 release notes",
              "url": "https://www.servicenow.com/docs/r/zurich/release-notes/zurich-patch-14.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "IA (Otto)",
            "Upgrade e segurança"
          ],
          "kicker": "Brazil Patch 4 · Australia Patch 10 · PRB2139146 e PRB2088628",
          "title": "Agente que criava artigos com a skill desligada e MCP Server com tokens da Okta",
          "rows": [
            [
              "Criação de artigos",
              "O KB content creation AI agent vinha ativo e gerava artigos mesmo com a skill KB generation (ITSM, CSM ou HR) desligada. Agora ele para e avisa que a skill não está ligada, e vem inativo em instalações novas."
            ],
            [
              "MCP Server",
              "Clientes externos com token OAuth emitido pela Okta falhavam na autenticação, com erro de emissor não confiável, mesmo com a configuração feita conforme a doc."
            ]
          ],
          "suggestion": "Se você desligou a skill KB generation por decisão de governança, confira no AI Agent Studio se o agente está ativo e desative-o até aplicar o patch. Depois, revise os artigos criados a partir de incidentes nesse período.",
          "sources": [
            {
              "title": "Brazil Patch 4 release notes",
              "url": "https://www.servicenow.com/docs/r/release-notes/brazil-patch-4.html",
              "note": "docs oficiais"
            },
            {
              "title": "Australia Patch 10 release notes",
              "url": "https://www.servicenow.com/docs/r/australia/release-notes/australia-patch-10.html",
              "note": "docs oficiais"
            }
          ]
        }
      ],
      "notes": "Esta edição cobre patches lançados em 22/12, no mesmo dia da edição nº 5, que ainda dizia que o Patch 4 não estava disponível. Só entraram correções que não constam nas notas do Brazil Patch 3 e do Patch 3m. As release notes dos principais apps de ITSM na Store seguem as de 17/12, e as da Brazil para Change, Incident, Request, Service Catalog e SOW seguem de setembro. Os KBs citados não foram lidos."
    },
    {
      "id": 5,
      "date": "2026-12-22",
      "period": "16 a 22/12/2026 (versões da Store de dezembro e Brazil Patch 3m)",
      "summary": [
        {
          "tag": "ia",
          "module": "warn",
          "html": "<strong>IA de ITSM passa a vir desligada:</strong> nas versões de dezembro, agentes, agentic workflows e skills chegam inativos em instalações novas. Segundo a doc, o que você já usa ativamente continua ligado depois do upgrade."
        },
        {
          "tag": "on-call",
          "module": "warn",
          "html": "<strong>On-Call muda no Brazil Patch 4 e no Australia Patch 10:</strong> o escalonamento só sai depois que o registro é salvo. Business rules com <code>setUseEngines(false)</code> em certas posições podem fazer o escalonamento ser pulado."
        },
        {
          "tag": "release",
          "module": "secops",
          "html": "<strong>Brazil Patch 3m saiu hoje (22/12):</strong> traz as correções do Patch 3 e mais algumas de catálogo, portal e flow. As apps de ITSM incluídas são as de novembro, não as de 17/12."
        },
        {
          "tag": "mcp",
          "module": "secops",
          "html": "<strong>ITSM MCP Server 3.5.0:</strong> nova tool que cria incidente em uma única chamada (desligada por padrão) e remoção definitiva da tool de escalar incidente."
        },
        {
          "tag": "ai specialist",
          "module": "secops",
          "html": "<strong>AI Specialist 1.4.0:</strong> campos próprios na predição, nova tela de Settings, página de diagnóstico e correções para incidentes que ficavam presos com o agente."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "IA (Otto)",
            "Upgrade e segurança"
          ],
          "kicker": "Store 17/12/2026 · Otto for ITSM 19.0.2 · Foundation, Advanced e Prime 2.4.7",
          "title": "Otto for ITSM: skills, agentes e workflows passam a vir desligados",
          "rows": [
            [
              "O que mudou",
              "Em instalações novas, AI agents, agentic workflows e skills chegam <strong>inativos</strong>. As release notes da Brazil dizem que, a partir da versão de dezembro, muitos ativos de IA (inclusive AI specialists) ficam OFF por padrão, e que os usados ativamente continuam ON depois do upgrade."
            ],
            [
              "Onde ligar",
              "Skills de IA generativa: AI Admin Hub. AI agents, agentic workflows e AI specialists: AI Agent Studio."
            ],
            [
              "Também mudou",
              "O workflow Wrap-up and resolve incident pergunta qual knowledge base usar antes de criar o artigo. O Problem summarization ganhou configurações padrão para Gemma 4, Claude Sonnet 4.6 e Gemini 3.5 Flash. O resumo de chat funciona em qualquer idioma da sessão."
            ],
            [
              "Correções",
              "Agentes do service desk sem o role <code>itil</code> conseguem rodar o Triage and categorize, e o upgrade não o tira mais do painel. Um número de incidente duplicado inválido não encerra mais o Wrap-up descartando as notas já aprovadas. O Investigate and resolve volta a iniciar no workspace em instâncias atualizadas. O Incident assist não mistura mais idiomas na resposta."
            ]
          ],
          "suggestion": "Antes de atualizar, anote quais skills, agentes e workflows estão ativos em produção e compare depois do upgrade em subprod. Em projeto novo, inclua a ativação de cada um no plano de implantação: instalar o app não basta para o time ver a IA funcionando.",
          "howto": [
            {
              "featured": true,
              "title": "ativar um agentic workflow que vem desligado",
              "release": "Brazil",
              "basis": "Procedimento \"Activate an agentic workflow template\" da documentação oficial.",
              "prereqs": [
                "Role <code>sn_aia.admin</code>.",
                "App de IA que traz o workflow já instalado (por exemplo, o Otto for ITSM)."
              ],
              "path": "All &gt; AI Agent Studio &gt; Create and manage &gt; Agentic workflows",
              "steps": [
                "Vá em All &gt; AI Agent Studio &gt; Create and manage &gt; Agentic workflows.",
                "Selecione o workflow que quer configurar e depois <strong>Define trigger</strong>.",
                "Em <strong>Existing triggers</strong>, selecione o nome de um trigger inativo para abrir o formulário.",
                "Ligue o controle <strong>Active</strong> e selecione <strong>Save</strong>. Repita para cada trigger que quiser ativar.",
                "Selecione <strong>Save and continue</strong>.",
                "Ligue a exibição no painel do ServiceNow Otto e/ou como UI action.",
                "Selecione <strong>Save and test</strong>."
              ],
              "note": "Se a opção do painel não aparecer, é preciso ativar antes o painel do ServiceNow Otto. Depois de salvar, você é levado ao teste do workflow. A doc também permite duplicar o workflow e usá-lo como modelo. <em>Sugestão:</em> comece por um workflow e um grupo piloto em subprod.",
              "docUrl": "https://www.servicenow.com/docs/r/intelligent-experiences/activate-aia-use-case.html"
            }
          ],
          "sources": [
            {
              "title": "Otto for ITSM: histórico de versões da Store",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itsm-now-assist.html",
              "note": "docs oficiais"
            },
            {
              "title": "ITSM - Foundation: histórico de versões da Store",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itsm-foundation.html",
              "note": "docs oficiais"
            },
            {
              "title": "ServiceNow Otto for ITSM release notes (Brazil)",
              "url": "https://www.servicenow.com/docs/r/release-notes/now-assist-for-itsm-rn.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Incident",
            "Upgrade e segurança"
          ],
          "kicker": "On-Call Scheduling · Brazil Patch 4, Australia Patch 10 e Canada · KB3235156",
          "title": "On-Call: escalonamento só é enviado depois que o registro é salvo",
          "rows": [
            [
              "O que mudou",
              "A trigger rule continua decidindo quem acionar durante o salvamento, mas o escalonamento só é enviado depois que o registro foi salvo. Se o salvamento for cancelado, nada é enviado. A mudança vem ligada automaticamente."
            ],
            [
              "O problema que resolve",
              "Em algumas instâncias, de forma intermitente, o incidente não era escalado, o aviso ia para o grupo anterior depois de uma reatribuição, ou saía escalonamento de um registro cujo salvamento foi cancelado."
            ],
            [
              "Quem precisa agir",
              "Quem usa trigger rules numa tabela que tem (nela ou na tabela pai, como <code>task</code>) uma business rule de insert ou update que chama <code>current.setUseEngines(false)</code>, sendo ela <em>before</em> com order 1000 ou maior, ou <em>after</em> com order menor que 1000. Nesse caso, o escalonamento daquele salvamento é pulado."
            ],
            [
              "O que fazer",
              "A ServiceNow recomenda mover a regra para depois do envio, por exemplo <em>after</em> com order 1000 ou maior, testando em subprod. A alternativa é pôr <code>com.snc.on_call_rotation.trigger_rule.safe_event_dispatch</code> em <code>false</code>, o que traz de volta o problema de tempo."
            ]
          ],
          "suggestion": "Faça já a busca: business rules ativas nas tabelas com trigger rules e nas tabelas pai, com script contendo <code>setUseEngines</code>. É uma checagem rápida, e o risco é silencioso: um incidente crítico sem ninguém acionado. O Brazil Patch 4 ainda não aparece na lista de versões disponíveis, então há tempo para ajustar.",
          "sources": [
            {
              "title": "On-Call escalations now sent after the record is saved",
              "url": "https://www.servicenow.com/community/itsm-articles/on-call-escalations-now-sent-after-the-record-is-saved-impact-on/ta-p/3629803",
              "note": "Community, autor funcionário da ServiceNow"
            },
            {
              "title": "KB3235156",
              "url": "https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB3235156",
              "note": "KB oficial citado no artigo; não lido"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Upgrade e segurança",
            "Service Catalog"
          ],
          "kicker": "Brazil Patch 3m · 22/12/2026 · hotfixes W51",
          "title": "Brazil Patch 3m e novos alvos do 4º trimestre",
          "rows": [
            [
              "O que saiu",
              "Brazil Patch 3m em 22/12 (segurança no KB3242980). No mesmo dia, o Patch 3 Hotfix 1 (KB3241350). Em 17/12, os hotfixes W51 para Patch 3 (KB3241719), Patch 2m (KB3241725) e Patch 2 (KB3241721). Os W50 e o próprio Patch 2m base aparecem como indisponíveis."
            ],
            [
              "Alvos do programa",
              "Australia Patch 5c W51 (KB3241736) e Zurich Patch 12b W51 (KB3241324) substituem os W50 citados na edição nº 4."
            ],
            [
              "Correções além do Patch 3",
              "<strong>Catálogo:</strong> com a preferência de acessibilidade ligada, <code>g_form.clearValue()</code> e <code>setValue()</code> não funcionavam em campos de data (PRB2127903). <strong>Employee Center:</strong> o script \"Create UC for SP items with roles\" tirava o menu de navegação de usuários só com <code>snc_internal</code> depois do upgrade para Brazil (PRB2138662). <strong>Flow:</strong> um REST step que devolve erro tolerado dentro de loops aninhados derrubava o flow inteiro (PRB2121357, KB3239831)."
            ],
            [
              "Atenção às versões",
              "O 3m inclui Foundation, Advanced e Prime 2.4.4, Otto for ITSM 18.1.1, Autonomous Workforce 1.3.3 e ITSM MCP Server 3.3.4. Para as versões de 17/12, é preciso atualizar pela Store."
            ]
          ],
          "suggestion": "Se usuários perderam o menu do Employee Center depois de ir para Brazil, o PRB2138662 é o primeiro suspeito. Quem agendou upgrade para um hotfix W50 deve conferir o alvo, já que ele não está mais disponível.",
          "sources": [
            {
              "title": "Brazil Patch 3m release notes",
              "url": "https://www.servicenow.com/docs/r/release-notes/bp3m-release-notes.html",
              "note": "docs oficiais"
            },
            {
              "title": "Available patches and hotfixes",
              "url": "https://www.servicenow.com/docs/r/release-notes/available-versions.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "IA (Otto)",
            "Incident",
            "Change",
            "Deprecações"
          ],
          "kicker": "ITSM MCP Server 3.5.0 · dezembro/2026",
          "title": "ITSM MCP Server: criar incidente em uma chamada e fim da tool de escalar",
          "rows": [
            [
              "Nova tool",
              "<code>incident.create_incident</code> cria o incidente pela REST API, sem passar por um AI agent. Descrição e urgência são obrigatórias. Se a mesma short description foi enviada nos últimos 5 minutos, devolve o incidente existente em vez de duplicar."
            ],
            [
              "Vem desligada",
              "A tool precisa ser habilitada no MCP server. A doc pede para desligar antes a <code>incident.create</code>, que usa o Create incident AI agent, com checagem de knowledge, catálogo e duplicados."
            ],
            [
              "Removida",
              "A tool de escalar incidente, já descontinuada, foi removida também das instâncias atualizadas. Para escalar, use <code>incident.modify</code>."
            ],
            [
              "Roles e correções",
              "<code>change.query</code> e <code>change.relation</code> passam a pedir também o role <code>itil</code>. Quem é o responsável pelo registro já consegue comentar, e a tool de ciclo de vida da change atualiza estado e atribuição corretamente."
            ]
          ],
          "suggestion": "Revise prompts e clientes MCP (Claude, Copilot e outros) que ainda chamam a tool de escalar: ela deixa de existir. Confira também se os usuários de consulta de change têm <code>itil</code>. A tool direta serve para automações que já trazem os dados prontos; para o usuário final, a versão guiada ainda ajuda a evitar chamados desnecessários.",
          "sources": [
            {
              "title": "ITSM MCP Server: histórico de versões da Store",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itsm-mcp-server.html",
              "note": "docs oficiais"
            },
            {
              "title": "ITSM MCP Server tools reference",
              "url": "https://www.servicenow.com/docs/r/it-service-management/itsm-mcp-server-tools-reference.html",
              "note": "docs oficiais"
            },
            {
              "title": "ITSM MCP Server release notes (Brazil)",
              "url": "https://www.servicenow.com/docs/r/release-notes/itsm-mcp-server-rn.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "IA (Otto)",
            "Incident"
          ],
          "kicker": "ITSM Autonomous Workforce 1.4.0 · dezembro/2026",
          "title": "L1 IT Service Desk AI Specialist 1.4: campos próprios, nova configuração e incidentes presos",
          "rows": [
            [
              "Novidades",
              "O admin pode incluir campos próprios de choice e referência na predição do incidente. O solicitante recebe o link de um rascunho do pedido de catálogo já preenchido e confirma antes do envio. Há uma página de diagnóstico no novo menu IT Service Desk AI Specialist."
            ],
            [
              "Configuração",
              "A aba Tasks virou <strong>Settings</strong>, com grupos Data sources, Skills, Fallback, Communication style e Advanced. A reatribuição entre grupos agora é Off, Supervised ou Autonomous. Os agentes vêm inativos e são ligados pelo worker. O worker template de fábrica não é mais editável."
            ],
            [
              "Correções no atendimento",
              "Incidentes repassados podiam ficar In Progress ou com o AI Specialist, e o Advanced Work Assignment não os oferecia aos agentes. Números de incidente com oito ou mais dígitos ou prefixo próprio paravam o AI Specialist. Uma resposta positiva num incidente cancelado ou fechado o encerrava como resolvido pelo agente."
            ],
            [
              "Correções de acesso e métricas",
              "O Catalog Agent podia agir em itens que o solicitante não acessa. O dashboard contava como reabertos alguns incidentes resolvidos e incluía incidentes on-hold e cancelados no Mean time to resolution."
            ]
          ],
          "suggestion": "Quem já usa o AI Specialist deve procurar incidentes parados em In Progress e atribuídos a ele: podem ser repasses que nunca chegaram a um humano. Depois de atualizar, refaça a linha de base do dashboard, porque o cálculo de reabertos e de tempo médio mudou.",
          "sources": [
            {
              "title": "ITSM Autonomous Workforce: histórico de versões da Store",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itsm-autonomous-workforce.html",
              "note": "docs oficiais"
            },
            {
              "title": "L1 IT Service Desk AI Specialist release notes",
              "url": "https://www.servicenow.com/docs/r/release-notes/l1-it-service-desk-ai-specialist-rn.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "IA (Otto)"
          ],
          "kicker": "Otto for Virtual Agent · dezembro/2026",
          "title": "Virtual Agent: tópicos de live agent próprios passam pelo topic discovery",
          "rows": [
            [
              "O que mudou",
              "No standard chat e no enhanced chat, o Virtual Agent usa o topic discovery para decidir se o pedido aciona o tópico de live agent. O Premium Chat não muda."
            ],
            [
              "Impacto",
              "Com o tópico de fábrica, nada muda. Com o live agent desligado, o assistente não encaminha mais para humanos. Com tópico próprio, o acionamento depende do título e da descrição."
            ],
            [
              "Disambiguation",
              "No Premium Chat, passa a ser configurada por assistente (atributo <code>disambiguation_enabled</code>), ligada por padrão para clientes novos. No enhanced e no standard chat, a propriedade <code>sn_aia.type_2_disamb</code> vem como <code>high</code> para clientes novos ou quando o plugin ServiceNow Otto AI Agents é reinstalado."
            ]
          ],
          "suggestion": "Se o service desk usa tópico próprio para falar com atendente, revise nome e descrição (\"falar com um atendente do service desk quando...\") e teste com frases reais em português antes de levar para produção.",
          "sources": [
            {
              "title": "ServiceNow Otto for Virtual Agent release notes (December 2026)",
              "url": "https://www.servicenow.com/docs/r/release-notes/virtual-agent-rn.html",
              "note": "docs oficiais"
            }
          ]
        }
      ],
      "notes": "As versões das apps não batem entre as fontes: a Store lista o Otto for ITSM de dezembro como 19.0.2, e as release notes da Brazil falam em \"Patch 4 and Version 21.0\". Esta edição usa os números da Store. O Brazil Patch 4 é citado na doc e na Community, mas ainda não está na lista de versões disponíveis. O Task Intelligence for ITSM 8.2.3 só corrige uma métrica de dashboard. As release notes da Brazil para Change, Incident, Request, Service Catalog e SOW seguem de setembro. A newsroom não trouxe anúncio de ITSM no período. Os KBs citados não foram lidos."
    },
    {
      "id": 4,
      "date": "2026-12-15",
      "period": "02/12 a 15/12/2026 (Brazil Patch 3 e hotfixes W49/W50)",
      "summary": [
        {
          "tag": "catálogo",
          "module": "warn",
          "html": "<strong>Brazil Patch 3 muda o catálogo:</strong> variáveis de referência só aceitam sys_id válido. Valor que não é sys_id é descartado e trocado pelo padrão da variável. Integrações que mandam display value pela Cart API ou REST perdem o dado. Há nova propriedade para desligar (KB3230708)."
        },
        {
          "tag": "release",
          "module": "secops",
          "html": "<strong>Brazil Patch 3 (08/12) e hotfix W50 (10/12):</strong> correções de segurança no KB3234716. Australia Patch 5c W50 e Zurich Patch 12b W50 são os alvos do programa de patching do 4º trimestre."
        },
        {
          "tag": "incident",
          "module": "secops",
          "html": "<strong>Incident e SOW:</strong> outage criado pelo SOW volta a gerar <code>task_outage</code>, <code>incident_state</code> acompanha o comentário do caller e o botão Send Email volta a funcionar no workspace."
        },
        {
          "tag": "sla",
          "module": "secops",
          "html": "<strong>SLA:</strong> o Patch 3 corrige SLA que seguia contando com a tarefa pausada e podia mudar o estado de breach errado (PRB2036311)."
        },
        {
          "tag": "ia",
          "module": "secops",
          "html": "<strong>Agentes de ITSM:</strong> o ITSM Zero Touch Service Desk Agent volta a gravar o AI usage log, e a troca de chat padrão para Premium Chat no Teams não derruba mais a conversa."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "Service Catalog",
            "Upgrade e segurança"
          ],
          "kicker": "Brazil Patch 3 · 08/12/2026 · PRB2129608",
          "title": "Patch 3: variáveis de referência do catálogo passam a exigir sys_id",
          "rows": [
            [
              "O que mudou",
              "Uma correção de XSS armazenado passou a validar, no CartRecord, as variáveis de referência (type 8). Antes de gravar em <code>sc_item_option.value</code>, o valor precisa ser um sys_id de 32 caracteres hexadecimais. Se não for, é descartado e trocado pelo valor inicial ou padrão da variável."
            ],
            [
              "Por que importa",
              "A doc chama isso de mudança de comportamento. Quem envia de propósito outro valor (display value, chave codificada ou valor resolvido depois por script ou integração) pela Cart API, pelo formulário clássico do catálogo ou por Scripted REST perde esse dado em silêncio depois do upgrade."
            ],
            [
              "O que o Patch 3 traz",
              "O PRB2129608 adiciona uma propriedade de sistema para ligar ou desligar essa validação. O nome e o procedimento estão no KB3230708, atrás de login, e não foram lidos."
            ],
            [
              "Release e hotfixes",
              "Brazil Patch 3 saiu em 08/12/2026 (correções de segurança no KB3234716; notas de upgrade nos KBs KB3237184 e KB3235732). Em 10/12 saíram os hotfixes W50 para Patch 3 (KB3240034), Patch 2m (KB3240031) e Patch 2 (KB3240033). Os W48 e W49 ficaram indisponíveis. Para quem não está em Brazil, os alvos do 4º trimestre são Australia Patch 5c W50 e Zurich Patch 12b W50."
            ]
          ],
          "suggestion": "Antes do upgrade, liste os itens de catálogo que recebem pedidos por integração ou Scripted REST e confira se as variáveis de referência chegam com sys_id. Se algum fornecedor manda nome ou e-mail no lugar do sys_id, teste em subprod e leia o KB3230708 antes de mexer na propriedade: desligar a validação reabre a falha de XSS que ela fecha.",
          "sources": [
            {
              "title": "Brazil Patch 3 release notes (PRB2129608)",
              "url": RN + "brazil-patch-3.html",
              "note": "docs oficiais"
            },
            {
              "title": "Available patches and hotfixes",
              "url": RN + "available-versions.html",
              "note": "docs oficiais"
            },
            {
              "title": "KB3230708",
              "url": "https://hi.service-now.com/kb_view.do?sysparm_article=KB3230708",
              "note": "KB oficial, exige login; não lido"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Incident",
            "Service Operations Workspace"
          ],
          "kicker": "Brazil Patch 3 · Incident Management e Service Operations Workspace",
          "title": "Incident e SOW: outage, incident_state e e-mail no workspace",
          "rows": [
            [
              "Outage pelo SOW",
              "Criar outage a partir de um incidente no SOW preenchia <code>cmdb_ci_outage.task_number</code>, mas não criava o registro em <code>task_outage</code>. O outage não aparecia na related list do incidente (PRB2130068)."
            ],
            [
              "incident_state",
              "Com o incidente em On Hold / Awaiting caller, o comentário do caller levava o state para In progress, mas o campo legado <code>incident_state</code> não mudava (PRB2142206)."
            ],
            [
              "E-mail no workspace",
              "No Unified IT Service Management Workspace, o botão Send Email de um <code>sys_email_draft</code> (Reply, Reply All, Forward) não fazia nada (PRB2088304). E-mails com muitas respostas ficavam ilegíveis na aba Conversation (PRB2032875)."
            ],
            [
              "Outros do SOW",
              "Cache de Form Declarative Actions não era invalidado ao mudar <code>sys_declarative_action_assignment</code> (PRB2116360). O banner \"Running transaction\" da página Services Overview era falso positivo (PRB2095480). Itens do menu + (New Incident, New Change Request, New Problem) não eram lidos por NVDA e JAWS (PRB2106453)."
            ]
          ],
          "suggestion": "Quem tem relatório ou regra que ainda lê <code>incident_state</code> (comum em integrações antigas e SLAs legados) deve conferir os incidentes que ficaram com valor desatualizado antes do patch. O mesmo vale para outages criados no SOW sem vínculo em <code>task_outage</code>: podem faltar em relatórios de disponibilidade.",
          "sources": [
            {
              "title": "Brazil Patch 3 release notes",
              "url": RN + "brazil-patch-3.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Service Catalog",
            "Incident"
          ],
          "kicker": "Brazil Patch 3 · SLA, Request e Catalog",
          "title": "SLA que contava pausado e travamentos no RITM e no Catalog Builder",
          "rows": [
            [
              "SLA",
              "A flow action SLA Percentage Timer sobrescrevia o <code>task_sla</code> pausado com estado antigo. O SLA seguia acumulando tempo com a tarefa pausada e o breach podia mudar errado (PRB2036311, KB3141836). Está entre as correções de maior impacto do patch."
            ],
            [
              "RITM",
              "O ícone (i) de preview no campo de referência do RITM congelava o formulário na UI clássica quando havia variável multi line text (PRB2138130, KB3238207)."
            ],
            [
              "Catalog",
              "Scripts de Advanced Redirect dos Expert Panels legados falhavam com erro de KittyScript depois do Australia Patch 5a (PRB2128806). No Catalog Builder, um erro no assistente de perguntas deixava a mensagem \"running transactions\" presa na tela (PRB2071698). O template de KB article ganhava uma seção extra depois do upgrade de AP4 para BP1 (PRB2104678)."
            ]
          ],
          "suggestion": "Se o time de serviço contestou violações de SLA em tarefas pausadas nas últimas semanas, este pode ser o motivo. Depois do patch, vale revisar os <code>task_sla</code> de tarefas que passaram por pausa e recalcular os que ficaram com breach indevido.",
          "sources": [
            {
              "title": "Brazil Patch 3 release notes",
              "url": RN + "brazil-patch-3.html",
              "note": "docs oficiais"
            },
            {
              "title": "KB3141836",
              "url": "https://hi.service-now.com/kb_view.do?sysparm_article=KB3141836",
              "note": "KB oficial, exige login; não lido"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "IA (Otto)"
          ],
          "kicker": "Brazil Patch 3 · agentes de IA e Virtual Agent",
          "title": "Zero Touch Service Desk, AI Specialist e Virtual Agent",
          "rows": [
            [
              "Consumo de IA",
              "As execuções do ITSM Zero Touch Service Desk Agent (DARE) ficavam com o AI usage log vazio. O consumo do agente não aparecia direito em AI Agent Analytics &gt; Assist consumption (PRB2101779)."
            ],
            [
              "Domain separation",
              "Em instância com domain separation, ferramentas de agentes rodando fora da Glide (ex.: o worker do Zero Touch Service Desk acionado por um incidente) rodavam no domínio do usuário run-as. Os registros de <code>sn_aia_tools_execution</code> não apareciam no execution plan (PRB2091219)."
            ],
            [
              "AI Specialist",
              "Depois de atualizar o ITSM L1 AI Specialist, o dashboard de desempenho podia ficar com conteúdo antigo: métricas 1 e 2 da jornada de roteamento iguais e sem a seção de contagens e taxas na aba Detailed view (PRB2115103)."
            ],
            [
              "Virtual Agent",
              "Trocar de chat padrão para Premium Chat no meio da conversa no Teams derrubava a conversa (PRB2137761). Quebras de linha duplas não apareciam nas respostas do VA desde Australia (PRB2096880, KB3235312). Há ainda correções de Enhanced Chat e de topics off-Glide."
            ]
          ],
          "suggestion": "Quem paga o Zero Touch Service Desk por consumo deve considerar os números de Assist consumption anteriores ao patch como incompletos. Para o AI Specialist, confira o dashboard depois do patch antes de levar os números para a diretoria.",
          "sources": [
            {
              "title": "Brazil Patch 3 release notes",
              "url": RN + "brazil-patch-3.html",
              "note": "docs oficiais"
            }
          ]
        }
      ],
      "notes": "As release notes da Store de ITSM (Foundation, Advanced, Prime, Now Assist, Autonomous Workforce, On-Call Onboarding, MCP Server) não mudaram desde 19/11. As release notes da família Brazil por produto seguem de setembro. Na newsroom, o único anúncio ligado a service desk foi o caso BayOne com o Flow by ServiceNow (07/12), um service desk conversacional vendido à parte, fora do escopo do módulo. Os hotfixes W49/W50 e os KBs citados estão atrás de login e não foram lidos. Sem procedimento oficial público para a nova propriedade do catálogo, a edição não traz \"Como aplicar\"."
    },
    {
      "id": 3,
      "date": "2026-12-01",
      "period": "25/11 a 01/12/2026 (versões da Store de novembro e Brazil Patch 2m)",
      "summary": [
        {
          "tag": "segurança",
          "module": "warn",
          "html": "<strong>ITSM Autonomous Workforce 1.3.3:</strong> o Catalog Agent do L1 IT Service Desk AI Specialist rodava com todos os roles de quem o acionava. Um usuário privilegiado ou uma prompt injection podia pedir itens de catálogo com esse privilégio. Atualize."
        },
        {
          "tag": "ia",
          "module": "warn",
          "html": "<strong>Otto for ITSM 18.1.0 e 18.1.1</strong> (e ITSM Foundation, Advanced e Prime 2.4.3/2.4.4): os resumos de incidente, request e change passam a usar Gemini 3.5 Flash e Claude Sonnet 4.6 por padrão. O <strong>Problem Summarization</strong> vem desligado."
        },
        {
          "tag": "ai specialist",
          "module": "secops",
          "html": "<strong>Novo dashboard do AI Specialist (1.3.0):</strong> funil de atribuição até resolução durável, tendência de auto-resolve e cobertura e um gráfico das recomendações de reatribuição."
        },
        {
          "tag": "release",
          "module": "secops",
          "html": "<strong>Brazil Patch 2m (20/11) e hotfix W48 (25/11):</strong> o 2m soma o Patch 2 às versões mais recentes das apps de IA. Para ITSM, as correções são as mesmas do Patch 2."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "IA (Otto)",
            "Upgrade e segurança",
            "Incident"
          ],
          "alert": true,
          "kicker": "ITSM Autonomous Workforce 1.3.0 e 1.3.3 · Store, nov/2026",
          "title": "L1 IT Service Desk AI Specialist: correções de acesso e novo dashboard de desempenho",
          "rows": [
            [
              "Segurança (1.3.3 e 1.3.0)",
              "<ul><li><strong>1.3.3:</strong> o Catalog Agent rodava as ferramentas de pedido de catálogo e de engajamento com <strong>todos os roles da sessão</strong> que o acionava. Um usuário privilegiado ou uma prompt injection podia submeter pedidos com esse privilégio. Agora ele roda só com os roles de AI Specialist worker e service desk agent.</li><li><strong>1.3.0:</strong> falhas de controle de acesso deixavam usuários ou chamadas de ferramenta injetadas lerem registros além das permissões pelo Catalog Agent e pelas ferramentas do AI Specialist. Passos de IA generativa também rodavam sem checar o acesso do usuário que disparou.</li></ul>"
            ],
            [
              "Outras correções (1.3.3)",
              "<ul><li>O limite de interações com o solicitante valia 3, e não o padrão de 10, quando o campo estava vazio ou zerado.</li><li>O AI Specialist não buscava nas fontes de pesquisa externas configuradas, como web crawler.</li><li>Dados pessoais copiados da descrição (assinatura, nome de colega) eram tratados como vazamento e o incidente era reatribuído sem necessidade.</li><li>E-mails redigidos apareciam em branco; agora ficam parcialmente mascarados e outros dados mostram <code>[REDACTED]</code>.</li><li>Os gráficos de motivos de reatribuição contavam pela data do run, não pela data de fechamento do incidente.</li><li>Grupos de atribuição deixam de ser obrigatórios no profile base do AI Specialist.</li></ul>"
            ],
            [
              "Novidades (1.3.0)",
              "<ul><li>Dashboard AI Specialist Performance com gráfico de tendência do auto-resolve durável e da cobertura, funil de quatro etapas (do incidente atribuído a grupo elegível até a resolução durável) e gráfico das recomendações de reatribuição entre grupos (adotadas, recusadas ou pendentes).</li><li>O admin define em qual portal abrem os links de conhecimento e catálogo enviados ao solicitante.</li><li>O AI Specialist preenche variáveis do catálogo com dados do incidente e do caller e faz menos perguntas.</li><li>Depois de três falhas ao montar uma nota, ele passa o incidente para uma pessoa.</li></ul>"
            ],
            [
              "Por que importa",
              "As correções de acesso tocam o ponto mais sensível de um agente autônomo: agir com mais privilégio do que deveria. Quem já usa o AI Specialist em produção deve tratar a 1.3.3 como atualização de segurança."
            ]
          ],
          "suggestion": "Atualize o ITSM Autonomous Workforce para 1.3.3 na próxima janela. Antes, confira no Store o requisito de família da versão. Depois, revise o campo de limite de interações do profile: se estava vazio, o comportamento muda de 3 para 10 interações. Use o novo funil para mostrar à gestão quanto do volume elegível está sendo resolvido de forma durável.",
          "howto": [
            {
              "featured": true,
              "title": "ver o desempenho do L1 IT Service Desk AI Specialist",
              "release": "Brazil",
              "basis": "Procedimento \"View the performance of the L1 IT Service Desk AI Specialist\" da documentação oficial.",
              "prereqs": [
                "Role <code>sn_sow_itsm_common.sn_service_desk_manager</code> ou <code>admin</code>.",
                "ServiceNow Otto for ITSM instalado: os gráficos usam o ZTSD Worker Template da coleção de agentes de ITSM."
              ],
              "path": "All &gt; Service Operations Workspace",
              "steps": [
                "Vá em All &gt; Service Operations Workspace.",
                "Na Homepage, selecione o card <strong>L1 Service Desk AI Specialist</strong>.",
                "No guided setup do AI Specialist, abra a aba <strong>Performance</strong>.",
                "Revise o dashboard de desempenho do AI Specialist.",
                "Opcional: selecione uma visualização para abrir, numa aba do SOW, a lista dos incidentes que ela representa. A lista respeita os filtros e o período ativos."
              ],
              "note": "Para médias como Mean time to resolution, a lista mostra os incidentes usados no cálculo. Os gráficos novos da versão 1.3.0 (funil, tendência e reatribuição) aparecem nesse mesmo dashboard. <em>Sugestão:</em> revise o dashboard toda semana nas primeiras semanas de uso e ajuste profile e tarefas a partir dele.",
              "docUrl": "https://www.servicenow.com/docs/r/it-service-management/perf-l1-sd-ai-spec.html"
            }
          ],
          "sources": [
            {
              "title": "ITSM Autonomous Workforce release notes (versões 1.3.0 e 1.3.3)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itsm-autonomous-workforce.html",
              "note": "docs oficiais · Store"
            },
            {
              "title": "View the performance of the L1 IT Service Desk AI Specialist",
              "url": "https://www.servicenow.com/docs/r/it-service-management/perf-l1-sd-ai-spec.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "IA (Otto)",
            "Change",
            "Incident"
          ],
          "kicker": "ServiceNow Otto for ITSM 18.1.0 e 18.1.1 · ITSM Foundation, Advanced e Prime 2.4.3 e 2.4.4 · Store, nov/2026",
          "title": "Otto for ITSM troca os modelos padrão e desliga o Problem Summarization",
          "rows": [
            [
              "Modelos padrão (18.1.0 / 2.4.3)",
              "<ul><li>Resumo de incidente (New, In progress, Resolved e Closed) e geração de resolution notes passam a usar <strong>Gemini 3.5 Flash e Claude Sonnet 4.6</strong>. As configurações antigas ficam com prioridade menor.</li><li>Resumos de request, RITM e catalog task, resumo de change e explicação de risco de change trocam os modelos pequenos pelos mesmos dois.</li><li>O gerador de respostas do Change risk assessment no Gemini passa de Gemini 2.5 Flash Lite para Gemini 3.5 Flash.</li><li>Release notes generation, Classify consent, Simplify description e Engagement Message Composer também mudam.</li></ul>"
            ],
            [
              "Mudanças na 18.1.1 / 2.4.4",
              "<ul><li>O skill <strong>Problem Summarization</strong> passa a vir desligado por padrão.</li><li>Novas configurações de prompt para Claude Sonnet 4.6, Gemini 3.5 Flash e Gemma 4 em deflexão de ticket, resumos de status e de service disruption, dashboard de interações de ITSM e contexto do incident assist.</li><li>Corrigido: resumos de RITM mostravam preço zero como se fosse preço real em itens sem preço configurado.</li><li>Corrigido: em instalação nova, o job de topic clustering não era criado.</li></ul>"
            ],
            [
              "Correções de agentes (18.1.0)",
              "<ul><li>Change outage assistant converte datas no formato do usuário (ex.: MM-dd-yyyy) para ISO 8601 e pergunta quando a data é ambígua.</li><li>A ferramenta Get relevant knowledge articles volta a achar artigos quando o índice semântico tem nome diferente do padrão.</li><li>O app não apaga mais um complex object global do Flow Designer, que fazia flows falharem após a instalação.</li><li>Links colados em Additional comments no modal de resolução do SOW continuam clicáveis.</li></ul>"
            ],
            [
              "Por que importa",
              "Trocar o modelo muda o texto que o agente recebe: tamanho, tom e qualidade dos resumos. Quem usa o resumo de problema vai notar que ele sumiu depois da atualização."
            ]
          ],
          "suggestion": "Antes de atualizar em produção, gere resumos de alguns incidentes e changes reais em subprod e compare com a versão atual. Se o time usa Problem Summarization, inclua no roteiro do upgrade religar o skill. Se o datacenter ou a política da empresa restringe provedores de modelo, confira com o account team quais configurações ficam ativas.",
          "sources": [
            {
              "title": "ServiceNow Otto for ITSM release notes (versões 18.1.0 e 18.1.1)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itsm-now-assist.html",
              "note": "docs oficiais · Store"
            },
            {
              "title": "ITSM - Foundation release notes (versões 2.4.3 e 2.4.4)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itsm-foundation.html",
              "note": "docs oficiais · Store"
            },
            {
              "title": "ITSM - Advanced release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itsm-advanced.html",
              "note": "docs oficiais · Store"
            },
            {
              "title": "ITSM - Prime release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itsm-prime.html",
              "note": "docs oficiais · Store"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Upgrade e segurança"
          ],
          "kicker": "Brazil Patch 2m · 20/11/2026 · hotfix W48 · 25/11/2026",
          "title": "Patch 2m: Patch 2 mais as apps de IA mais recentes",
          "rows": [
            [
              "O que é",
              "O Brazil Patch 2m saiu em 20/11/2026. É a primeira release mensal com \"m\" no nome: traz tudo do patch base, a versão mais recente de todas as apps de IA e as dependências não-IA dessas apps. As correções de segurança estão no KB3234986."
            ],
            [
              "Para ITSM",
              "As correções de ITSM são as mesmas do Brazil Patch 2, já cobertas na edição nº 2: DF Advisor (PRB2093236), Dynamic CI Groups (PRB2079977), client scripts no RITM (PRB2089751) e o erro de cross scope ao criar incidente pelo SOW (PRB2078372)."
            ],
            [
              "Hotfix W48",
              "Em 25/11 saíram os hotfixes <strong>Brazil Patch 2 W48</strong> (KB3237605) e <strong>Brazil Patch 2m W48</strong> (KB3237607). Os detalhes estão em KBs atrás de login e não foram lidos."
            ]
          ],
          "suggestion": "Se a instância usa as apps de IA de ITSM, o 2m evita atualizar cada app da Store separadamente depois do patch. Quem vai para o Patch 2 agora pode ir direto para o 2m com o W48. Leia os KBs do hotfix antes de agendar.",
          "sources": [
            {
              "title": "Brazil Patch 2m release notes",
              "url": RN + "bp2m-release-notes.html",
              "note": "docs oficiais"
            },
            {
              "title": "Available patches and hotfixes",
              "url": RN + "available-versions.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Apps novos"
          ],
          "kicker": "On-Call Onboarding 1.0.5 · Store, nov/2026",
          "title": "On-Call Onboarding corrige falha de instalação",
          "rows": [
            [
              "O que mudou",
              "A versão 1.0.5 corrige um problema que impedia a instalação do app. A 1.0.4 (set/2026) trouxe o Bulk Schedule Setup Wizard, que cria escalas de on-call para vários times de uma vez."
            ]
          ],
          "suggestion": "Se a instalação do On-Call Onboarding falhou antes, tente de novo com a 1.0.5. O wizard ajuda quem está migrando escalas de outra ferramenta para o On-Call Scheduling.",
          "sources": [
            {
              "title": "On-Call Onboarding release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itsm-on-call-onboarding.html",
              "note": "docs oficiais · Store"
            }
          ]
        }
      ],
      "notes": "As release notes da Store de ITSM foram atualizadas em 19/11 e não tinham entrado na edição nº 2; entram agora. As release notes da família Brazil para Change, Incident, Request, Service Catalog, SOW, Otto for ITSM e ITSM MCP Server seguem sem mudança desde setembro. A newsroom não trouxe anúncio de ITSM desde a última edição. Os hotfixes W48 estão em KBs atrás de login e não foram lidos."
    },
    {
      "id": 2,
      "date": "2026-11-24",
      "period": "13 a 24 nov/2026 (Brazil Patch 2)",
      "summary": [
        {
          "tag": "upgrade",
          "module": "warn",
          "html": "<strong>Brazil Patch 2 corrige regressão em Incident, Change, Problem e Request</strong> causada pela ativação automática do DF Advisor no upgrade (propriedade <code>com.snc.task.principal_class_filter</code>)."
        },
        {
          "tag": "change",
          "module": "secops",
          "html": "<strong>Dynamic CI Groups voltam a gerar Affected CIs</strong> na change request: o Patch 2 corrige o unpack que não criava os registros."
        },
        {
          "tag": "catálogo",
          "module": "secops",
          "html": "<strong>Catalog client scripts e UI policies voltam a rodar no RITM e no sc_task</strong> para quem só lê o registro (correção destacada, KB3159281)."
        },
        {
          "tag": "sow",
          "module": "secops",
          "html": "<strong>Service Operations Workspace:</strong> correções para o erro de cross scope ao criar incidente pelo botão + e para vídeos que sumiam de artigos de conhecimento."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "Upgrade e segurança",
            "Incident",
            "Change"
          ],
          "kicker": "Brazil Patch 2 · PRB2093236",
          "title": "Ativação automática do DF Advisor causava regressão em Incident, Change, Problem e Request",
          "rows": [
            [
              "O que mudou",
              "O Patch 2 corrige a ativação automática do DF Advisor, que causava comportamento regressivo em incident, change, problem e request depois do upgrade. O ponto central é a propriedade <code>com.snc.task.principal_class_filter</code>."
            ],
            [
              "Como deve ficar",
              "<ul><li>Em instância nova (zboot) ou atualizada sem nenhuma principal CI class configurada antes do upgrade: a propriedade deve estar <strong>vazia</strong>.</li><li>Em instância atualizada que já tinha ao menos uma principal CI class: a propriedade deve ter <strong>o mesmo valor de antes do upgrade</strong>.</li></ul>"
            ],
            [
              "Por que importa",
              "Essa propriedade filtra quais CIs aparecem nos formulários de task. Um valor errado depois do upgrade muda o que o service desk consegue selecionar em incidentes e changes."
            ]
          ],
          "suggestion": "Se a instância já está na Brazil sem o Patch 2, abra <code>sys_properties</code>, procure <code>com.snc.task.principal_class_filter</code> e compare com o valor anterior ao upgrade (um clone antigo ou o histórico de versões ajuda). Inclua essa checagem no roteiro de teste de upgrade.",
          "sources": [
            {
              "title": "Brazil Patch 2 release notes",
              "url": RN + "brazil-patch-2.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Change"
          ],
          "kicker": "Change Management · Brazil Patch 2 · PRB2079977",
          "title": "Dynamic CI Groups não geravam Affected CIs na change",
          "rows": [
            [
              "O problema",
              "Ao usar um Dynamic CI Group como Configuration Item ou Affected CI, o unpack terminava, mas os registros de Affected CI não eram criados, por uma falha no caminho de processamento herdado da Australia."
            ],
            [
              "Impacto",
              "Tudo o que depende dos Affected CIs fica incompleto: análise de impacto, detecção de conflitos e aprovações baseadas nos CIs afetados."
            ],
            [
              "Correção",
              "Corrigido no Brazil Patch 2."
            ]
          ],
          "suggestion": "Se o time usa Dynamic CI Groups em changes, revise as changes abertas desde o upgrade e confira se a lista de Affected CIs está completa. Depois do patch, teste com uma change de exemplo antes de confiar de novo na detecção de conflitos.",
          "sources": [
            {
              "title": "Brazil Patch 2 release notes",
              "url": RN + "brazil-patch-2.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Service Catalog"
          ],
          "kicker": "Service Catalog e Request · Brazil Patch 2",
          "title": "Client scripts e UI policies bloqueados no RITM e outras correções de catálogo",
          "rows": [
            [
              "Correção destacada",
              "<strong>PRB2089751 (KB3159281):</strong> catalog client scripts e UI policies não rodavam nos formulários de RITM e sc_task para usuários que conseguem ler o registro. O resolver retornava \"User doesn't have access to the item\". A regra correta: o User Criteria do item (canView) só controla o pedido no catálogo, não os registros de atendimento."
            ],
            [
              "Outras correções",
              "<ul><li><strong>PRB2089828:</strong> o histórico de stages do RITM não aparecia quando o request era cancelado pela UI action Cancel Request.</li><li><strong>PRB2091274:</strong> o Catalog Builder não mostrava as seções de UI policy e client script para quem tem <code>catalog_builder_editor</code> sem <code>catalog_admin</code>.</li><li><strong>PRB2072938:</strong> variáveis criptografadas de record producer apareciam criptografadas na visualização de listas do incidente.</li></ul>"
            ]
          ],
          "suggestion": "Se o fulfillment reclamou de campos que não aparecem ou não ficam obrigatórios no RITM e no sc_task depois do upgrade, a causa provável é o PRB2089751. Leia o KB3159281 no Now Support antes de criar contorno próprio.",
          "sources": [
            {
              "title": "Brazil Patch 2 release notes",
              "url": RN + "brazil-patch-2.html",
              "note": "docs oficiais"
            },
            {
              "title": "KB3159281 (Now Support)",
              "url": "https://hi.service-now.com/kb_view.do?sysparm_article=KB3159281",
              "note": "KB oficial, exige login"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Service Operations Workspace"
          ],
          "kicker": "Service Operations Workspace · Brazil Patch 2",
          "title": "Correções no SOW para incidentes e conhecimento",
          "rows": [
            [
              "O que foi corrigido",
              "<ul><li><strong>PRB2078372:</strong> erro de cross scope ao clicar no + do SOW para criar um incidente (ligado ao Field Encryption Starter).</li><li><strong>PRB2083677:</strong> vídeos inseridos por Insert/Edit Media eram removidos dos artigos de conhecimento e não apareciam no SOW.</li><li><strong>PRB1977691:</strong> a busca da página de categorias do catálogo não respeitava o tema escuro do SOW.</li></ul>"
            ],
            [
              "Por que importa",
              "Criar incidente pelo + é um dos atalhos mais usados pelo service desk, e artigos com vídeo costumam ser os de resolução mais rápida."
            ]
          ],
          "suggestion": "Se a instância usa Field Encryption e o service desk tem reclamado de erro ao criar incidente no SOW, priorize o Patch 2. Teste também um artigo com vídeo embutido no workspace.",
          "sources": [
            {
              "title": "Brazil Patch 2 release notes",
              "url": RN + "brazil-patch-2.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Incident",
            "IA (Otto)"
          ],
          "kicker": "Newsroom · Microsoft Ignite 17/11/2026",
          "title": "Demonstração: alerta do Azure vira incidente resolvido com agentes de IA",
          "rows": [
            [
              "O que foi mostrado",
              "Um problema detectado no Azure (Azure Monitor e o agente Azure SRE) chega ao agente de AIOps da ServiceNow, que grava resumo, diagnóstico de nível 2, causa provável e próximos passos nas work notes do alerta, fecha o alerta e abre um incidente. A remediação é feita pelo ITSM junto com o agente Azure SRE, com aprovação e execução governadas."
            ],
            [
              "Atenção",
              "É uma demonstração na Ignite, não uma release com versão ou data de disponibilidade."
            ]
          ],
          "suggestion": "Para quem roda carga no Azure, o anúncio mostra para onde vai o fluxo alerta → incidente. Ainda não há o que instalar: acompanhe a doc e pergunte ao account team antes de planejar.",
          "sources": [
            {
              "title": "Microsoft Ignite: ServiceNow delivers governable autonomous IT to Azure",
              "url": "https://newsroom.servicenow.com/press-releases/details/2026/Microsoft-Ignite-ServiceNow-delivers-governable-autonomous-IT-to-Azure/default.aspx",
              "note": "newsroom oficial"
            }
          ]
        }
      ],
      "notes": "O Brazil Patch 2 saiu em 05/11/2026, antes da edição nº 1, mas não tinha sido coberto; entra agora com as correções de ITSM. As release notes de cada app de ITSM (Change, Incident, Request, Service Catalog, SOW, Otto for ITSM) seguem sem atualização desde setembro."
    },
    {
      "id": 1,
      "date": "2026-11-13",
      "period": "release Brazil (set a nov/2026, edição de estreia)",
      "summary": [
        {
          "tag": "ação",
          "module": "warn",
          "html": "<strong>Upgrade para Brazil ativa novas ACLs:</strong> o plugin ITSM Enhanced Security Features passa a ser ativado automaticamente e aplica regras \"deny unless authenticated\" em várias tabelas de ITSM."
        },
        {
          "tag": "change",
          "module": "secops",
          "html": "<strong>Change ganha agentes de IA autônomos:</strong> criação de change a partir de conversa, sugestão de CI, de template e de plano, e avaliação de qualidade que grava nota e score sozinha."
        },
        {
          "tag": "incident",
          "module": "secops",
          "html": "<strong>Incidente em On-hold aguardando o usuário pode se resolver sozinho</strong> depois de 3 tentativas de contato (configurável)."
        },
        {
          "tag": "novo",
          "module": "secops",
          "html": "<strong>Apps novos:</strong> L1 IT Service Desk AI Specialist, que resolve incidentes L1 de ponta a ponta, e ITSM MCP Server, que conecta clientes de IA via MCP."
        },
        {
          "tag": "deprecação",
          "module": "warn",
          "html": "Tópicos pré-prontos do Virtual Agent de ITSM entram em preparação para descontinuação, e Workforce Optimization for ITSM será descontinuado."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "Upgrade e segurança"
          ],
          "alert": true,
          "kicker": "Change e Incident · upgrade para Brazil",
          "title": "ITSM Enhanced Security Features passa a ser ativado no upgrade",
          "rows": [
            [
              "O que mudou",
              "O plugin <code>com.snc.itsm.enhanced_security</code> agora é ativado automaticamente no upgrade para Brazil. Antes, ele só vinha ativo em instâncias novas. Ele adiciona regras de ACL \"deny unless authenticated\" em várias tabelas de ITSM. O plugin Change Management - Collision Detector (<code>com.snc.change.collision</code>) também passa a ser ativado no upgrade."
            ],
            [
              "Por que importa",
              "Qualquer coisa que hoje lê tabelas de ITSM sem autenticação (páginas públicas, widgets, integrações antigas) pode parar de funcionar depois do upgrade."
            ],
            [
              "Se precisar voltar",
              "A ServiceNow orienta abrir chamado no suporte para receber a lista de ACLs a desativar por tabela. Como último recurso, o suporte roda um script que desativa todas as ACLs novas."
            ]
          ],
          "suggestion": "Antes do upgrade, rode o Brazil num clone e teste portais públicos, páginas de status, integrações e relatórios agendados que tocam incident, change e tabelas relacionadas. Liste o que quebrou antes de pedir qualquer reversão: manter as ACLs novas é o mais seguro.",
          "sources": [
            {
              "title": "Change Management release notes · Brazil",
              "url": RN + "change-management-rn.html",
              "note": "docs oficiais"
            },
            {
              "title": "Incident Management release notes · Brazil",
              "url": RN + "incident-management-rn.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Change",
            "IA (Otto)"
          ],
          "kicker": "ServiceNow Otto for ITSM · Brazil e versão 19.0",
          "title": "Change Management com agentes de IA autônomos",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Create change request AI agent:</strong> cria a change a partir de uma conversa, escolhendo sozinho o modelo e o template.</li><li><strong>Change CI suggestion AI agent:</strong> preenche o CI principal e os CIs afetados.</li><li><strong>Change request plans AI agent:</strong> rascunha os campos de plano na fase de readiness, seguindo uma change policy.</li><li><strong>Change template suggestion AI agent:</strong> sugere o template e o modelo mais adequados com base no histórico.</li><li>A avaliação de qualidade da change ganhou um <strong>modo autônomo</strong>: grava a nota e a explicação como work note e cria um registro na tabela AI Change Quality Scores, sem alterar campos da change.</li><li>No Patch 1 / versão 19.0, a busca por changes parecidas passou a considerar só as que atingem um score mínimo de qualidade.</li></ul>"
            ],
            [
              "Requisito",
              "O ServiceNow Otto for ITSM é instalado pela ServiceNow Store."
            ]
          ],
          "suggestion": "Comece pelo modo autônomo de avaliação de qualidade: ele não altera a change, só registra nota e explicação. É um jeito seguro de medir a qualidade das changes do time antes de liberar agentes que criam ou preenchem registros.",
          "sources": [
            {
              "title": "ServiceNow Otto for ITSM release notes · Brazil",
              "url": RN + "now-assist-for-itsm-rn.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Incident"
          ],
          "kicker": "Incident Management · Brazil Early Availability",
          "title": "Resolução automática de incidentes aguardando o usuário",
          "rows": [
            [
              "O que mudou",
              "Quando o incidente vai para On-hold com o motivo <strong>Awaiting Caller Information</strong>, o usuário recebe notificações em um número de tentativas e intervalos configuráveis, contados em dias úteis. Se ele comentar no portal ou responder o e-mail, o incidente volta para In Progress e o agente é avisado. Se não responder, o incidente é resolvido com o código <strong>Resolved - No response from caller</strong>."
            ],
            [
              "Configuração",
              "O padrão é 3 tentativas. Uma propriedade de incidente controla o número de tentativas (0 desliga a automação) e outra controla o intervalo entre elas."
            ],
            [
              "Também nesta release",
              "Um scheduled job instala automaticamente apps como o Major Incident Management, se houver entitlement, mas só em instâncias novas provisionadas por zboot."
            ]
          ],
          "suggestion": "Ótimo para reduzir a fila de incidentes parados \"esperando o usuário\". Alinhe com o service desk o número de tentativas e o texto da notificação, e acompanhe por algumas semanas quantos chamados fecham com \"No response from caller\" para evitar fechamentos indevidos.",
          "sources": [
            {
              "title": "Incident Management release notes · Brazil",
              "url": RN + "incident-management-rn.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Apps novos",
            "IA (Otto)"
          ],
          "kicker": "IT Service Management · release Brazil",
          "title": "L1 IT Service Desk AI Specialist e ITSM MCP Server",
          "rows": [
            [
              "O que é",
              "<ul><li><strong>L1 IT Service Desk AI Specialist:</strong> um \"trabalhador\" autônomo que investiga e resolve incidentes L1 repetitivos de ponta a ponta, sem intervenção humana. Para incidentes que na verdade são pedidos, ele propõe o item de requisição adequado (ex.: acesso a software).</li><li><strong>ITSM MCP Server:</strong> conecta um cliente de IA compatível com Model Context Protocol (MCP) à ServiceNow. Agentes e gestores de TI trabalham incidentes e changes, e usuários consultam e gerenciam os próprios chamados.</li></ul>"
            ],
            [
              "Por que importa",
              "É a primeira vez que a ServiceNow documenta um agente que resolve incidentes L1 sozinho, e uma porta oficial para assistentes de IA externos operarem ITSM."
            ]
          ],
          "suggestion": "Para o L1 AI Specialist, escolha 2 ou 3 tipos de incidente de alto volume e baixa complexidade (reset de senha, acesso a software) como piloto e defina antes o que ele pode resolver sozinho. Para o MCP Server, envolva segurança da informação: é uma nova porta de acesso aos dados de ITSM.",
          "sources": [
            {
              "title": "IT Service Management release notes · Brazil",
              "url": RN + "it-service-management-rn-landing.html",
              "note": "docs oficiais"
            }
          ],
          "howto": [
            {
              "featured": true,
              "title": "atribuir trabalho ao L1 IT Service Desk AI Specialist",
              "release": "Brazil",
              "basis": "Procedimento \"Assigning work to the L1 IT Service Desk AI Specialist\" da documentação oficial.",
              "prereqs": [
                "Role <code>itil_admin</code> para atribuição manual; <code>assignment_rule_admin</code> ou <code>admin</code> para regras de atribuição.",
                "O AI Specialist precisa estar ativo e com capacidades configuradas para o tipo de registro.",
                "AI Specialists não pegam trabalho sozinhos, mesmo estando num grupo de atribuição."
              ],
              "path": "All &gt; System Policy &gt; Rules &gt; Assignment",
              "steps": [
                "Para testar, abra um incidente e coloque o L1 IT Service Desk AI Specialist no campo <strong>Assigned to</strong>. Salve.",
                "Se ele não aparecer na lista, confira se está ativo e com capacidades para aquele tipo de registro.",
                "Para escalar, vá em All &gt; System Policy &gt; Rules &gt; Assignment e selecione <strong>New</strong>.",
                "Dê um nome à regra, por exemplo \"L1 IT Service Desk AI Specialist\".",
                "Na aba <strong>Applies to</strong>, escolha a tabela e os filtros dos chamados que ele deve atender.",
                "Na aba <strong>Assign to</strong>, informe o AI Specialist no campo <strong>User</strong> e selecione <strong>Submit</strong>."
              ],
              "note": "A doc recomenda começar pela atribuição manual e só criar regras depois de ganhar confiança. Advanced Work Assignment (AWA) também funciona, mas só compensa se a empresa já usa AWA. <em>Sugestão:</em> no começo, filtre a regra por categorias de baixo risco.",
              "docUrl": "https://www.servicenow.com/docs/r/it-service-management/work-assign-l1-sd-ai-spec.html"
            },
            {
              "title": "ativar o ITSM MCP Server",
              "release": "Brazil",
              "basis": "Procedimento \"Activate the ITSM MCP Server\" da documentação oficial.",
              "prereqs": [
                "Plugins ativos: ServiceNow Otto for ITSM (<code>sn_itsm_gen_ai</code>), Model Context Protocol Server (<code>sn_mcp_server</code>) e ITSM MCP Server (<code>sn_itsm_mcp_server</code>).",
                "Role <code>sn_mcp_server.admin</code> ou <code>admin</code>; <code>oauth_admin</code> se for criar seu próprio cliente OAuth."
              ],
              "path": "All &gt; MCP Server Console &gt; Configuration &gt; Servers",
              "steps": [
                "Selecione o <strong>ITSM MCP Server</strong>, com o application scope em ITSM MCP Server.",
                "Na lista <strong>Deactivate</strong>, escolha <strong>Activate</strong>. É criado um cliente OAuth com o nome da integração (ex.: <code>sn_itsm_mcp_server.itsm_default</code>).",
                "Configure o OAuth para autenticar o servidor. Usando o cliente criado, os campos da tela Authorization code grant vêm preenchidos.",
                "No campo <strong>Auth scope</strong>, selecione <strong>a2aauthscope</strong>.",
                "Conecte o cliente de IA seguindo \"Connecting to an MCP server from an MCP client\"."
              ],
              "note": "O servidor vem inativo. Ao ativar, todas as ferramentas registradas ficam disponíveis para os clientes MCP conectados. <em>Sugestão:</em> passe por segurança da informação antes de ativar em produção.",
              "docUrl": "https://www.servicenow.com/docs/r/it-service-management/set-up-itsm-mcp-server.html"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Deprecações",
            "Service Operations Workspace"
          ],
          "alert": true,
          "kicker": "Virtual Agent, Workforce Optimization e SOW",
          "title": "O que está saindo ou mudando de lugar",
          "rows": [
            [
              "Em descontinuação",
              "<ul><li>Os <strong>tópicos pré-prontos de NLU do Virtual Agent de ITSM</strong> entram em preparação para descontinuação a partir da Brazil.</li><li>O <strong>ITSM Virtual Agent Conversation Topics Lite</strong> (<code>com.snc.itsm.virtualagent.lite</code>) também está nesse caminho.</li><li><strong>Workforce Optimization for ITSM</strong> é suportado na Brazil, mas será descontinuado numa release futura.</li></ul>"
            ],
            [
              "Service Operations Workspace",
              "Na Brazil, a versão padrão do SOW for ITSM é a 9.5, instalada automaticamente no upgrade. Ela descontinua o Migration Utility do SOW e coloca o conhecimento anexado como related list padrão na aba Related records."
            ]
          ],
          "suggestion": "Se o service desk usa os tópicos prontos do Virtual Agent ou o Workforce Optimization, coloque a substituição no roadmap de 2027 agora. Vale perguntar ao account team qual é o caminho recomendado (as release notes apontam para as experiências com IA).",
          "sources": [
            {
              "title": "ServiceNow Otto for ITSM release notes · Brazil",
              "url": RN + "now-assist-for-itsm-rn.html",
              "note": "docs oficiais"
            },
            {
              "title": "IT Service Management release notes · Brazil",
              "url": RN + "it-service-management-rn-landing.html",
              "note": "docs oficiais"
            },
            {
              "title": "Service Operations Workspace for ITSM release notes · Brazil",
              "url": RN + "service-operations-workspace-itsm-rn.html",
              "note": "docs oficiais"
            }
          ]
        }
      ],
      "notes": "Edição de estreia montada a partir das release notes oficiais da família Brazil. O guia de integrações deste módulo entra numa próxima versão. Datas de GA da Brazil não aparecem nas fontes consultadas."
    }
  ],
  "events": []
};
