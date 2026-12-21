/* Radar SecOps & IRM — dados das edições.
   Para publicar uma nova edição: adicionar um objeto no INÍCIO de RADAR.editions.
   module: "secops" | "irm"   subs: lista de submódulos (aparecem como filtros). */
window.RADAR = {
  editions: [
    {
      "id": 7,
      "date": "2026-12-21",
      "period": "semana de 14/12 a 21/12/2026",
      "summary": [
        {
          "tag": "Segurança",
          "module": "warn",
          "html": "<strong>Aviso de CVEs de dezembro (KB3241765):</strong> três falhas na ServiceNow AI Platform, uma crítica (sandbox escape, CVE-2026-138442) com exploração limitada detectada antes da correção. Quem é self-hosted precisa aplicar o patch."
        },
        {
          "tag": "IRM",
          "module": "irm",
          "html": "<strong>Project Elevate (GRC):</strong> a ServiceNow passou um trimestre só corrigindo os produtos de GRC. Cerca de 90% das melhorias chegam nas <strong>releases da Store de janeiro/2027</strong>."
        },
        {
          "tag": "BCM",
          "module": "irm",
          "html": "<strong>BCM e Operational Resilience:</strong> estão entre as 12 áreas do Project Elevate, e o BCM ganha tópicos novos de troubleshooting e upgrade na doc. Nenhuma versão nova na Store nem nas release notes desde out/2026."
        },
        {
          "tag": "Radar de erros",
          "module": "secops",
          "html": "<strong>VR depois do USEM:</strong> integrações de fornecedor terminam \"Complete\" sem criar nada (<code>ScopeAccessNotGrantedException</code>). Também entrou o KB oficial do <strong>Wiz</strong> sobre runs em \"timeout\"."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "Upgrades",
            "Segurança da plataforma"
          ],
          "alert": true,
          "kicker": "Security advisory · 17/12/2026",
          "title": "Aviso de CVEs de dezembro: sandbox escape crítico na AI Platform, com exploração limitada",
          "rows": [
            [
              "O que mudou",
              "<ul><li>Em 17/12/2026 a ServiceNow publicou três CVEs da <strong>ServiceNow AI Platform</strong> (KB3241765, público).</li><li><strong>CVE-2026-138442</strong> (PRB2090664), crítica: sandbox escape que pode deixar um usuário não autenticado executar código na instância. A ServiceNow detectou <strong>exploração limitada</strong> antes da correção e avisou diretamente os clientes afetados.</li><li><strong>CVE-2026-129922</strong>, alta: cross-site scripting, em certas circunstâncias, por usuário não autenticado.</li><li><strong>CVE-2026-133518</strong>, média: controle de acesso falho que, em certas circunstâncias, permite a um usuário não autenticado criar, alterar ou apagar dados.</li><li>Versões com as três correções, segundo o KB: Zurich Patch 12 W46 ou posterior (e 12m, 12a, 13), Australia Patch 5a W46 ou posterior (e 5b, 5c, 6, 6m, 7, 8, 9) e <strong>Brazil Patch 2 W46 ou posterior</strong> (e 2m).</li></ul>"
            ],
            [
              "Por que importa",
              "É uma falha da plataforma, então vale para toda instância com SecOps ou IRM. Quem estiver numa das versões listadas não precisa fazer nada. A ServiceNow recomenda que clientes self-hosted apliquem a atualização logo."
            ],
            [
              "O que não sabemos",
              "Os FAQs (KB3241763 e KB3241764) exigem login no Now Support e não foram lidos. Notas de imprensa citam notas CVSS e datas de patch automático, mas isso não está no KB público e ficou de fora."
            ]
          ],
          "suggestion": "Confira a versão das suas instâncias (produção e não-produção) contra a tabela do KB. Em SecOps, vale abrir um security incident interno para registrar a verificação: é um bom teste do próprio processo de resposta. Se a sua instância estava exposta antes do patch, pergunte ao suporte se ela está entre as notificadas (assunto sugerido pelo KB: \"December 2026 Batched CVE Release\").",
          "sources": [
            {
              "title": "KB3241765 – [Security Advisory] December 2026 CVE Advisory Notification (Now Support, público, atualizado em 18/12/2026)",
              "url": "https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB3241765",
              "note": "CVEs, PRBs, severidade, exploração limitada e versões corrigidas."
            }
          ]
        },
        {
          "module": "irm",
          "subs": [
            "BCM",
            "Operational Resilience",
            "TPRM",
            "Advanced Risk",
            "Policy & Compliance",
            "Upgrades"
          ],
          "kicker": "Community (administradora) · 14/12/2026",
          "title": "Project Elevate: um trimestre só de correções em GRC, com entrega nas releases da Store de janeiro/2027",
          "rows": [
            [
              "O que mudou",
              "<ul><li>No 4º tri/2026 os times de produto e engenharia de GRC pararam de criar produtos novos e trabalharam só em qualidade dos produtos existentes.</li><li>Quatro temas somaram 82% do trabalho: <strong>cálculos e pontuação</strong> (24%: scores, ratings, heat maps, fórmulas, datas em fusos diferentes), <strong>workflows e aprovações</strong> (22%: policy exceptions que expiram no prazo, estados que ficam em sincronia), <strong>Workspace</strong> (22%: ações no Workspace e não só no Classic, mensagens de erro mais claras) e <strong>segurança e acesso</strong> (14%: roles de menor privilégio, domain separation no Smart Assessments).</li><li>Também: desempenho, acessibilidade e tradução, upgrades que preservam campos e configuração, e agentes de IA mais previsíveis.</li><li>São 12 áreas, incluindo <strong>Business Continuity Mgmt.</strong>, <strong>Operational Resilience</strong>, Third-party Risk Mgmt., Risk Management, Audit, Policy and Compliance, Privacy, Continuous Authorization e Smart Assessments.</li><li>Documentação: docs do Smart Assessments refeitas em 20 workflows e <strong>tópicos novos de troubleshooting e upgrade de Business Continuity</strong>.</li></ul>"
            ],
            [
              "Como chega",
              "Pelas atualizações normais da Store: instalar as <strong>releases de janeiro/2027</strong> (ou posteriores) dos apps de GRC traz cerca de 90% das melhorias. Algumas mudam o comportamento padrão, então a ServiceNow pede para ler as release notes de cada produto antes do upgrade."
            ],
            [
              "O que não sabemos",
              "Não há data exata nem lista de versões. Um usuário perguntou nos comentários (18/12) se todos os apps saem no mesmo dia e ainda não teve resposta. Os tópicos novos de troubleshooting de BCM ainda não aparecem na busca da doc."
            ]
          ],
          "suggestion": "Reserve uma janela de teste em janeiro para os apps de GRC. Monte o teste de regressão em cima dos quatro temas: confira scores e heat maps de risco, policy exceptions perto do vencimento, aprovações e os fluxos de BCM (BIA, planos e exercícios). Se você tem customização em cálculo de risco ou em estados de assessment, é onde a mudança de comportamento padrão mais pode aparecer.",
          "sources": [
            {
              "title": "Project Elevate: What we prioritized and where we focused in Q4 26 (Community, Mary Hain, Administrator, 14/12/2026)",
              "url": "https://www.servicenow.com/community/grc-articles/project-elevate-what-we-prioritized-and-where-we-focused-in-q4/ta-p/3629452",
              "note": "Temas, percentuais, áreas de produto e orientação de upgrade."
            },
            {
              "title": "Business Continuity Management release notes (Brazil, atualizado em 10/09/2026)",
              "url": "https://www.servicenow.com/docs/r/release-notes/grc-business-continuity-management-rn.dita.html",
              "note": "Conferido em 21/12: sem atualização desde setembro."
            }
          ]
        }
      ],
      "notes": "BCM, Crisis Management e Operational Resilience: sem versão nova. As release notes de BCM e de Operational Resilience seguem com data de 10/09/2026. Na Store, BCM Advanced, Crisis Management, Crisis Management com Everbridge e Crisis map continuam em out/2026; Business Continuity Planning (12.1.2, out/2026) teve a página republicada em 17/12 sem versão nova. A novidade de BCM da semana é o Project Elevate (BCM e Operational Resilience entre as áreas corrigidas; entrega nas releases de jan/2027). Nada muda no card do Everbridge. Store Version History: várias páginas de SecOps e IRM foram republicadas em 17/12 (VR, VR Integration Framework, Defender TVM, Configuration Compliance, TISC Advanced, TPRM, Advanced Risk), mas sem versões além das já registradas. Newsroom: nenhum comunicado de SecOps ou IRM desde 14/12; o texto de previsões para 2027 (17/12) é opinião e ficou de fora. Sem \"Como aplicar\" nesta edição: o aviso de CVEs não traz procedimento (só a tabela de versões; os FAQs exigem login) e o Project Elevate é um comunicado sem passos. Por isso não há tutorial da semana. Agenda: não achei eventos oficiais novos para janeiro/2027 (o calendário de 2027 da Community ainda não saiu). Radar de erros: a busca da Community por data trouxe o artigo sobre integrações de fornecedor depois do USEM (autor de nível Mega Guru, não funcionário) e o KB3077118 do Wiz, que ainda não estava registrado. Para Tenable, Defender, MITRE, MISP, RSS, Checkmarx e BitSight não achei relatos novos de erro. Armis e Veza: sem novidade oficial na semana."
    },
    {
      "id": 6,
      "date": "2026-12-14",
      "period": "semana de 07/12 a 14/12/2026",
      "summary": [
        {
          "tag": "Ameaça ativa",
          "module": "secops",
          "html": "<strong>NemesIIS (CVE-2026-142748):</strong> falha crítica no ASP.NET do .NET Framework, explorada desde 09/12. O <strong>Early Warning</strong> da Armis incluiu a CVE no mesmo dia. Tutorial da semana: usar o flag de Early Warning na risk rule do USEM."
        },
        {
          "tag": "Criptografia",
          "module": "secops",
          "html": "<strong>Pós-quântica:</strong> comunicado de 08/12 diz que o <strong>Cryptographic Asset Compliance</strong> já está disponível com o ITOM e o CBOM do Application Security também. O produto de PQC fica para o 1º tri/2027."
        },
        {
          "tag": "Upgrade",
          "module": "warn",
          "html": "<strong>Brazil Patch 3</strong> saiu em 08/12 com 222 correções e correções de segurança (KB3234716). Para IRM, corrige campos do CAM que sumiam no upgrade."
        },
        {
          "tag": "Radar de erros",
          "module": "secops",
          "html": "<strong>VR:</strong> integrações paradas na fila em não-produção ganharam guia de funcionária da ServiceNow. Novos registros em <strong>Qualys</strong>, <strong>Wiz</strong>, <strong>Checkmarx</strong> (AVR em PDI), <strong>BitSight</strong> (Brazil ainda sem suporte para TPRM) e <strong>Armis SGC</strong>."
        },
        {
          "tag": "BCM",
          "module": "irm",
          "html": "<strong>BCM, Crisis Management e Operational Resilience:</strong> sem novidade oficial na semana. A Store não tem versão nova desde out/2026 (BCM e Crisis Management) e set/2026 (Operational Resilience)."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "VR / USEM",
            "Threat Intelligence"
          ],
          "alert": true,
          "kicker": "Community (armis-blog) · 09/12/2026",
          "title": "NemesIIS: CVE crítica do .NET Framework explorada e já no Early Warning da Armis",
          "rows": [
            [
              "O que mudou",
              "<ul><li>O time Armis by ServiceNow Threat and Defense publicou dois alertas no blog da Armis na Community (09/12). Em 08/12, a Microsoft corrigiu a <strong>CVE-2026-142748</strong> (apelido NemesIIS): execução remota de código sem login no ASP.NET clássico sobre IIS, CVSS 9.8.</li><li><strong>Afetados:</strong> .NET Framework 3.5 e 4.6.2 a 4.8.1 servindo ASP.NET clássico pelo IIS. <strong>Não afetados:</strong> ASP.NET Core e .NET 5 ou superior.</li><li>Segundo o alerta, há exploração ativa desde 09/12 e prova de conceito pública desde 08/12. O alerta atualizado diz que a CVE entrou no CISA KEV em 09/12.</li><li><strong>Early Warning:</strong> o Armis Centrix for Early Warning adicionou a CVE à lista em 09/12 (tipo Intel, Admiralty Score A2).</li><li>O alerta atualizado cita também a <strong>CVE-2026-145705</strong> (IIS2Bleed), corrigida no mesmo ciclo, sem exploração confirmada até 09/12.</li></ul>"
            ],
            [
              "Por que importa",
              "Muitos produtos usam ASP.NET clássico no IIS sem que o time saiba: o alerta cita Outlook on the web do Exchange, RD Web Access, WSUS e portais de fornecedores. Se você tem o app <strong>Early Warning for Security Exposure Management</strong>, a marcação de Early Warning pode subir a prioridade desses vulnerable items antes de o scanner ter a detecção."
            ],
            [
              "Onde aparece na ServiceNow",
              "O flag de Early Warning e o Admiralty score ficam na entrada da NVD e podem entrar como critério com peso na risk rule do USEM (ver tutorial)."
            ]
          ],
          "suggestion": "Use a CVE como teste do processo: confira se ela já aparece com o flag de Early Warning na sua instância, rode o Preview da risk rule e veja se os servidores IIS expostos à internet sobem para o topo. Se não subirem, o peso do critério está baixo. Em paralelo, cruze a lista de servidores Windows com IIS no CMDB com os resultados do Tenable ou do Defender para achar quem ainda não tem o patch.",
          "howto": [
            {
              "featured": true,
              "title": "Adicionar o critério de Early Warning a uma risk rule",
              "release": "Família Brazil · Early Warning for Security Exposure Management (USEM)",
              "basis": "Resumo da página oficial \"Add Early Warning criteria to a risk rule\" (docs, atualizada em 10/09/2026).",
              "prereqs": [
                "Role <code>sn_sec_calculator.admin</code>.",
                "Plugin Early Warning for Security Exposure Management instalado e pelo menos uma execução da integração concluída, para os campos de Early Warning aparecerem no construtor de critérios."
              ],
              "path": "Workspaces &gt; Security Exposure Management Workspace",
              "steps": [
                "Abra o <strong>Security Exposure Management Workspace</strong> e, no painel de navegação, selecione <strong>Administration</strong>.",
                "Em <strong>Configurations</strong>, no tile <strong>Risk calculators</strong>, selecione <strong>Review</strong>.",
                "Abra a risk rule que vai receber o critério (ex.: <strong>Default Risk Rule</strong>).",
                "Na seção <strong>Criteria</strong>, selecione <strong>+ New criteria</strong>.",
                "Em <strong>Reference table</strong>, escolha <strong>Vulnerable Item --&gt; Vulnerability</strong>; em <strong>Table</strong>, <strong>National Vulnerability Database Entry</strong>.",
                "Em <strong>Field</strong>, digite <strong>armis</strong> e escolha o flag de Early Warning (peso só por estar na lista) ou o Admiralty score (para considerar a confiança).",
                "Informe o peso em <strong>Weightage %</strong> e selecione <strong>Update</strong>."
              ],
              "note": "A doc recomenda usar <strong>Preview</strong> na seção Criteria para ver como a regra pontua os vulnerable items existentes antes de salvar. A página mostra o caminho sem separador (\"WorkspacesSecurity Exposure Management Workspace\"); o \"&gt;\" foi reconstruído. <em>Sugestão:</em> comece com peso baixo e compare o ranking antes e depois com uma CVE conhecida, como a NemesIIS.",
              "docUrl": "https://www.servicenow.com/docs/r/security-management/add-armis-early-warning-risk-rule.html"
            }
          ],
          "sources": [
            {
              "title": "NemesIIS: critical .NET Framework vulnerability exploited in the wild (Armis by ServiceNow, Community, 09/12/2026)",
              "url": "https://www.servicenow.com/community/armis-blog/nemesiis-critical-net-framework-vulnerability-exploited-in-the/ba-p/3628976",
              "note": "Alerta inicial: CVE, versões afetadas e inclusão no Early Warning em 09/12."
            },
            {
              "title": "Updated NemesIIS (CVE-2026-142748) + IIS2Bleed (CVE-2026-145705) Intelligence Report (Community, 09/12/2026)",
              "url": "https://www.servicenow.com/community/armis-blog/updated-nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/ba-p/3628979",
              "note": "Atualização: CISA KEV e a CVE relacionada IIS2Bleed."
            },
            {
              "title": "Add Early Warning criteria to a risk rule (docs Brazil)",
              "url": "https://www.servicenow.com/docs/r/security-management/add-armis-early-warning-risk-rule.html",
              "note": "Procedimento oficial do tutorial."
            },
            {
              "title": "Early Warning for Security Exposure Management (docs Brazil)",
              "url": "https://www.servicenow.com/docs/r/security-management/armis-early-warning-integration.html",
              "note": "Visão geral do app."
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Estratégia e agentes",
            "VR / USEM"
          ],
          "kicker": "Newsroom · 08/12/2026",
          "title": "Criptografia pós-quântica: Cryptographic Asset Compliance disponível com ITOM e produto de PQC previsto para o 1º tri/2027",
          "rows": [
            [
              "O que mudou",
              "<ul><li>Novo comunicado (08/12) detalha como a plataforma junta TI e segurança para achar, priorizar e trocar criptografia vulnerável a computação quântica.</li><li><strong>Disponível agora:</strong> o <strong>Cryptographic Asset Compliance</strong> (CAC), com o ServiceNow IT Operations Management, inventaria certificados TLS e chaves em ambiente local, nuvem e SaaS e classifica ativos não conformes com orientações do NIST, FIPS e ISO. A geração de <strong>CBOM</strong> (cryptography bill of materials) está disponível no Application Security.</li><li><strong>Priorização:</strong> o Unified Exposure Management avalia os achados de criptografia considerando exposição à internet e vulnerabilidades conhecidas.</li><li><strong>Previsto:</strong> um produto de Post Quantum Cryptography (PQC) no 1º trimestre de 2027, com inventário criptográfico automático. O <strong>Crypto Inventory</strong> segue em early access.</li><li>O comunicado lembra o <strong>Field Encryption Enterprise</strong> do ServiceNow Vault (release Australia), que deixa as chaves do cliente no AWS KMS.</li></ul>"
            ],
            [
              "Por que importa",
              "Na edição nº 5, o Cryptography Asset Compliance aparecia como \"previsto para dezembro\" sem anúncio. Agora há confirmação oficial de disponibilidade, mas ligada ao <strong>ITOM</strong>, não ao SecOps. Para o IRM, o comunicado fala em monitorar controles com evidência para NIST, DORA, NIS2 e GDPR."
            ]
          ],
          "suggestion": "Se a empresa tem ITOM, peça ao account team para confirmar se o CAC já está no seu contrato. Um primeiro uso prático: listar certificados TLS de serviços expostos à internet que vencem em até 90 dias, criar o controle \"certificados com algoritmo aprovado\" no Policy &amp; Compliance e usar a lista como evidência.",
          "sources": [
            {
              "title": "Cryptographic resilience becomes a governed enterprise workflow with the ServiceNow Super Intelligence Control Tower (Newsroom, 08/12/2026)",
              "url": "https://newsroom.servicenow.com/press-releases/details/2026/Cryptographic-resilience-becomes-a-governed-enterprise-workflow-with-the-ServiceNow-Super-Intelligence-Control-Tower/default.aspx",
              "note": "Fonte de disponibilidade (CAC e CBOM) e da previsão do PQC."
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "VR / USEM"
          ],
          "kicker": "Community (secops-articles) · 07/12/2026",
          "title": "Integrações de VR paradas na fila em não-produção: causa e como liberar",
          "rows": [
            [
              "O que mudou",
              "<ul><li>Uma funcionária da ServiceNow publicou um artigo sobre integrações de VR (o texto cita Qualys, Microsoft Defender for Cloud e Microsoft Defender TVM) que ficam <strong>In progress</strong> por muito tempo e não importam dados, mesmo com credenciais válidas.</li><li><strong>Causa:</strong> execuções antigas sob demanda deixam entradas no estado <strong>Queued</strong> na tabela <code>sn_vul_ds_import_q_entry</code>. Enquanto elas existem, as execuções novas da mesma integração não andam.</li><li><strong>Contorno do artigo:</strong> na execução In progress, abrir a lista <strong>Vulnerability Data Source Import Queue Entries</strong>, filtrar por Queued e mudar para <strong>Error</strong> só as entradas confirmadamente velhas.</li><li>Um comentário de usuário (10/12) lembra que a integração do Wiz usa outras tabelas: <code>sn_vul_int_fw_ds_import_q_entry</code> e <code>sn_vul_int_fw_integration</code>.</li></ul>"
            ],
            [
              "Por que importa",
              "Afeta as integrações do guia (Qualys, Defender TVM, Wiz). O artigo avisa: mudar uma entrada ativa interrompe um import válido, e mudar para Error não reprocessa nada; é preciso rodar a integração de novo."
            ],
            [
              "Integrações afetadas",
              "Registrado no Radar de erros de Qualys, Microsoft Defender Vulnerability Management e Wiz."
            ]
          ],
          "suggestion": "Em ambientes de teste, combine com o time uma regra simples: não disparar a mesma integração de novo antes de a anterior terminar. Antes de mexer na fila, agrupe a tabela por status (o passo que a doc oficial indica) e anote quais entradas vai mudar.",
          "sources": [
            {
              "title": "VR: Integrations Stuck in Queue in Non Production (Community, funcionária ServiceNow, 07/12/2026)",
              "url": "https://www.servicenow.com/community/secops-articles/vr-integrations-stuck-in-queue-in-non-production/ta-p/3627681",
              "note": "Causa e contorno."
            },
            {
              "title": "Troubleshooting Common Vulnerability Reporting Framework data import (docs Brazil)",
              "url": "https://www.servicenow.com/docs/r/security-management/vulnerability-response/troubleshooting-cvrf-data-import.html",
              "note": "A doc oficial citada pelo artigo: agrupar sn_vul_ds_import_q_entry por status quando a execução demora."
            }
          ]
        },
        {
          "module": "irm",
          "subs": [
            "Upgrades",
            "Continuous Authorization and Monitoring"
          ],
          "alert": true,
          "kicker": "Release notes · 08/12/2026",
          "title": "Brazil Patch 3: 222 correções, correções de segurança e ajuste no CAM",
          "rows": [
            [
              "O que mudou",
              "<ul><li>O <strong>Brazil Patch 3</strong> saiu em 08/12/2026 com 222 correções. As correções de segurança estão no <strong>KB3234716</strong> (Now Support); as notas de upgrade estão nos KB3237184 e KB3235732.</li><li><strong>IRM:</strong> PRB2121820 (GRC: Continuous Authorization and Monitoring) corrige campos de authorization boundary que sumiam no upgrade de Zurich para as versões 22.x do Australia com o plugin CAM WS.</li><li><strong>Governança de IA:</strong> PRB2129231 (AI Security and Privacy) corrige o agente AICT Security Threat Analyzer, que ficava ativo na versão 6.0.10 do app quando deveria estar inativo (consumo excessivo de Now Assist).</li><li>Na lista pública não há correção com categoria de Security Operations.</li></ul>"
            ],
            [
              "Por que importa",
              "A ServiceNow recomenda o patch pelas correções de segurança. Os KBs estão atrás de login e não foram lidos aqui."
            ]
          ],
          "suggestion": "Se você usa o CAM e veio de Zurich, inclua no teste de regressão a abertura de um authorization boundary e confira os campos. Se usa o AI Control Tower com o app AI Security and Privacy, confira o estado do agente Security Threat Analyzer depois do patch.",
          "sources": [
            {
              "title": "Brazil Patch 3 (release notes, 08/12/2026)",
              "url": "https://www.servicenow.com/docs/r/release-notes/brazil-patch-3.html",
              "note": "Data, número de correções, PRBs citados e KBs."
            }
          ]
        }
      ],
      "notes": "BCM, Crisis Management e Operational Resilience: nenhuma novidade oficial (release notes, Store Version History, blog e artigos de GRC na Community e newsroom conferidos em 14/12). A Store Version History segue sem versões novas de SecOps e IRM desde 05/11; a página de release notes do Brazil Patch 3 foi a única atualização oficial de release na semana. Sem \"Como aplicar\" no item de criptografia (comunicado sem procedimento; PQC é previsão), no Brazil Patch 3 (detalhes nos KBs atrás de login) e no item da fila de integrações (a doc oficial só manda agrupar a tabela por status; o passo de mudar entradas para Error vem do artigo da Community, não de procedimento oficial). A página de eventos da Community não carregou nesta execução (\"Some Community features are unavailable\"), então a agenda não ganhou eventos novos. A varredura de erros cobriu a primeira página do fórum de SecOps, os artigos de SecOps e Armis, o fórum de GRC e a base de conhecimento da BitSight; o developer-forum não foi varrido. Armis e Veza: o Cryptographic Asset Compliance passou a \"disponível\" (com ITOM) e entrou o produto de PQC como previsto para o 1º tri/2027; o comunicado de 08/12 não cita a Armis pelo nome. Tier 2 SOC AI Specialist e Vulnerability Resolution AI Specialist seguem sem anúncio de disponibilidade."
    },
    {
      "id": 5,
      "date": "2026-12-07",
      "period": "semana de 30/11 a 07/12/2026",
      "summary": [
        {
          "tag": "Criptografia",
          "module": "secops",
          "html": "<strong>Pós-quântica:</strong> depois do alerta da NSA de 02/12, a ServiceNow publicou o seu plano. O <strong>Crypto Inventory</strong> está em Early Access como add-on do Armis Centrix e mapeia onde há criptografia fraca nos ativos. A orientação é priorizar pelo tempo de vida do dado protegido."
        },
        {
          "tag": "IRM",
          "module": "irm",
          "html": "<strong>Compliance Case Management:</strong> guia novo de um administrador da ServiceNow explica o app de ponta a ponta: pedidos e casos, triagem, investigação com Smart Assessment Engine e controle do que precisa ser reportado ao regulador (tutorial da semana)."
        },
        {
          "tag": "Agentes",
          "module": "secops",
          "html": "<strong>Governança de agentes de IA na AWS:</strong> o Super Intelligence Control Tower vai se integrar ao Amazon Bedrock AgentCore, com políticas sincronizadas e AI Passport. Por enquanto é preview com clientes selecionados, sem data."
        },
        {
          "tag": "BCM",
          "module": "irm",
          "html": "<strong>BCM, Crisis Management e Operational Resilience:</strong> sem novidade oficial na semana. Também não saíram versões novas na Store desde 05/11. Dos produtos de \"Autonomous Security\" previstos para dezembro, nenhum foi anunciado como disponível até 07/12."
        },
        {
          "tag": "Radar de erros",
          "module": "secops",
          "html": "<strong>Tenable:</strong> o caso do VIT reaberto como \"Target Missed\" ganhou contorno (usar <strong>Last opened</strong> na Remediation Target Rule). Novo registro: CIs criados em Unclassed Hardware quando não há match. Revisão mensal: roles do <strong>Qualys</strong> atualizadas conforme a doc de 11/11."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "Estratégia e agentes",
            "VR / USEM"
          ],
          "kicker": "Newsroom e Community · 03/12/2026",
          "title": "Criptografia pós-quântica: Crypto Inventory em Early Access e CBOM no Armis Centrix",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Contexto:</strong> em 02/12, agências do governo dos EUA (ONCD, NSA e CISA) publicaram uma declaração conjunta e a NSA lançou o advisory \"Immediate Actions to Push Toward Post-Quantum\". Segundo o texto da ServiceNow, a conclusão das agências é que não há perigo amplo e imediato para a criptografia atual, mas a migração não pode esperar.</li><li><strong>Posição da ServiceNow (newsroom, 03/12):</strong> o problema é de inventário, dependências, governança e gestão de mudança. O texto diz que a ServiceNow não fornece algoritmos e cita um <strong>Crypto Inventory</strong> em early access, que mapeia onde há criptografia em ativos gerenciados e não gerenciados e alimenta o CMDB.</li><li><strong>Detalhes no blog da Armis (Community, 03/12, publicado por funcionária da ServiceNow):</strong> o Crypto Inventory é um <strong>add-on Early Access do Armis Centrix</strong>. Ele mostra algoritmos, certificados e chaves públicas de cada ativo e marca o que está fraco ou desatualizado. O <strong>Armis Centrix for Application Security</strong> passa a gerar o CBOM (cryptographic bill of materials) das aplicações no próprio scan.</li><li><strong>Divisão de papéis segundo a ServiceNow:</strong> Security Operations sequencia a remediação, ITSM e ITOM executam as trocas, e o IRM guarda política, atestação e evidência da migração.</li></ul>"
            ],
            [
              "Por que importa",
              "É a primeira vez que a ServiceNow descreve, com nome de capacidade, como pretende tratar o inventário criptográfico. A ordem recomendada é inventariar, priorizar pelo tempo que o dado precisa ficar secreto e só então trocar. O \"Cryptography Asset Compliance\", previsto para dezembro desde agosto, não é citado pelo nome nesse texto e continua sem anúncio de disponibilidade."
            ],
            [
              "O que ainda não dá para afirmar",
              "Não há release note nem página de procedimento na documentação para o Crypto Inventory. Também não há informação oficial de licença, preço ou critério de entrada no Early Access."
            ]
          ],
          "suggestion": "Abra já um risco no IRM para \"migração para criptografia pós-quântica\", com dono e prazo, e ligue a ele os controles de gestão de certificados que você já tem. Para VR, um primeiro passo sem produto novo: levante os VITs e achados ligados a algoritmos fracos ou chaves pequenas (ex.: TLS antigo, RSA de 1024 bits) que os scanners já trazem e trate como um grupo de remediação. Se o seu time usa Armis Centrix, pergunte ao account team como entrar no Early Access do Crypto Inventory.",
          "sources": [
            {
              "title": "ServiceNow Super Intelligence Control Tower boosts cryptographic resilience, the enterprise challenge of the AI era (Newsroom)",
              "url": "https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-Super-Intelligence-Control-Tower-boosts-cryptographic-resilience-the-enterprise-challenge-of-the-AI-era/default.aspx",
              "note": "03/12/2026, texto de opinião do Futures Director da ServiceNow"
            },
            {
              "title": "NSA's post-quantum warning: how to find, prioritize and replace vulnerable cryptography (Community, armis-blog)",
              "url": "https://www.servicenow.com/community/armis-blog/nsa-s-post-quantum-warning-how-to-find-prioritize-and-replace/ba-p/3626895",
              "note": "03/12/2026, publicado por funcionária da ServiceNow; reproduz o blog da Armis"
            }
          ]
        },
        {
          "module": "irm",
          "subs": [
            "Policy & Compliance",
            "Compliance Case Management"
          ],
          "kicker": "Community (grc-articles) · 04/12/2026",
          "title": "Compliance Case Management: guia oficial explica o app de ponta a ponta",
          "rows": [
            [
              "O que mudou",
              "<ul><li>Um administrador da Community publicou o artigo \"What is Compliance Case Management?\". Não é recurso novo: o app <strong>GRC: Compliance Case Management</strong> já existe (última versão na Store em 10/09/2026). O artigo organiza como usar.</li><li><strong>Dois tipos de registro:</strong> <em>compliance requests</em> (pedidos de orientação, revisão ou aprovação) e <em>compliance cases</em> (relatos de possível não conformidade, conduta, violação de política ou reclamação).</li><li><strong>Entradas:</strong> Employee Center, Anonymous Reporting Center, caixa de e-mail de compliance e integrações via API.</li><li><strong>Ciclo de vida padrão:</strong> new, triage, investigation, resolution, post-case review e closure. O State Model Configuration permite fluxos diferentes por tipo de caso, e regras de prazo podem usar regulador, jurisdição ou regulamento.</li><li><strong>Investigação:</strong> tarefas de caso para outras áreas e questionários do Smart Assessment Engine. Segundo o artigo, só templates publicados, categorizados para CCM e voltados a Action tasks e Compliance cases aparecem, e um administrador precisa habilitar o Smart Assessment Engine para o CCM.</li><li><strong>Ligação com o IRM:</strong> o caso se liga a entidades, políticas, citações, controles, control objectives e risk events. Achados viram issues. Para cada regulamento afetado, dá para registrar se a violação é reportável, o status e a data de entrega ao regulador.</li><li><strong>IA:</strong> a skill de resumo de caso do ServiceNow Otto for IRM precisa ser ativada no AI Admin Hub e exige a role de usuário de IA de caso GRC.</li></ul>"
            ],
            [
              "Por que importa",
              "Para quem já tem Policy &amp; Compliance, o CCM fecha o ciclo: uma denúncia ou violação vira caso, o caso aponta controle ineficaz ou ausente e isso volta para políticas e riscos. A parte de \"reportável ou não\" ajuda a documentar decisões que reguladores costumam pedir."
            ]
          ],
          "suggestion": "Comece com dois tipos de caso só: \"pedido de orientação sobre política\" (request) e \"suspeita de violação de política\" (case). Ligue cada caso à política e ao controle afetados desde o primeiro dia; assim, no fim do trimestre, dá para mostrar quais controles mais geraram casos. Se a empresa tem canal de denúncia externo, avalie se ele deve entrar pelo Anonymous Reporting Center ou por API.",
          "howto": [
            {
              "featured": true,
              "title": "Criar um compliance case no Compliance Workspace",
              "release": "Família Brazil · GRC: Compliance Case Management",
              "basis": "Resumo da página oficial \"Create a compliance case in the Compliance Workspace\" (docs, atualizada em 10/09/2026).",
              "prereqs": [
                "Roles <code>sn_compliance_ws.corporate_compliance_analyst</code> e <code>sn_compliance_ws.corporate_compliance_manager</code> (a doc lista as duas).",
                "App GRC: Compliance Case Management instalado."
              ],
              "path": "All &gt; Compliance Workspace",
              "steps": [
                "Vá em <strong>All &gt; Compliance Workspace</strong>.",
                "Selecione o ícone <strong>Compliance case management</strong>.",
                "Em <strong>Create</strong>, escolha <strong>Case</strong>.",
                "Preencha os campos do formulário (a doc descreve cada um na página \"Compliance Case form\").",
                "Selecione <strong>Save</strong>."
              ],
              "note": "Segundo a doc, esse caminho serve para o time de compliance registrar casos recebidos por telefone ou e-mail e anexar os detalhes. O caminho de menu foi reconstruído: a página exibe \"AllCompliance Workspace\" sem separador. <em>Sugestão:</em> defina antes, no State Model Configuration, os tipos de caso e as condições de avanço, para que os primeiros casos já sigam o fluxo certo.",
              "docUrl": "https://www.servicenow.com/docs/r/governance-risk-compliance/compliance-case-management/create-compliance-case.html"
            }
          ],
          "sources": [
            {
              "title": "What is Compliance Case Management? (Community, grc-articles)",
              "url": "https://www.servicenow.com/community/grc-articles/what-is-compliance-case-management/ta-p/3626836",
              "note": "04/12/2026, autor com rank de Administrator na Community"
            },
            {
              "title": "Create a compliance case in the Compliance Workspace (docs)",
              "url": "https://www.servicenow.com/docs/r/governance-risk-compliance/compliance-case-management/create-compliance-case.html",
              "note": "família Brazil"
            },
            {
              "title": "GRC: Compliance Case Management release notes (Store Version History)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-grc-rn-compliance-case-mgmt.html",
              "note": "última atualização em 10/09/2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Estratégia e agentes"
          ],
          "kicker": "Newsroom · AWS re:Invent, 01/12/2026",
          "title": "Control Tower e Amazon Bedrock AgentCore: governança de agentes de IA da política à ação (preview)",
          "rows": [
            [
              "O que mudou",
              "<ul><li>A ServiceNow anunciou a integração do <strong>Super Intelligence Control Tower</strong> com o <strong>Amazon Bedrock AgentCore</strong>.</li><li>Políticas de uso de IA definidas uma vez e sincronizadas nos dois lados (o exemplo do anúncio é um orçamento de tokens por time).</li><li>Com o <strong>AI Passport</strong>, o agente apresenta seu contexto de negócio e governança antes de acessar ferramentas. O passaporte pode ser desativado na hora.</li><li>O AgentCore analisa os logs de atividade e aponta a ação em que o agente saiu dos limites; o caso pode ser tratado em tempo real ou ir para revisão humana.</li><li><strong>Disponibilidade:</strong> em desenvolvimento, em teste com clientes selecionados. A ServiceNow diz que vai informar a disponibilidade depois.</li></ul>"
            ],
            [
              "Por que importa",
              "Para IRM e segurança, é a governança de agentes saindo da ServiceNow e chegando a onde o agente roda. O cliente citado no anúncio usa o Control Tower para registrar riscos e controles dos agentes e planeja \"kill switches\" aplicados na AWS. O anúncio não cita Veza nem Armis."
            ]
          ],
          "suggestion": "Se a empresa já tem agentes em produção na AWS, comece pelo inventário: cadastre cada agente como ativo de IA, com dono, finalidade e dados que acessa, e ligue a ele os riscos de IA no IRM. Isso vale com ou sem a integração nova e deixa o terreno pronto quando ela sair.",
          "sources": [
            {
              "title": "ServiceNow brings real-time governance and management to AI agents built on AWS (Newsroom)",
              "url": "https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-brings-real-time-governance-and-management-to-AI-agents-built-on-AWS/default.aspx",
              "note": "01/12/2026"
            }
          ]
        }
      ],
      "notes": "Semana sem versões novas na Store (a última leva continua sendo a de 05/11) e sem patch novo da família Brazil; os hotfixes Brazil Patch 2 W48 e 2m W48 (25/11) só têm notas no Now Support. BCM, Crisis Management e Operational Resilience: nenhuma novidade oficial (release notes, Store, Community e newsroom conferidos). Armis e Veza: entrou o Crypto Inventory (Early Access) e o CBOM do Armis Centrix for Application Security; os produtos de \"Autonomous Security\" previstos para dezembro seguem sem anúncio de disponibilidade. Sem \"Como aplicar\" nos itens de criptografia e da AWS: não há página de procedimento oficial (um é Early Access e o outro é preview). Revisão mensal do guia: as 77 páginas da doc citadas respondem; só a de pré-requisitos do Qualys mudou desde 08/11. Avisos de fabricante conferidos e não registrados: a mudança de paginação no endpoint list_scans do Tenable VM (prevista para 19/01/2027) não aparece nas REST messages da integração da ServiceNow, que usa os exports; sobre a aposentadoria das Advanced Hunting APIs do MDE/XDR (aviso MC1220762 da Microsoft, fim em 01/02/2027), a doc da integração do Defender para SIR só pede as permissões SecurityIncident do Graph e não há nota da ServiceNow sobre impacto; se você usa consultas de advanced hunting em fluxos próprios, confira. Sem eventos novos de SecOps ou GRC na agenda."
    },
    {
      "id": 4,
      "date": "2026-11-30",
      "period": "semana de 23/11 a 30/11/2026 (com versões da Store de 05/11 e o Brazil Patch 2m de 20/11, que ainda não tinham entrado)",
      "summary": [
        {
          "tag": "SecOps",
          "module": "secops",
          "html": "<strong>NVD 30.7.4:</strong> mudar o indicador de ransomware ou de Early Warning de uma CVE agora recalcula o risco dos VITs. O EPSS ficou de fora de propósito. Para incluí-lo, adicione a condição na business rule <strong>Set recalculate flag</strong> (tutorial da semana)."
        },
        {
          "tag": "SIR",
          "module": "secops",
          "html": "<strong>Integrações do SIR (Store de 05/11):</strong> o Zscaler 11.2.7 aceita <strong>OAuth 2.0</strong>. O CrowdStrike Next-Gen SIEM 2.4.5 para de criar incidentes duplicados. O conector do SharePoint 1.3.5 volta a criar subscriptions depois da mudança no Microsoft Graph."
        },
        {
          "tag": "Patch",
          "module": "secops",
          "html": "<strong>Brazil Patch 2 e 2m:</strong> corrigem os dashboards do <strong>SIR Workspace</strong> que davam \"Page not found\" depois do upgrade para Brazil e ACLs inválidas no Exception Management do Configuration Compliance."
        },
        {
          "tag": "BCM",
          "module": "irm",
          "html": "<strong>BCM, Crisis Management e Operational Resilience:</strong> sem novidade oficial na semana. O Brazil Patch 2m traz as versões de 08/10 (BCM Advanced 2.1.2, Crisis Management 12.1.2), já cobertas na edição nº 2. No IRM, o TPRM Prime 23.1.0 passa a aceitar o modelo Gemma 4 nas skills de IA."
        },
        {
          "tag": "Radar de erros",
          "module": "secops",
          "html": "Três registros novos: <strong>Tenable</strong> (VIT reaberto já como \"Target Missed\" por causa do First Found antigo, sem solução), <strong>Defender</strong> (como reprocessar um incidente já ingerido, por funcionário da ServiceNow) e <strong>Early Warning</strong> (risco não era recalculado, corrigido no NVD 30.7.4)."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "VR / USEM"
          ],
          "kicker": "Security Operations · Store, 05/11/2026",
          "title": "NVD 30.7.4: indicadores de ransomware e Early Warning passam a recalcular o risco",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Vulnerability Response Integration with NVD 30.7.4:</strong> antes, quando o indicador de ransomware ou de Early Warning de uma CVE mudava, o risk score dos vulnerable items afetados não era reavaliado. Agora é. A melhoria também deixa mais confiável o roll-up dos dados de SSVC da CVE para as vulnerabilidades.</li><li><strong>EPSS fica de fora de propósito:</strong> segundo a release note, o EPSS muda quase todo dia, então mudanças nele não disparam reavaliação automática. Quem quiser incluir precisa adicionar o EPSS às condições de reavaliação.</li><li><strong>Vulnerability Response Common Workspace 30.9.5:</strong> volta a ser possível criar CI lookup rules para fontes que fazem scan de VR e de AVR. O formulário mostra e exige o campo <strong>Applies to</strong> quando necessário e não se apaga mais quando o save falha.</li></ul>"
            ],
            [
              "Integrações afetadas",
              "Armis Early Warning (o card ganhou um registro \"resolvido\" no radar de erros). Indiretamente, todas as fontes de CVE que alimentam regras de risco com ransomware ou Early Warning."
            ],
            [
              "Por que importa",
              "Sem essa correção, uma CVE que passava a ter sinal de exploração iminente continuava com o risco antigo nos VITs até outro evento disparar o recálculo. Para quem usa o Early Warning como critério na regra de risco, era justamente o caso de uso que falhava."
            ]
          ],
          "suggestion": "Depois de atualizar o NVD para a 30.7.4, escolha uma CVE com Early Warning recente e confira se o risk score dos VITs mudou. Se a sua regra de risco usa EPSS, decida com o time se vale recalcular a cada mudança diária: o volume de recálculos pode ser alto em instâncias grandes. Teste em sub-produção antes.",
          "howto": [
            {
              "featured": true,
              "title": "Incluir o EPSS nas condições de recálculo do risco",
              "release": "Família Brazil · Vulnerability Response (vale também para as famílias anteriores, que têm a mesma página)",
              "basis": "Resumo da página oficial \"Add EPSS Score condition in Risk calculator Business Rule\" (docs, atualizada em 10/09/2026). A necessidade de fazer isso foi reforçada na release note do NVD 30.7.4.",
              "prereqs": [
                "Role <code>sn_vul.manage_risk_score_configuration</code>."
              ],
              "path": "All &gt; System Definition &gt; Business Rule",
              "steps": [
                "Vá em <strong>System Definition &gt; Business Rule</strong>.",
                "Procure a business rule <strong>Set recalculate flag</strong>. Existem duas com esse nome; a doc diz que você pode usar qualquer uma delas.",
                "Abra a aba <strong>When to run</strong>.",
                "Selecione <strong>Add \"OR\" Clause</strong>, escolha <strong>EPSS Score</strong> no campo e <strong>changes</strong> no operador.",
                "Selecione <strong>Update</strong>."
              ],
              "note": "Segundo a doc, esse procedimento é necessário para que as atualizações de EPSS nas vulnerabilidades desçam para os vulnerable items. O caminho de menu foi reconstruído: a página exibe \"AllSystem DefinitionBusiness Rule\" sem separadores. <em>Sugestão:</em> como isso altera uma business rule OOB, registre a mudança num update set e revise-a a cada upgrade do VR.",
              "docUrl": "https://www.servicenow.com/docs/r/security-management/vulnerability-response/add-epss-score-condition-risk-calc-business-rule.html"
            }
          ],
          "sources": [
            {
              "title": "Vulnerability Response Integration with NVD release notes (Store Version History)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-secops-rn-vr-nvd.html",
              "note": "versão 30.7.4, novembro de 2026"
            },
            {
              "title": "Vulnerability Response Common Workspace release notes (Store Version History)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-secops-rn-vr-common-ws.html",
              "note": "versão 30.9.5, novembro de 2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "SIR"
          ],
          "kicker": "Security Operations · Store, 05/11/2026",
          "title": "Integrações do SIR: OAuth 2.0 no Zscaler e fim dos duplicados do CrowdStrike Next-Gen SIEM",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Security Incident Response integration with Zscaler 11.2.7:</strong> passa a aceitar autenticação <strong>OAuth 2.0 client-credentials</strong>, além de basic auth com API key. Você escolhe o método que combina com o seu tenant Zscaler e pode trocar quando quiser; todos os recursos funcionam com os dois.</li><li><strong>CrowdStrike Next-Gen SIEM 2.4.5:</strong> detecções com IDs compostos longos (cerca de 105 caracteres) não são mais truncadas. Isso evita security incidents duplicados quando a CrowdStrike atualiza essas detecções depois. A tela de Mapping mostra as cinco primeiras sample events sem esperar a busca terminar.</li><li><strong>Microsoft SharePoint File Explorer Connector 1.3.5:</strong> corrige falhas na criação de subscriptions causadas pelo novo modelo de segurança do Microsoft Graph. As subscriptions existentes não são afetadas.</li></ul>"
            ],
            [
              "Por que importa",
              "OAuth 2.0 tira a dependência de usuário, senha e API key de um admin do Zscaler. Os duplicados do NG-SIEM inflavam a fila do SOC e as métricas de MTTR."
            ],
            [
              "Fora do guia",
              "Nenhuma das três integrações está nos 16 cards da aba Integrações, por isso não houve registro no radar de erros."
            ]
          ],
          "suggestion": "Se você usa o Zscaler no SIR, planeje a troca para OAuth 2.0 junto com a revisão de contas de serviço. A doc diz que configurações antigas continuam em Basic Auth até alguém trocar o Authentication Type. Para o NG-SIEM, depois de atualizar, procure incidentes duplicados abertos antes da 2.4.5 e feche-os como duplicados.",
          "howto": [
            {
              "title": "Trocar a integração Zscaler do SIR para OAuth 2.0",
              "release": "Família Brazil · Security Incident Response integration with Zscaler (OAuth disponível a partir da 11.2.7)",
              "basis": "Resumo da página oficial \"Install and configure Security Incident Response integration with Zscaler\" (docs, release Brazil).",
              "prereqs": [
                "Role <code>sn_si.admin</code>.",
                "App Security Incident Response integration with Zscaler instalado pela Store.",
                "Client ID, Client Secret e Vanity Domain do Zscaler ZIdentity."
              ],
              "path": "Security Operations &gt; Integrations &gt; Integration Configurations",
              "steps": [
                "Vá em <strong>Security Operations &gt; Integrations &gt; Integration Configurations</strong>.",
                "Procure o tile <strong>Security Incident Response integration with Zscaler</strong> e abra a configuração existente (ou selecione <strong>Configure</strong> &gt; <strong>Create new configuration</strong>).",
                "Em <strong>Authentication Type</strong>, escolha <strong>OAuth 2.0</strong>.",
                "Preencha <strong>Vanity Domain (Token Domain)</strong> (ex.: acme.zslogin.net), <strong>Client ID</strong> e <strong>Client Secret</strong>.",
                "Selecione <strong>Validate and Update</strong>. A instância confere os campos e valida a conexão pedindo um token ao endpoint OAuth do ZIdentity."
              ],
              "note": "A doc avisa que configurações criadas antes do suporte a OAuth usam Basic Auth; para trocar, basta mudar o Authentication Type, preencher os campos do novo método e validar. O caminho de menu foi reconstruído: a página exibe \"Security OperationsIntegrationsIntegration Configurations\" sem separadores.",
              "docUrl": "https://www.servicenow.com/docs/r/security-management/security-incident-response/install-zscaler-integration-for-security-operations.html"
            }
          ],
          "sources": [
            {
              "title": "Security Incident Response integration with Zscaler release notes (Store Version History)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-secops-rn-zscaler.html",
              "note": "versão 11.2.7, novembro de 2026"
            },
            {
              "title": "Security Incident Response Integration with CrowdStrike Next-Gen SIEM release notes (Store Version History)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-secops-rn-sir-int-crowdstrike-next-gen-siem.html",
              "note": "versão 2.4.5, novembro de 2026"
            },
            {
              "title": "Microsoft SharePoint File Explorer Connector for SIR release notes (Store Version History)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-secops-rn-ms-sharepoint-file-explorer.html",
              "note": "versão 1.3.5, novembro de 2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "SIR",
            "VR / USEM",
            "Configuration Compliance"
          ],
          "kicker": "Security Operations · Release notes de patch, 05/11 e 20/11/2026",
          "title": "Brazil Patch 2 e 2m: dashboards do SIR Workspace voltam a abrir",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>PRB2069672 (Security Incident Response Workspace):</strong> depois do upgrade para Brazil, a maioria dos dashboards do menu lateral não carregava e mostrava \"Page not found\". Corrigido no Brazil Patch 2 (05/11).</li><li><strong>PRB2069210 (Vulnerability Response):</strong> ACLs inválidas na configuração de Exception Management do Configuration Compliance. Corrigido no mesmo patch.</li><li><strong>Brazil Patch 2m (20/11):</strong> é um release mensal \"m\". Segundo a nota, inclui tudo do Patch 2 mais as versões mais novas das apps de IA e das apps compatíveis da Store. Para SecOps, a mudança listada é a compatibilidade com Brazil do <strong>Operational Technology Vulnerability Response 31.0.2</strong> e do OT Hardware Vulnerability Assessment 4.2.1 (PRB2107414).</li></ul>"
            ],
            [
              "Atenção",
              "A lista de apps da Store que acompanha o Patch 2m traz versões anteriores às de novembro para várias apps de SecOps (por exemplo, Vulnerability Response 30.9.2, NVD 30.4.2, Tenable 30.4.4 e Wiz 32.7.0). As versões de 05/11 continuam vindo pela Store."
            ],
            [
              "Por que importa",
              "Quem subiu para Brazil e perdeu os dashboards do SIR Workspace tem a correção oficial no Patch 2. O aviso das versões evita achar que o patch \"m\" já deixou as integrações de VR na última versão."
            ]
          ],
          "suggestion": "Se os dashboards do SIR Workspace sumiram depois do upgrade, confira o patch da instância antes de abrir caso. Depois de aplicar o Patch 2m, compare as versões instaladas das apps de SecOps com a Store e agende as atualizações de novembro.",
          "sources": [
            {
              "title": "Brazil Patch 2 (release notes)",
              "url": "https://www.servicenow.com/docs/r/release-notes/brazil-patch-2.html",
              "note": "lançado em 05/11/2026"
            },
            {
              "title": "Brazil Patch 2m (release notes)",
              "url": "https://www.servicenow.com/docs/r/release-notes/bp2m-release-notes.html",
              "note": "lançado em 20/11/2026"
            },
            {
              "title": "Operational Technology Vulnerability Response release notes (Store Version History)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-manufacturing-op-tech-vr.html",
              "note": "versão 31.0.2"
            }
          ]
        },
        {
          "module": "irm",
          "subs": [
            "TPRM",
            "Licenciamento"
          ],
          "kicker": "Integrated Risk Management · Release notes de patch, 20/11/2026",
          "title": "TPRM Prime 23.1.0 aceita o modelo Gemma 4 nas skills de IA",
          "rows": [
            [
              "O que mudou",
              "Na lista de apps do Brazil Patch 2m, o <strong>Third-party Risk Management Prime 23.1.0</strong> traz três mudanças: a configuração de IA passa a aceitar o modelo <strong>Gemma 4 26B A4B</strong> nas skills de recomendação e de resumo de issues; os prompts da skill de resumo de issues do TPRM foram atualizados para o modelo Now LLM Generic; e os registros de AI asset subscription passam a aceitar o licenciamento <strong>Mixed AI Native SKU</strong>."
            ],
            [
              "BCM e Crisis Management",
              "O mesmo patch lista BCM Advanced 2.1.2, BCM Foundation 2.1.3, BCM Prime 1.0.3, Crisis Management 12.1.2 e a integração com Everbridge Notifications 12.1.2, todas de 08/10/2026. Não há versão nova de BCM, Crisis Management ou Operational Resilience (22.5.0) na semana."
            ],
            [
              "Por que importa",
              "Quem usa as skills de IA do TPRM ganha outra opção de modelo. A menção ao Mixed AI Native SKU sugere mudança no jeito de licenciar IA no IRM, mas a nota não explica o modelo."
            ]
          ],
          "suggestion": "Antes de trocar o modelo das skills de TPRM, compare a qualidade dos resumos de issue com o modelo atual em sub-produção. Sobre o Mixed AI Native SKU, confirme com o account team se o seu contrato é afetado.",
          "sources": [
            {
              "title": "Brazil Patch 2m (release notes): tabela de apps da Store",
              "url": "https://www.servicenow.com/docs/r/release-notes/bp2m-release-notes.html",
              "note": "linha Third-party Risk Management Prime 23.1.0"
            }
          ]
        }
      ],
      "notes": "Semana sem anúncios novos no newsroom (o último relevante é de 18/11) e sem versões novas da Store desde 05/11. A próxima leva mensal deve sair no início de dezembro, mas não há data oficial. Por isso esta edição traz as versões de 05/11 que ainda não tinham entrado (NVD, VR Common Workspace e integrações do SIR) e os Brazil Patch 2 e 2m. BCM, Crisis Management e Operational Resilience: nenhuma novidade oficial (release notes, Store, Community e newsroom conferidos). Armis e Veza: nada novo além do recálculo de risco por Early Warning no NVD 30.7.4. Sem \"Como aplicar\" nos itens de patch e de TPRM: as notas de patch só listam correções, e a nota do TPRM não aponta procedimento. O artigo de um funcionário da ServiceNow sobre reprocessar incidentes do Defender (24/11) entrou só no radar de erros: o procedimento é por background script, para ambientes não produtivos, e não é página oficial da doc."
    },
    {
      "id": 3,
      "date": "2026-11-23",
      "period": "semana de 16/11 a 23/11/2026 (com as versões da Store de 05/11 que ficaram fora da edição nº 2)",
      "summary": [
        {
          "tag": "prazo",
          "module": "warn",
          "html": "<strong>Advanced Risk 23.0.6 ou posterior:</strong> só atualizar o app não liga mais os recursos. Primeiro instale o app IRM do seu SKU. Se o Advanced Risk já estiver instalado, rode o job <strong>Handle licenses for Advanced Risk application</strong>."
        },
        {
          "tag": "SecOps",
          "module": "secops",
          "html": "<strong>Store de novembro (05/11):</strong> correções na VR/USEM, no CVDB (flag do CISA KEV que não saía), no Configuration Compliance, na integração do Defender e na Qualys. O Early Warning da Armis passa a autenticar via JWKS."
        },
        {
          "tag": "BCM",
          "module": "irm",
          "html": "<strong>BCM e Operational Resilience:</strong> sem release nova na semana. A novidade são os <strong>process guides atualizados</strong> no Best Practices Library (19/11), que incluem BCM, Operational Resilience, TPRM e mais sete produtos."
        },
        {
          "tag": "Armis",
          "module": "secops",
          "html": "<strong>Armis Centrix v26.4</strong> (16/11): a timeline de cada CVE no VMDR junta CVSS, EPSS, weaponization e sinais de early warning. Também há status de saúde das integrações (early access)."
        },
        {
          "tag": "Radar de erros",
          "module": "secops",
          "html": "Entraram oito registros. Três são de Tenable: CI errado no Tenable.sc, recast de severidade e erro de anexo depois da USEM. Os outros: isolamento de host do Defender no IP errado, Deep Scan da Qualys sem Proof e correções oficiais de Qualys, Defender for Cloud e Early Warning."
        }
      ],
      "items": [
        {
          "module": "irm",
          "subs": [
            "Advanced Risk",
            "Licenciamento"
          ],
          "alert": true,
          "kicker": "Integrated Risk Management · Community (funcionário ServiceNow), 16/11/2026",
          "title": "Advanced Risk 23.0.6+: os recursos agora dependem do app IRM do seu SKU",
          "rows": [
            [
              "O que mudou",
              "Até agora, a plataforma lia o seu entitlement para decidir quais recursos do <strong>GRC: Advanced Risk</strong> ligar. A partir da versão <strong>23.0.6</strong> (Store, set/2026, Brazil), o modelo passa a ser por \"plugin identifier\": cada SKU libera um conjunto de recursos, e você precisa instalar o app IRM correspondente. As release notes dão dois exemplos: clientes IRM Professional instalam <strong>Integrated Risk Management Professional</strong> e clientes IRM Enterprise instalam <strong>Integrated Risk Management Enterprise</strong>. O artigo da Community cita <strong>IRM for Advanced Risk</strong> para clientes IRM Advanced."
            ],
            [
              "Impacto no upgrade",
              "Atualizar só o GRC: Advanced Risk <strong>não liga</strong> os recursos certos. Em instâncias que já têm o app, depois de instalar o app do SKU os recursos só aparecem quando o job diário <strong>Handle licenses for Advanced Risk application</strong> roda, ou quando você o executa na hora. Versões anteriores à 23.0.6 continuam no modelo por entitlement."
            ],
            [
              "Outras mudanças da 23.0.6",
              "O GRC: Advanced Risk passa a estar disponível também no SKU IRM Foundation. Risk assessment projects agora aceitam várias entidades no mesmo projeto, e os comentários podem ser obrigatórios por fator, por grupo de fatores ou por tipo de assessment."
            ],
            [
              "Por que importa",
              "É a causa mais provável de \"o upgrade sumiu com recursos\" no Advanced Risk. Também afeta quem está migrando do risk legado para o Advanced Risk."
            ]
          ],
          "suggestion": "Antes da próxima janela de upgrade do IRM: (1) confirme com o account team qual é o seu SKU, porque o artigo pede para instalar <em>só</em> o app que corresponde a ele; (2) inclua no plano de upgrade a instalação do app do SKU e a execução manual do job; (3) depois do upgrade, valide com um usuário de teste os recursos que você usa (multi-entity, RCSA em grid, reporting views).",
          "howto": [
            {
              "featured": true,
              "title": "Liberar os recursos do Advanced Risk pelo app IRM do seu SKU",
              "release": "Store · GRC: Advanced Risk 23.0.6 ou posterior (família Brazil)",
              "basis": "Guia de instalação publicado por funcionário da ServiceNow na Community (16/11/2026, editado em 17/11), conferido com as release notes da Store do GRC: Advanced Risk (versão 23.0.6).",
              "prereqs": [
                "Acesso de admin para instalar aplicações da Store e executar scheduled jobs.",
                "GRC: Advanced Risk 23.0.6 ou posterior (versões anteriores seguem o modelo por entitlement).",
                "Saber qual é o seu SKU de IRM. Se não tiver certeza, confirme com o account team antes de instalar.",
                "O mapeamento de SKU para app fica no KB \"IRM SKU to application mapping and ARA feature availability\" (Now Support, exige login; não foi lido)."
              ],
              "path": "System Definition &gt; Scheduled Jobs",
              "steps": [
                "<strong>Instância nova (caminho preferido):</strong> instale pela Store o app IRM do seu SKU e, depois, instale ou atualize o <strong>GRC: Advanced Risk</strong>. Os recursos do SKU ficam disponíveis sozinhos.",
                "<strong>Advanced Risk já instalado:</strong> instale o app IRM do seu SKU.",
                "Vá em <strong>System Definition &gt; Scheduled Jobs</strong> e procure <strong>Handle licenses for Advanced Risk application</strong>.",
                "Abra o job e selecione <strong>Execute Now</strong>. Os recursos aparecem quando o job termina.",
                "Se não quiser rodar na hora, espere a próxima execução diária do job, que libera os recursos do mesmo jeito."
              ],
              "note": "Instale só o app IRM que corresponde ao seu SKU. Exemplos das release notes: IRM Professional → Integrated Risk Management Professional; IRM Enterprise → Integrated Risk Management Enterprise. <em>Sugestão:</em> faça primeiro em sub-produção e compare a lista de recursos antes e depois do job.",
              "docUrl": "https://www.servicenow.com/community/grc-articles/advanced-risk-now-uses-sku-specific-irm-applications-for-feature/ta-p/3621974"
            }
          ],
          "sources": [
            {
              "title": "Advanced Risk now uses SKU-specific IRM applications for feature entitlement: what you need to know",
              "url": "https://www.servicenow.com/community/grc-articles/advanced-risk-now-uses-sku-specific-irm-applications-for-feature/ta-p/3621974",
              "note": "Community, funcionário ServiceNow, 16/11/2026"
            },
            {
              "title": "GRC: Advanced Risk release notes (versão 23.0.6)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-grc-rn-advanced-risk.html",
              "note": "Store Version History Release Notes"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "VR / USEM",
            "Configuration Compliance"
          ],
          "kicker": "Security Operations · Store, 05/11/2026",
          "title": "Store de novembro: correções na VR/USEM, no CVDB e nas integrações Qualys, Defender e Early Warning",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Vulnerability Response 30.10.1 (USEM):</strong> a data do Deferral Exception Until Date de AVITs é calculada certo depois da aprovação no upgrade para USEM; a Change Request criada a partir da vulnerabilidade preenche Assigned To e Assignment Group no VR Workspace; deferrals mais rápidos (consultas paginadas); fecha um vazamento de informação na barra lateral do VR Workspace (ACL no Data Broker); limpa service mapping de CIs fora da janela de 90 dias de scan.</li><li><strong>Vulnerability Response 26.10.1:</strong> volta a lógica de retry para Red Hat Security Advisories grandes; o status deferred de GitHub Secret Scanning se mantém entre sincronizações; respostas grandes demais do Qualys Host Detection não derrubam mais a integração.</li><li><strong>Central Vulnerability Database 1.2.7:</strong> o flag do CISA KEV e a due date somem quando um scan posterior deixa de reportar a CVE.</li><li><strong>Configuration Compliance 30.8.1 (USEM) e 15.11.0:</strong> remediation tasks são geradas quando um test result é reaberto; findings do Security Posture Control voltam a ser gerados nas políticas ativas.</li><li><strong>Microsoft Defender (TVM) 31.4.11:</strong> as credenciais do Defender for Cloud voltam a salvar e testar sem o Configuration Compliance instalado. Um banner avisa quando você está fora do escopo da aplicação.</li><li><strong>Early Warning 1.2.5:</strong> a autenticação do Armis Early Warning passa a usar o recurso de JWKS da plataforma.</li></ul>"
            ],
            [
              "Integrações afetadas",
              "Qualys, Microsoft Defender Vulnerability Management e Armis Early Warning. Os três cards da aba Integrações ganharam um registro no radar de erros. A página de configuração do Early Warning na doc ainda é de 10/09/2026 e continua pedindo <code>armis_api_key</code>: a release note não explica o que muda para quem já configurou."
            ],
            [
              "Por que importa",
              "O bug do KEV inflava a prioridade de VITs que já não tinham a CVE explorada. A correção da barra lateral é de segurança. Quem está no meio da migração para USEM ganha a correção das exceções."
            ]
          ],
          "suggestion": "Depois de atualizar, rode um relatório de VITs com o flag KEV e compare com o número anterior: a queda mostra o que estava superpriorizado. No Early Warning, confira o histórico de execuções logo depois do upgrade para a 1.2.5 e abra caso no suporte se a autenticação falhar, já que a doc ainda não descreve o JWKS.",
          "sources": [
            {
              "title": "Vulnerability Response release notes (30.10.1 e 26.10.1)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-secops-rn-vulnerability-response.html",
              "note": "Store, atualizada em 05/11/2026"
            },
            {
              "title": "Central Vulnerability Database release notes (1.2.7)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-secops-rn-vr-central-vulnerability-database.html",
              "note": "Store"
            },
            {
              "title": "Configuration Compliance release notes (30.8.1 e 15.11.0)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-secops-rn-config-compl.html",
              "note": "Store"
            },
            {
              "title": "Microsoft Defender TVM release notes (31.4.11)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-secops-rn-microsoft-defender-tvm.html",
              "note": "Store"
            },
            {
              "title": "Early Warning for Security Exposure Management release notes (1.2.5)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-secops-early-warning-security-exposure-mgmt.html",
              "note": "Store"
            }
          ]
        },
        {
          "module": "irm",
          "subs": [
            "BCM",
            "Operational Resilience",
            "TPRM",
            "Audit",
            "Policy & Compliance",
            "Regulatory Change",
            "Privacy",
            "Issue Management"
          ],
          "kicker": "Governance, Risk and Compliance · Community (funcionário ServiceNow), 19/11/2026",
          "title": "Process guides de Risk atualizados, incluindo BCM e Operational Resilience",
          "rows": [
            [
              "O que mudou",
              "A ServiceNow publicou versões atualizadas de 10 process guides de Risk no Best Practices Library: Risk Management, Policy &amp; Compliance Management, Compliance Case Management, Audit Management, Operational Resilience, Regulatory Change Management, Issue Management (Common Core), Business Continuity Management, Third-party Risk Management e Privacy Management."
            ],
            [
              "O que tem nos guias",
              "Cada process guide descreve o processo out-of-the-box: roles, diagramas do processo, workflow de estados e boas práticas de relatórios. A biblioteca também tem success packs, scoping guides, maturity models e implementation guides."
            ],
            [
              "Onde achar",
              "No Best Practices Library, role até <strong>Browse Based on Product</strong> e escolha <strong>Governance, Risk, and Compliance</strong> em <strong>Products &amp; Platform</strong>. A biblioteca é para clientes e parceiros."
            ],
            [
              "BCM",
              "Não houve release nova de BCM, Crisis Management nem Operational Resilience nesta semana. As últimas versões na Store continuam as de outubro (BCM Advanced 2.1.2, BCP 12.1.2, Crisis Management 12.1.2, Crisis Management integration with Everbridge 12.1.2). A integração com o Everbridge não mudou."
            ]
          ],
          "suggestion": "Use o guia de BCM como checklist antes da revisão anual dos planos: compare os estados e roles do guia com o que foi customizado na sua instância. Cada desvio sem motivo claro é um candidato a voltar ao padrão antes do próximo upgrade.",
          "sources": [
            {
              "title": "Find newly updated Risk product process guides in the Best Practices Library",
              "url": "https://www.servicenow.com/community/grc-articles/find-newly-updated-risk-product-process-guides-in-the-best/ta-p/3623086",
              "note": "Community, funcionário ServiceNow, 19/11/2026"
            },
            {
              "title": "Business Continuity Management Advanced release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-grc-rn-business-continuity-mgmt-advanced.html",
              "note": "Store, sem versão nova desde 08/10/2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Estratégia e agentes"
          ],
          "kicker": "Armis · Community (funcionário ServiceNow), 16/11/2026",
          "title": "Armis Centrix v26.4: risco da CVE numa timeline só e saúde das integrações",
          "rows": [
            [
              "O que mudou",
              "<ul><li>O VMDR mostra CVSS, EPSS, weaponization confirmada, sinais de early warning e due dates de cada CVE numa timeline ou lista. Esses fatores alimentam um risk score da Armis.</li><li>As CVEs ganham nomes legíveis (ex.: \"Remote Code Execution in Google Chrome\"), que também aparecem no CSV e na API.</li><li>É possível atribuir vários collectors a um grupo de alvos de scan, e o trabalho se divide sozinho.</li><li><strong>Integration health status</strong> (early access) mostra cada execução com falha e seus eventos.</li></ul>"
            ],
            [
              "Disponibilidade",
              "As releases chegam aos tenants ao longo de algumas semanas, e parte dos recursos exige pedido de early access. A lista completa está nas release notes v26.4 no Support Portal da Armis (não lidas)."
            ],
            [
              "Por que importa",
              "É a Armis vendida de forma independente, não um app da ServiceNow. Mas os mesmos sinais de early warning já chegam à USEM pelo Early Warning (ver item da Store acima)."
            ]
          ],
          "suggestion": "Se você usa Armis Centrix e USEM juntos, compare a prioridade de uma CVE no VMDR da Armis com o risk score da USEM. Divergências grandes indicam pesos diferentes nas regras de risco. Vale alinhar antes de cobrar SLA dos times.",
          "sources": [
            {
              "title": "Armis Centrix v26.4 Webinar Recording: Faster CVE triage",
              "url": "https://www.servicenow.com/community/armis-articles/armis-centrix-v26-4-webinar-recording-faster-cve-triage/ta-p/3621776",
              "note": "Community, funcionário ServiceNow, 16/11/2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Estratégia e agentes"
          ],
          "kicker": "Leitura · Newsroom, 18/11/2026",
          "title": "Pesquisa \"Deployed but Ungoverned\": incidentes com agentes de IA na Índia",
          "rows": [
            [
              "O que é",
              "Recorte indiano de uma pesquisa global da ServiceNow com mais de 3.700 líderes de segurança em 20 países. Na Índia, 92% das organizações tiveram um incidente de segurança com agentes de IA no último ano, e só 36% delas o contiveram em até 24 horas."
            ],
            [
              "Números que ajudam a priorizar",
              "Só 18% têm visão unificada dos agentes. 67% não conseguem agir automaticamente quando um agente se comporta de forma anômala. 37% acharam em produção agentes que segurança não conhecia."
            ],
            [
              "Cuidado",
              "É uma pesquisa encomendada pela própria ServiceNow, não uma novidade de produto."
            ]
          ],
          "suggestion": "Os números servem para justificar internamente um inventário de agentes (AI Control Tower) e uma categoria de incidente de abuso de IA no SIR, como sugerido na edição nº 1.",
          "sources": [
            {
              "title": "92% of Indian organisations had an AI agent security incident in the past year; only 36% of them contained it within 24 hours",
              "url": "https://newsroom.servicenow.com/press-releases/details/2026/92-of-Indian-organisations-had-an-AI-agent-security-incident-in-the-past-year-only-36-of-them-contained-it-within-24-hours/default.aspx",
              "note": "Newsroom, 18/11/2026"
            }
          ]
        }
      ],
      "notes": "As versões da Store de 05/11 (VR, CVDB, Configuration Compliance, Defender TVM, Early Warning, AI Risk and Compliance 23.2.1) ficaram fora da edição nº 2 e entram agora. O tutorial da semana veio de um guia de upgrade publicado por funcionário da ServiceNow na Community. O KB citado nele (mapeamento de SKU para app) exige login e não foi lido. Sem \"Como aplicar\" nos demais itens: as release notes da Store só listam correções; a doc do Early Warning ainda não descreve o JWKS (páginas de 10/09/2026); os process guides ficam no Best Practices Library, que não foi aberto; Armis Centrix e a pesquisa não têm procedimento. O advisory de CVEs de novembro (KB3235180, Now Support) cita o AI Platform e não SecOps/IRM nas fontes públicas, por isso ficou de fora. Os anúncios do Ignite (17/11) e do Autonomous CRM (12/11) não tratam de SecOps/IRM."
    },
    {
      "id": 2,
      "date": "2026-11-16",
      "period": "semana de 09/11 a 16/11/2026 (com itens de BCM e Operational Resilience de outubro que ficaram fora da edição nº 1)",
      "summary": [
        {
          "tag": "IRM",
          "module": "irm",
          "html": "<strong>Agentic AI for Continuous Controls Monitoring</strong> foi anunciado em 10/11: agentes configuram testes de controle, abrem ticket quando um controle falha e podem corrigir dentro de políticas definidas. São mais de 100 integrações prontas."
        },
        {
          "tag": "prazo",
          "module": "warn",
          "html": "<strong>O CCM atrasou.</strong> Em agosto a previsão era dezembro/2026. Agora a GA está prevista para o <strong>1º trimestre de 2027</strong>. Se você contava com ele para o fechamento do ano, replaneje."
        },
        {
          "tag": "BCM",
          "module": "irm",
          "html": "<strong>BCM na Store (Brazil):</strong> recovery tasks importadas e exportadas pelo Excel, ownership por grupo em BIA, planos e eventos, integração com o GRC Issue e suporte a knowledge graph (outubro)."
        },
        {
          "tag": "Op. Resilience",
          "module": "irm",
          "html": "<strong>Solução de Operational Resilience para serviços financeiros</strong> já disponível (anúncio de 15/10). Ela junta governança de IA, risco e segurança numa visão só para CRO e CISO."
        },
        {
          "tag": "SecOps",
          "module": "secops",
          "html": "Semana sem release nova de SecOps. No radar de erros entraram três casos de Tenable (import lento, dois 403 no Tenable.sc) e a falta de OAuth no conector do Everbridge para BCM."
        }
      ],
      "items": [
        {
          "module": "irm",
          "subs": [
            "Policy & Compliance",
            "Estratégia e agentes"
          ],
          "alert": true,
          "kicker": "Integrated Risk Management · anúncio de 10/11/2026",
          "title": "Continuous Controls Monitoring com agentes de IA, agora previsto para o 1º tri/2027",
          "rows": [
            [
              "O que mudou",
              "A ServiceNow anunciou capacidades agênticas de monitoramento contínuo de controles no IRM. Agentes ajudam a configurar os testes, interpretam o resultado e sinalizam controles com desvio ou falha. Quando um controle falha, o sistema abre ticket e pode remediar automaticamente dentro de políticas definidas."
            ],
            [
              "Como funciona",
              "<ul><li><strong>Control orchestration:</strong> liga cada controle às ferramentas que o aplicam.</li><li><strong>Compliance Graph:</strong> cruza sinais de vários sistemas para mostrar o que está em risco.</li><li><strong>Unified control mapping:</strong> um controle testado uma vez conta para vários frameworks (SOX, PCI-DSS, ISO 27001, HIPAA, EU AI Act).</li><li><strong>Access Graph</strong> (parte do Context Engine): acompanha o ciclo de vida de acessos de pessoas, máquinas e agentes de IA e confirma a revogação no desligamento.</li><li>Visões por linha de defesa e integração com o <strong>Super Intelligence Control Tower</strong>.</li></ul>"
            ],
            [
              "Integrações",
              "Mais de 100 integrações prontas: cloud, containers, IA, SaaS, on-premises, ferramentas de negócio e sistemas de identidade. O anúncio diz que o monitoramento chega também a ativos OT, IoT e dispositivos médicos."
            ],
            [
              "Prazo",
              "A GA está prevista para o <strong>1º trimestre de 2027</strong>. O anúncio de 04/08/2026 previa dezembro/2026. A nota de 10/11 não cita Armis, Veza nem licenciamento."
            ],
            [
              "Por que importa",
              "Hoje o IRM já monitora controles em SecOps, ITSM, ITAM e CMDB. Com o CCM, a coleta de evidência deixa de ser periódica e manual também fora da plataforma, o que reduz o trabalho de auditoria e de atestação."
            ]
          ],
          "suggestion": "Use a espera até o 1º tri como preparação: (1) liste os controles automatizáveis (acesso, configuração, patch, criptografia) e as ferramentas que geram a evidência de cada um; (2) revise o mapeamento de controles entre frameworks no Policy &amp; Compliance, porque o \"unified control mapping\" depende de controles bem racionalizados; (3) se você já usa Configuration Compliance, o monitoramento contínuo atual entre Configuration Compliance e Policy &amp; Compliance é um bom piloto.",
          "sources": [
            {
              "title": "ServiceNow Brings Agentic Monitoring to Every Control in the Enterprise at Machine Speed",
              "url": "https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-Brings-Agentic-Monitoring-to-Every-Control-in-the-Enterprise-at-Machine-Speed/",
              "note": "Newsroom, 10/11/2026"
            },
            {
              "title": "ServiceNow delivers Autonomous Security",
              "url": "https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-delivers-Autonomous-Security-the-industrys-most-complete-security-offering/default.aspx",
              "note": "Newsroom, 04/08/2026, com a previsão anterior de dezembro"
            }
          ]
        },
        {
          "module": "irm",
          "subs": [
            "BCM"
          ],
          "kicker": "Business Continuity Management · Store, set–out/2026 (Brazil)",
          "title": "BCM: recovery tasks no Excel, ownership por grupo e integração com o GRC Issue",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Business Continuity Management Advanced 2.0.3</strong> (set/2026): issues mais rápidas de registrar e resumir, com validação no Foundation e no Advanced e plano de resolução automatizado no Advanced; ownership por grupo em BIA, planos e eventos; sincronização de owner e contributors na BIA; integração com o módulo GRC Issue; import e export de recovery tasks pelo Excel; melhor colaboração entre recovery teams durante a crise; correções de desempenho no Crisis Map.</li><li><strong>GRC: Business Continuity Planning 12.0.7</strong> (set/2026): abas \"My group's\" em My Tasks, reordenação de tarefas no Gantt por dependência e recovery teams no nível global.</li><li><strong>Outubro/2026:</strong> BCP 12.1.2 traz suporte a knowledge graph para os apps de BCM. O BCM Advanced 2.1.2 só atualiza os apps de BCM e de AI Platform para as versões de outubro.</li></ul>"
            ],
            [
              "Everbridge",
              "As release notes não citam mudança na integração com o Everbridge. O guia de integração segue igual. Veja na aba Integrações o novo relato sobre a falta de OAuth no conector."
            ],
            [
              "Por que importa",
              "Planos com dezenas de recovery tasks eram montados tarefa a tarefa. O Excel acelera a carga inicial e a revisão anual. Ownership por grupo resolve o problema de plano parado quando o dono sai da empresa."
            ]
          ],
          "suggestion": "Na próxima revisão anual de planos, exporte as recovery tasks de um plano piloto, revise com a área dona no Excel (owner, dependências, assignees) e reimporte. Confira o Import log antes de aprovar o plano: nomes de assignee inválidos são ignorados sem erro.",
          "howto": [
            {
              "featured": true,
              "title": "Importar e exportar recovery tasks com o Microsoft Excel",
              "release": "Brazil · Business Continuity Management (BCM Advanced 2.0.3+)",
              "basis": "Resumo da página oficial \"Import and export recovery tasks using Microsoft Excel\" (docs Brazil, atualizada em 10/09/2026).",
              "prereqs": [
                "Role <code>sn_bcm.core_viewer</code>.",
                "Acesso de leitura aos registros citados no arquivo: CIs, usuários, assignment groups, recovery strategies, loss scenarios e planos relacionados.",
                "A página não lista plugins obrigatórios."
              ],
              "path": "Workspaces &gt; Business Continuity Workspace",
              "steps": [
                "No Business Continuity Workspace, abra o business continuity plan e vá na aba <strong>Recovery tasks</strong>.",
                "Na barra de ações, selecione <strong>Export to Excel</strong>, ajuste o nome se quiser e clique em <strong>Download</strong>.",
                "Edite a planilha <strong>Recovery task</strong>: só células desbloqueadas; use as listas suspensas (Owner é lista de usuários); Additional assignees e Dependencies aceitam valores separados por vírgula.",
                "Para atualizar, mantenha o ID numérico da tarefa. Para criar, use um ID temporário com prefixo N (ex.: N1) numa linha vazia. Ele pode ser citado em Dependencies.",
                "Não renomeie abas nem reordene colunas. Salve em .xlsx.",
                "Na related list Recovery tasks, selecione <strong>Import from Excel</strong>, anexe o arquivo e clique em <strong>Save</strong>.",
                "Acompanhe em <strong>View import progress</strong> e revise as abas <strong>Import log</strong> e <strong>Transform history</strong>."
              ],
              "note": "A importação entra na fila e um job processa 500 linhas a cada 60 segundos. Use só arquivos gerados pelo Export to Excel. Se um assignee não existir e a validação do Excel for burlada, o nome é ignorado sem erro. Para reimportar depois de erros, desproteja a planilha (Review &gt; Unprotect Sheet), apague as linhas já importadas e repita a importação. <em>Sugestão:</em> faça o primeiro teste em sub-prod com um plano pequeno.",
              "docUrl": "https://www.servicenow.com/docs/r/governance-risk-compliance/export-import-recovery-tasks-using-excel.html"
            }
          ],
          "sources": [
            {
              "title": "Business Continuity Management Advanced release notes (Store Version History)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-grc-rn-business-continuity-mgmt-advanced.html",
              "note": "atualizado em 08/10/2026"
            },
            {
              "title": "GRC: Business Continuity Planning release notes (Store Version History)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-grc-rn-business-continuity-planning.html",
              "note": "atualizado em 08/10/2026"
            }
          ]
        },
        {
          "module": "irm",
          "subs": [
            "Operational Resilience",
            "BCM",
            "Estratégia e agentes"
          ],
          "kicker": "Operational Resilience · anúncio de 15/10/2026",
          "title": "Operational Resilience para serviços financeiros já disponível; AI Passport chega no 4º tri",
          "rows": [
            [
              "O que mudou",
              "No anúncio de 15/10, a ServiceNow informou que a solução de <strong>Operational Resilience para serviços financeiros</strong> está disponível. Segundo a nota, ela junta governança de IA, risco e segurança num só lugar e dá a CROs e CISOs a mesma visibilidade em tempo real. A ideia é que bancos consigam fazer triagem, contenção e revogação de acesso dentro do prazo regulatório de notificação."
            ],
            [
              "Mesmo anúncio",
              "<strong>AI Passport</strong>: credencial que o agente de IA consulta em tempo de execução para checar o que pode fazer. Ele se baseia em CMDB, políticas de GRC e aprovações de workflow, com bloqueio gradual até um kill switch. Também foram anunciados <strong>shadow AI detection</strong> e AI Cost Management. Os três têm previsão para o 4º tri/2026. A nota passa a chamar a plataforma de governança de IA de <strong>Super Intelligence Control Tower</strong>."
            ],
            [
              "Release Brazil",
              "As release notes de Operational Resilience (v23.0.9) trazem contributors e collaborators em casos de DRIR, trilha de auditoria de mudanças nos incidentes de origem, melhorias no reporting de DORA e um job trimestral (inativo por padrão) que exporta a terminologia do register of information no CSV B_99.01."
            ],
            [
              "Por que importa",
              "Para quem já usa Operational Resilience por causa de DORA, os prazos curtos de notificação são o ponto crítico. A solução financeira e o AI Passport colocam agentes de IA no mesmo fluxo de incidente e risco."
            ]
          ],
          "suggestion": "Se você atende banco: (1) ative o job trimestral de export do register of information (vem inativo e não manda e-mail) e confira o primeiro CSV; (2) inclua o \"incidente envolvendo agente de IA\" nos cenários de BCM e DRIR, porque a nota trata um agente rebelde como qualquer outro ativo exposto; (3) pergunte ao account team se a solução financeira exige SKU próprio, já que o anúncio não fala de licenciamento.",
          "sources": [
            {
              "title": "ServiceNow advances its operational harness for enterprise AI with AI Passport and expanded governance capabilities",
              "url": "https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-advances-its-operational-harness-for-enterprise-AI-with-AI-Passport-and-expanded-governance-capabilities/default.aspx",
              "note": "Newsroom, 15/10/2026"
            },
            {
              "title": "Operational Resilience release notes (Brazil)",
              "url": "https://www.servicenow.com/docs/r/release-notes/grc-or-rn.html",
              "note": "atualizado em 10/09/2026"
            }
          ]
        },
        {
          "module": "irm",
          "subs": [
            "Advanced Risk"
          ],
          "kicker": "Advanced Risk · Store, out/2026",
          "title": "Advanced Risk 23.1.2 traz o GRC Advisor para qualidade dos dados de risco",
          "rows": [
            [
              "O que mudou",
              "A versão 23.1.2 (out/2026, Brazil) adiciona uma configuração do <strong>GRC Advisor</strong> para as tabelas Risk e Risk Event. Ela ativa recursos de correção e sugestão, mas só funciona com o app Data Quality Optimization for Governance, Risk, and Compliance instalado."
            ],
            [
              "Lembrete da 23.0.6",
              "Na versão de setembro, o licenciamento passou do modelo de entitlement para identificador de plugin: é preciso instalar o app do SKU correspondente (ex.: Integrated Risk Management Professional ou Enterprise). A mesma versão permite projetos de risk assessment com várias entidades e comentário obrigatório."
            ],
            [
              "Por que importa",
              "A mudança para identificador de plugin pode deixar recursos indisponíveis depois do upgrade se o app do SKU certo não estiver instalado."
            ]
          ],
          "suggestion": "Antes do upgrade para Brazil, confira com o time de plataforma qual app de SKU de IRM está instalado em cada instância. Se a base de riscos tem muitos registros incompletos, avalie o Data Quality Optimization junto com o GRC Advisor.",
          "sources": [
            {
              "title": "GRC: Advanced Risk release notes (Store Version History)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-grc-rn-advanced-risk.html",
              "note": "atualizado em 08/10/2026"
            }
          ]
        }
      ],
      "notes": "Os itens de BCM, Operational Resilience e Advanced Risk são de outubro (Store de 08/10 e anúncio de 15/10). Eles entram agora porque ficaram de fora da edição nº 1, e o radar acompanha BCM e Operational Resilience toda semana. Não achei release de SecOps (SIR, USEM, TISC) com data entre 09 e 16/11: as páginas de Store do SIR são índices e não mostram versões novas. Sem \"Como aplicar\": o CCM ainda não tem GA nem procedimento publicado; a solução financeira de Operational Resilience e o AI Passport não têm página de procedimento nas docs; o GRC Advisor depende de outro app e não achei o procedimento oficial. A renomeação do AI Control Tower para Super Intelligence Control Tower aparece nas notas de outubro e novembro, mas a ServiceNow não publicou um comunicado específico sobre a mudança de nome."
    },
    {
      id: 1,
      date: "2026-11-08",
      period: "ago a nov/2026 (edição de estreia, janela ampliada)",
      summary: [
        { tag: "ação", module: "warn", html: "<strong>Vulnerability Response vira USEM.</strong> A VR v30x (USEM) será a versão mínima no upgrade para a família Brazil. Os patches Australia 3m e 4m já disparam a migração automaticamente, sem rollback." },
        { tag: "SIR", module: "secops", html: "<strong>Brazil traz MITRE ATLAS</strong> (ameaças específicas de IA/ML), integração bidirecional com Cortex XSIAM e consulta conversacional aos dados de incidentes." },
        { tag: "VR", module: "secops", html: "<strong>Patch com aprovação de change:</strong> deploys via SCCM e BigFix podem passar por Change Request. O ajuste de risk rating saiu do diálogo de exceção e virou \"Modify risk\", com suporte a edição em massa." },
        { tag: "agentes", module: "secops", html: "<strong>Dezembro/2026:</strong> a previsão é que Tier 2 SOC AI Specialist, Vulnerability Resolution AI Specialist, Continuous Control Monitoring e Cryptography Asset Compliance fiquem disponíveis." },
        { tag: "IRM", module: "irm", html: "<strong>Brazil unifica Issue Management</strong> (auditoria, controles, compliance e risco num só app). Já o <strong>IRM Foundation</strong> passou a incluir Advanced Risk Assessment e Regulatory Change Management." }
      ],
      items: [
        {
          module: "secops", subs: ["VR / USEM"], alert: true,
          kicker: "Vulnerability Response · USEM · prazo",
          title: "A migração de VR para USEM fica obrigatória no upgrade para Brazil",
          rows: [
            ["O que mudou", "A Unified Security Exposure Management (USEM) é a evolução da VR e vem na VR v30x, lançada em 11/12/2025. Quem chegar ao upgrade para Brazil numa versão anterior será migrado à força. A ServiceNow diz que esse \"não é o caminho ideal\" e recomenda migrar antes, pelo Migration Assistant for USEM (KB2556844). O Central Vulnerability Database (CVDB) só funciona na versão USEM."],
            ["Atenção", "Os patches Australia 3m e 4m disparam o upgrade VR→USEM automaticamente para versões abaixo da 30, <strong>sem rollback</strong>. Se você ainda não pretende migrar, não aplique esses patches."],
            ["Por que importa", "Uma migração forçada tira tempo de teste, comunicação e treinamento. Customizações em regras de risco, grupos de remediação e integrações de scanner podem quebrar sem aviso."]
          ],
          suggestion: "Monte já um checklist de migração: (1) levantar a versão atual do <code>sn_vul</code>; (2) mapear customizações em risk calculators, assignment rules e integrações; (3) bloquear os patches 3m/4m na janela de patching até a decisão; (4) rodar o Migration Assistant num clone de sub-prod. Os office hours de 19/11 e 10/12 são uma boa hora para levar dúvidas.",
          howto: [
            {
              title: "roteiro de migração para USEM",
              release: "Australia → Brazil · VR v30x",
              basis: "Baseado no FAQ oficial dos Office Hours de USEM (ServiceNow Community, atualizado em 12/08/2026). O passo a passo detalhado, com telas, está no KB2556844, que exige login no Now Support.",
              prereqs: [
                "A USEM é acessada pelo <strong>Migration Assistant for USEM</strong>, dentro do produto. Não use o Application Manager para atualizar a VR existente.",
                "Instalar o app \"Unified Security Exposure Management\" só libera o assistente: isso não dispara o upgrade.",
                "A licença de VR vale para a USEM sem mudança. Recursos de IA exigem entitlement de Otto/Now Assist."
              ],
              steps: [
                "Comece pelo <strong>sandbox</strong>. A recomendação oficial é essa, já que dev costuma estar ocupado com outras mudanças.",
                "Meça o tempo no sandbox. O FAQ cita cerca de 4 horas em ambientes grandes e no mínimo 2 horas em ambientes pequenos sem customização.",
                "Rode o assistente. Ele guia upgrade de plugins, revisão de customizações e resolução de conflitos. Customizações aparecem como <em>conflicts</em> ou <em>skipped files</em> para revisar.",
                "Regras de assignment, CI lookup e auto-close passam para o Security Exposure Management Workspace e são migradas como estão.",
                "Se ainda houver conflitos depois do upgrade dos apps, você pode voltar ao assistente para resolvê-los.",
                "Valide relatórios e dashboards e ajuste referências a colunas que mudaram. Aceite os upgrades sugeridos das integrações feitas pela ServiceNow. Integrações customizadas não precisam de mudança.",
                "Faça teste de regressão e repita o processo em cada ambiente. O assistente precisa rodar em todos; as configurações podem ser levadas entre instâncias pelo KB2734417."
              ],
              note: "Até decidir a data, não aplique os patches Australia 3m e 4m: eles disparam a migração automática, sem rollback.",
              docUrl: "https://www.servicenow.com/community/secops-articles/usem-office-hours-faqs-amp-slides-migration-amp-adoption/ta-p/3524375"
            }
          ],
          sources: [
            { title: "Essential Information: VR to USEM Upgrade Guidance", url: "https://www.servicenow.com/community/secops-articles/essential-information-vr-to-usem-upgrade-guidance/ta-p/3453606", note: "ServiceNow Community, atualizado em 12/08/2026" }
          ]
        },
        {
          module: "secops", subs: ["SIR"],
          kicker: "Security Incident Response · release Brazil",
          title: "MITRE ATLAS, Cortex XSIAM e incidentes consultáveis em linguagem natural",
          rows: [
            ["O que mudou", "<ul><li><strong>MITRE ATLAS</strong> ao lado do ATT&amp;CK: classifica ameaças específicas de IA/ML, como prompt injection e model poisoning. As técnicas aparecem com ícone próprio no node map, na timeline e no card MITRE.</li><li><strong>Cortex XSIAM:</strong> mapeamento de campos a partir de um incidente real (pelo Incident ID) e um painel \"SIR to XSIAM Mapping\" com drag-and-drop, overrides e scripts de transformação. Atualizações e fechamentos no SIR passam a sincronizar automaticamente com o XSIAM.</li><li><strong>Analyze security incident data:</strong> perguntas conversacionais sobre os dados de incidentes, com follow-ups na mesma sessão (requer ServiceNow Otto for SIR).</li><li><strong>Dashboard Security Incident AI ROI Summary:</strong> tempo economizado por capacidade, assists consumidos, assists por incidente resolvido e usuários únicos por dia.</li><li>O relatório de <strong>quality assessment</strong> agora pode ser regerado por seção antes de ser compartilhado.</li></ul>"],
            ["Deprecações", "O SIR Process Mining Content Pack foi substituído pelo core Process Mining Content Pack, que se instala sozinho. Os modelos antigos do Now LLM continuam rodando nas skills existentes, mas não podem ser usados em desenvolvimento novo. O Gemma 4 entrou a partir do release de setembro/2026 (KB3066214)."]
          ],
          suggestion: "Se a empresa usa copilotos ou agentes de IA internamente, crie uma categoria de incidente para \"abuso de IA\" e já mapeie para técnicas ATLAS. Isso dá métricas próprias para o board. Para o time que usa XSIAM como SIEM/SOAR, a sincronização automática de fechamento elimina o retrabalho de fechar o caso nos dois lados. Já o dashboard de ROI ajuda a justificar a licença de Otto com números.",
          howto: [
            {
              title: "sincronizar atualizações e fechamentos com o Cortex XSIAM",
              release: "Brazil",
              basis: "Resumo do procedimento \"Automate incident updates and closures\" da documentação oficial.",
              prereqs: [
                "Roles: <code>sn_si.admin</code> e <code>sn_si.ingestion_profile_admin</code>.",
                "Um perfil de integração XSIAM já criado."
              ],
              path: "All &gt; Palo Alto Networks XSIAM &gt; XSIAM Profile",
              steps: [
                "Abra o perfil e selecione <strong>Additional Options</strong> na barra de progresso.",
                "No formulário <strong>Automating Incident Updates</strong>, ligue o que quiser sincronizar: status na criação do incidente no SIR, fechamento do incidente no XSIAM quando o SIR fecha, Priority → Severity, busca de incidentes fechados e work notes (com anexos opcionais).",
                "Em <strong>Field Mapping</strong>, escolha o método de amostra: campos padrão (só nomes) ou o número de um Security Incident (carrega valores reais).",
                "Arraste os campos de Incident e Alert para os <strong>XSIAM Target Fields</strong>. Use <em>Map another field</em> para adicionar e <em>Remove</em> para tirar.",
                "Marque a caixa de um campo quando quiser que mudanças no XSIAM sobrescrevam o dado no SIR. Affected Users, Configuration Items e Observables vêm marcados.",
                "Para traduzir valores (Affected user, Configuration Item, Priority), use o link <em>Click here</em> no cabeçalho dos Target Fields e o ícone de script do campo.",
                "Selecione <strong>Finish</strong>. Depois, na seção Name da barra de progresso, marque <strong>Active</strong> e selecione Continue."
              ],
              note: "O caminho de menu foi reconstruído a partir da página oficial, que exibe o texto sem separadores. A doc pede cuidado ao habilitar sobrescrita de dados e informa que a propriedade <code>sn_sec_pan_xsiam.incident_updates</code> vem como False por padrão.",
              docUrl: "https://www.servicenow.com/docs/access?context=pan-xsiam-automate-inc-updates&version=brazil&pubname=brazil-security-management&ft:locale=en-US"
            }
          ],
          sources: [
            { title: "Security Incident Response release notes · Brazil", url: "https://www.servicenow.com/docs/r/release-notes/secops-sir-rn.html?contentId=T7xwdMmBGDe4sW4Ks~o1ow", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["VR / USEM"],
          kicker: "Vulnerability Response · release Brazil (seções 2026-09 e 2026-10)",
          title: "Patch com aprovação de change e um novo fluxo para alterar risco",
          rows: [
            ["O que mudou", "<ul><li><strong>Deploy de patch via Change Request</strong> nas integrações Microsoft SCCM e HCL BigFix, com execução automática opcional após a aprovação.</li><li><strong>Modify risk rating</strong> individual ou em massa (host, aplicação, container ou remediation task). O Vulnerability Admin altera direto; o Remediation Owner passa por aprovação. O compensating control é opcional.</li><li>As remediation tasks <strong>reagrupam automaticamente</strong> quando a Preferred solution do item vulnerável muda.</li></ul>"],
            ["Mudança de comportamento", "Risk rating e compensating control <strong>saíram</strong> do diálogo Request Exception e do Bulk Edit com o motivo \"Mitigating Control in Place\". O caminho agora é <em>Modify risk</em> (admin) ou <em>Request risk modification</em> (owner)."]
          ],
          suggestion: "A aprovação via change fecha uma lacuna clássica de auditoria: \"quem autorizou esse patch em produção?\". Vale envolver o time de Change/ITSM antes de ativar. Revise também procedimentos e treinamentos que ensinam a baixar o risco pelo pedido de exceção, porque esse caminho deixou de existir.",
          howto: [
            {
              featured: true,
              title: "agendar deploy de patch com aprovação de Change Request",
              release: "Brazil · SCCM e HCL BigFix",
              basis: "Procedimento \"Schedule a patch deployment with Change Request approval\" da documentação oficial.",
              prereqs: [
                "Role: <code>sn_vul_patch_orch.configure_patch</code>.",
                "Integração de Patch Orchestration com Microsoft SCCM ou HCL BigFix configurada.",
                "A opção só existe a partir de um registro de <strong>remediation task</strong>."
              ],
              path: "Remediation task &gt; Create Change &gt; Create change &amp; schedule patch",
              steps: [
                "Abra a remediation task atribuída a você ou ao seu grupo.",
                "Selecione <strong>Create Change</strong> e depois <strong>Create change &amp; schedule patch</strong>.",
                "Escolha os patches que serão aplicados e continue.",
                "Escolha os grupos de ativos ou os ativos individuais e continue.",
                "No passo <strong>Schedule &amp; create change</strong>, preencha os campos do Change Request. Alguns, como a short description, vêm preenchidos a partir da remediation task.",
                "Preencha o deploy: nome, horário de início e de fim.",
                "(Opcional) Marque <strong>Automatic patch deployment</strong> para o deploy rodar sozinho quando o Change Request chegar ao estado <em>Implement</em>. Sem essa opção, o deploy é manual depois da aprovação.",
                "Envie (Submit)."
              ],
              note: "Resultado: o Change Request é criado com os detalhes do deploy. Com o deploy automático, ele é agendado quando o change chega a Implement. <em>Sugestão:</em> alinhe com o time de Change qual modelo de change (normal ou padrão) e qual janela usar antes de liberar isso para os resolvedores.",
              docUrl: "https://www.servicenow.com/docs/access?context=vr-ws-patch-schedule-change-request&version=brazil&pubname=brazil-security-management&ft:locale=en-US"
            },
            {
              title: "alterar o risk rating de um finding ou remediation task",
              release: "Brazil · Security Exposure Management Workspace",
              basis: "Procedimento \"Modify the risk rating for a finding or remediation task\" da documentação oficial.",
              prereqs: [
                "Host (VIT): <code>sn_vul.vulnerability_analyst</code>, <code>sn_vul.vulnerability_admin</code> ou <code>sn_vul.remediation_owner</code>.",
                "Aplicação (AVIT): <code>sn_vul.app_sec_manager</code> ou <code>sn_vul.app_security_champion</code>.",
                "Container (CVIT): <code>sn_vul_container.vulnerability_analyst</code>, <code>sn_vul_container.vulnerability_admin</code> ou <code>sn_vul_container.remediation_owner</code>."
              ],
              path: "Workspaces &gt; Security Exposure Management Workspace &gt; List",
              steps: [
                "Abra a lista do Security Exposure Management Workspace.",
                "Abra o finding ou a remediation task.",
                "No menu de mais opções, selecione <strong>Modify risk</strong>. Remediation Owners veem <strong>Request Risk Modification</strong>, que passa por aprovação.",
                "Preencha os campos do diálogo. Associar um compensating control é opcional.",
                "Selecione <strong>Apply</strong>."
              ],
              note: "O caminho de menu foi reconstruído a partir da página oficial, que exibe o texto sem separadores.",
              docUrl: "https://www.servicenow.com/docs/access?context=sem-modify-risk&version=brazil&pubname=brazil-security-management&ft:locale=en-US"
            }
          ],
          sources: [
            { title: "Vulnerability Response release notes · Brazil", url: "https://www.servicenow.com/docs/r/release-notes/secops-vuln-resp-rn.html?contentId=NdD6VlS_FXuUomep_EZWSw", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Estratégia e agentes"],
          kicker: "Estratégia · anúncio de 04/08/2026",
          title: "Autonomous Security: o que já existe e o que chega em dezembro",
          rows: [
            ["Disponível já", "Agentic Exposure Management, Autonomous Remediation Agents, Application Security, DAST, External Attack Surface Management (EASM), Agentic AI for Cyber Physical Security, AI Agent Access Security e Non-Human Identity Remediation."],
            ["Previsto dez/2026", "Tier 2 SOC AI Specialist, Vulnerability Resolution AI Specialist, Agentic AI for Continuous Control Monitoring e Cryptography Asset Compliance."],
            ["Contexto", "A aquisição da Armis (visibilidade de ativos IT/OT/IoT/dispositivos médicos) foi concluída em 2026, e a integração com Armis e Veza (identidades humanas e não humanas) foi anunciada no Knowledge 2026."]
          ],
          suggestion: "Para quem já tem SIR e VR, as peças com sinergia mais direta são o Vulnerability Resolution AI Specialist (remediação) e o Non-Human Identity Remediation, já que contas de serviço esquecidas são um achado recorrente de auditoria. Confirme com o account team quais itens exigem SKU adicional antes de planejar.",
          sources: [
            { title: "ServiceNow delivers Autonomous Security", url: "https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-delivers-Autonomous-Security-the-industrys-most-complete-security-offering/default.aspx", note: "Newsroom, 04/08/2026" },
            { title: "Autonomous Security & Risk com Armis e Veza", url: "https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-launches-Autonomous-Security--Risk-integrating-Armis-and-Veza-to-govern-every-AI-agent-identity-and-connected-asset/default.aspx", note: "Newsroom, 05/05/2026" },
            { title: "Conclusão da aquisição da Armis", url: "https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-completes-Armis-acquisition-closing-the-gap-between-asset-visibility-and-cyber-risk/default.aspx", note: "Newsroom" }
          ]
        },
        {
          module: "irm", subs: ["Issue Management", "Regulatory Change", "Privacy"],
          kicker: "GRC · release Brazil (Q3 2026)",
          title: "Issue Management unificado e IA para relatórios e alertas regulatórios",
          rows: [
            ["O que mudou", "<ul><li><strong>Enterprise-wide Issue Management:</strong> achados de auditoria, falhas de controle e issues de compliance e risco num só app. Tipos de issue com campos, formulários, ciclo de vida e passos guiados próprios, e aprovações configuráveis sem código.</li><li><strong>Actionable Regulatory Alert Insights</strong> (Regulatory Change Management): resumo por IA do que mudou, do impacto no negócio e dos próximos passos.</li><li><strong>AI Reporting Assistant:</strong> narrativas, tabelas e gráficos a partir de dados vivos, por pedido em linguagem natural.</li><li><strong>AI-Powered Data Explorer:</strong> perguntas em linguagem natural com gráficos interativos.</li><li><strong>Privacy Management · AI Reviewer Assist:</strong> sugere risk statements e control objectives para a avaliação de uma atividade de tratamento de dados.</li></ul>"]
          ],
          suggestion: "O Issue Management unificado resolve o cenário em que Auditoria, Compliance e Risco têm, cada um, a sua lista de pendências. Um único backlog com tipos diferentes facilita o reporte ao comitê. Para LGPD, o AI Reviewer Assist acelera a montagem de avaliações de ROPA, desde que o analista revise e confirme cada sugestão (a própria ServiceNow descreve o fluxo assim).",
          sources: [
            { title: "Read about Risk's major new capabilities for Brazil", url: "https://www.servicenow.com/community/grc-articles/read-about-risk-s-major-new-capabilities-for-brazil/ta-p/3596384", note: "ServiceNow Community, 10/09/2026" },
            { title: "Risk Demo Library · Brazil", url: "https://www.servicenow.com/community/grc-articles/risk-demo-library-featuring-risk-capabilities-for-the-brazil-q3/ta-p/3590035", note: "ServiceNow Community" }
          ]
        },
        {
          module: "irm", subs: ["Licenciamento", "Advanced Risk", "Regulatory Change"],
          kicker: "Licenciamento · Q3 2026",
          title: "IRM Foundation passa a incluir Advanced Risk Assessment e Regulatory Change",
          rows: [
            ["O que mudou", "<ul><li><strong>Advanced Risk Assessment</strong> no Foundation, com até 3 Risk Assessment Methodologies ativas e fatores manuais e automáticos ilimitados. Antes, o Foundation só fazia a avaliação clássica com uma metodologia.</li><li><strong>Regulatory Change Management</strong> (workflows centrais e resumo de alertas por IA) no Foundation e no Standard V2. Antes, ficava restrito ao Advanced e ao Professional.</li><li>O IRM Foundation (introduzido em abril/2026) substitui o IRM Standard, que está sendo descontinuado. A versão com RAMs no ARA ficou GA em 10/09/2026.</li></ul>"]
          ],
          suggestion: "Se o seu cliente ou empresa está no tier base e queria metodologias diferentes por tipo de risco (por exemplo, uma para risco operacional e outra para risco de TI), isso já pode estar coberto sem upgrade de SKU. Confirme o entitlement com o account team antes de configurar.",
          sources: [
            { title: "Mature your Risk management program with expanded capabilities at the IRM base tier", url: "https://www.servicenow.com/community/grc-articles/mature-your-risk-management-program-with-expanded-capabilties-at/ta-p/3596030", note: "ServiceNow Community, 30/09/2026" }
          ]
        },
        {
          module: "irm", subs: ["Policy & Compliance"],
          kicker: "Leitura técnica · 01/10/2026",
          title: "Arquitetura e modelo de dados de Policy & Compliance",
          rows: [
            ["O que é", "Um artigo de referência da comunidade GRC sobre a arquitetura e o modelo de dados do IRM Policy and Compliance Management. Não é uma novidade de produto, mas é material raro sobre o assunto."]
          ],
          sources: [
            { title: "IRM Policy and Compliance Management: Architecture and Data Model Overview", url: "https://www.servicenow.com/community/grc-articles/irm-policy-and-compliance-management-architecture-and-data-model/ta-p/3605503", note: "ServiceNow Community" }
          ]
        }
      ],
      notes: "Conteúdo que exige login (Now Support, como os KBs KB2556844 e KB3066214) não foi lido, só citado. As release notes da Store de cada app não trouxeram novidade datada no período. Datas de GA da família Brazil não aparecem nas fontes oficiais consultadas, por isso não estão aqui. Tutoriais: os itens de IRM ficaram sem \"Como aplicar\" porque não encontrei procedimento oficial da release Brazil para Issue Management nem para RAMs no Foundation. O guia de ativação do MITRE ATLAS retornou erro 404 na documentação, então esse passo a passo também ficou de fora."
    }
  ],

  /* Agenda: eventos oficiais. A página esconde automaticamente os que já passaram. */
  events: [
    {"date":"2026-12-29","module":"secops","title":"Office Hours: Security Operations Applications (dezembro)","detail":"ServiceNow Exchange · online; a página de inscrição diz que acontece toda última terça do mês, às 8h PT (13h em Brasília)","url":"https://info.servicenow.com/ServiceNowExchange-SecurityandRisk-Solutions.html"},
    { date: "2026-11-24", module: "secops", title: "Office Hours: Security Operations Applications", detail: "ServiceNow Exchange · online, perguntas livres ao time de produto de SecOps", url: "https://www.servicenow.com/community/secops-events/servicenow-exchange-office-hours-security-operations/ec-p/3622626" },
    {"date":"2026-11-18","module":"secops","title":"What's New &amp; What's Next for Security Case Management, Q4 2026","detail":"webinar do time de produto · SIR, TISC e Otto para SIR · 8h–9h PT (13h–14h em Brasília)","url":"https://www.servicenow.com/community/secops-events/what-s-new-amp-what-s-next-for-security-case-management-q4-2026/ev-p/3620823"},
    { date: "2026-11-18", module: "irm", title: "Workshop virtual: Business Continuity Management", detail: "10h–12h PT (15h–17h em Brasília)", url: "https://info.servicenow.com/ServiceNowExchange-SecurityandRisk-Solutions.html?cid=losn:com" },
    { date: "2026-11-19", module: "secops", title: "Office Hours: migração para USEM", detail: "online", url: "https://www.servicenow.com/community/secops-events/office-hours-unified-security-exposure-management-usem-migration/ev-p/3601125" },
    { date: "2026-12-02", module: "geral", title: "ServiceNow World Forum Paris", detail: "", url: "https://www.servicenow.com/events/world-forum/paris.html" },
    { date: "2026-12-10", module: "secops", title: "Office Hours: migração para USEM", detail: "online, nova sessão", url: "https://www.servicenow.com/community/secops-events/office-hours-unified-security-exposure-management-usem-migration/ev-p/3601126" },
    { date: null, module: "secops", title: "What's New for Security Operations, Q3 2026", detail: "sob demanda · SIR, TISC, USEM e Otto", url: "https://www.servicenow.com/community/secops-events/servicenow-exchange-what-s-new-for-security-operations-q3-2026/ev-p/3613367" }
  ]
};
