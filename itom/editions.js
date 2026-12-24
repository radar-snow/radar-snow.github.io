/* Radar ITOM — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
var D = "https://www.servicenow.com/docs/r/";
window.RADAR = {
  editions: [
    {
      id: 5,
      date: "2026-12-24",
      period: "18 a 24 de dezembro de 2026 (inclui a leva de dezembro da Store, publicada na doc em 17/12)",
      summary: [
        { tag: "Discovery", module: "secops", html: "<strong>Oracle Wallet central:</strong> com Patterns 1.37.0 e Visibility Content 6.36.0, um único wallet no MID Server atende o discovery de vários bancos Oracle em Linux e UNIX." },
        { tag: "Discovery", module: "secops", html: "<strong>Patterns 1.37.0:</strong> descobre AWS Outposts e OCI Exadata. Atenção: Oracle HTTP Server e TNS Listener mudam de tabela no CMDB." },
        { tag: "ação", module: "warn", html: "<strong>SG-Qualys 2.2.0:</strong> o import agendado deixa de aposentar CIs que ainda estavam em operação, como Linux Servers. Vale revisar o que foi marcado como Retired." },
        { tag: "IA", module: "secops", html: "<strong>IA desligada por padrão:</strong> desde dezembro, skills e agentes de ITOM vêm desativados para clientes novos, e o AIOps AI Specialist só atua com todos ligados." },
        { tag: "CMDB", module: "secops", html: "<strong>CMDB Workspace 9.8.0:</strong> novo dashboard Exposure Snapshot mostra dispositivos sem agente e software com CVE explorada, por ora só em data centers comerciais dos EUA." }
      ],
      items: [
        {
          module: "secops", subs: ["Discovery"],
          kicker: "Central Oracle Wallet · Patterns 1.37.0 e Visibility Content 6.36.0 (Store, dez/2026)",
          title: "Tutorial: um Oracle Wallet central no MID Server para todos os bancos",
          rows: [
            ["O que mudou", "O Discovery pode rodar as consultas SQL no host do MID Server e autenticar em cada banco com um único Oracle Wallet. Até aqui, o wallet precisava existir em cada host de banco."],
            ["Limites", "<ul><li>O MID Server precisa rodar em Windows; os bancos, em Linux ou UNIX.</li><li>Só um método de wallet pode ficar ligado por vez: central ou no host do banco.</li><li>Todo MID Server que possa rodar discovery de Oracle precisa do mesmo wallet, do mesmo <code>tnsnames.ora</code> e do mesmo Oracle client.</li><li>O MID Server precisa alcançar cada listener Oracle, além do SSH até o host.</li><li>Os padrões de Oracle option extension não suportam o wallet central e continuam exigindo credencial aplicativa.</li></ul>"],
            ["Por que importa", "A troca de senha passa a exigir atualização em cada MID Server, e não em cada host de banco. As credenciais continuam fora da instância."]
          ],
          suggestion: "Se você ligou o wallet por host após a edição nº 4, compare o esforço antes de trocar: o central compensa com muitos bancos e poucos MID Servers. Valide antes, com o time de rede, a liberação do MID Server até os listeners.",
          howto: [
            {
              featured: true,
              title: "Ativar o Oracle Wallet central no MID Server",
              release: "Patterns 1.37.0 e Visibility Content 6.36.0; para Oracle GLAS, Data Collection for Oracle GLAS 1.16.0",
              basis: "Páginas oficiais \"Enable central Oracle Wallet authentication\", \"Set the central Oracle Wallet folder\" e \"Set the SQL*Plus path\" (Brazil, atualizadas em 2/12/2026).",
              prereqs: [
                "Papel <code>discovery_admin</code>.",
                "Wallet central configurado no host Windows do MID Server (KB3237162, Now Support), com <code>cwallet.sso</code> e <code>tnsnames.ora</code> na pasta.",
                "Oracle client com <code>sqlplus.exe</code> instalado no host do MID Server.",
                "Propriedade <code>glide.discovery.oracle_wallet_authentication</code> igual a <code>false</code>."
              ],
              path: "All &gt; filtro de navegação &gt; sys_properties.list",
              steps: [
                "Selecione <strong>All</strong>, digite <code>sys_properties.list</code> no filtro de navegação e pressione Enter.",
                "Na coluna Name, procure e abra <code>glide.discovery.central_oracle_wallet_authentication</code>.",
                "No campo Value, informe <code>true</code> e selecione <strong>Update</strong>.",
                "Abra <code>glide.discovery.central_oracle_wallet_location</code>, informe o caminho completo da pasta do wallet (ex.: <code>D:\\oracle\\wallet</code>) e selecione <strong>Update</strong>.",
                "Abra <code>glide.discovery.central_oracle_sqlplus_path</code>, informe o caminho completo do <code>sqlplus.exe</code> e selecione <strong>Update</strong>.",
                "Rode o Discovery para aplicar as mudanças."
              ],
              note: "Sem a pasta e o caminho do SQL*Plus definidos, o Discovery procura os arquivos em todas as unidades do host, o que pode demorar. Caminhos de rede e relativos não são aceitos. Para desligar, volte a primeira propriedade para <code>false</code>.",
              docUrl: D + "it-operations-management/discovery-and-service-mapping-patterns/enable-central-oracle-wallet.html"
            }
          ],
          sources: [
            { title: "Oracle Wallet authentication for database discovery", url: D + "it-operations-management/discovery-and-service-mapping-patterns/oracle-wallet-authentication.html", note: "docs oficiais (Brazil, 30/11/2026)" },
            { title: "Enable central Oracle Wallet authentication", url: D + "it-operations-management/discovery-and-service-mapping-patterns/enable-central-oracle-wallet.html", note: "docs oficiais" },
            { title: "Set the central Oracle Wallet folder", url: D + "it-operations-management/discovery-and-service-mapping-patterns/set-central-wallet-folder.html", note: "docs oficiais" },
            { title: "Set the SQL*Plus path", url: D + "it-operations-management/discovery-and-service-mapping-patterns/set-central-wallet-sqlplus-path.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Discovery", "Service Mapping", "CMDB"],
          kicker: "Discovery and Service Mapping Patterns 1.37.0 e CMDB CI Class Models 1.96.4 (Store, dez/2026)",
          title: "Patterns 1.37.0 descobre AWS Outposts e OCI Exadata e muda CIs Oracle de tabela",
          rows: [
            ["O que mudou", "<ul><li><strong>AWS Outposts:</strong> descobre Outposts, sites e equipamentos, ligados às VMs, ao storage, às subnets e aos bancos hospedados neles.</li><li><strong>OCI Exadata:</strong> descobre infraestrutura, database servers, clusters, nós, DB homes e instâncias de banco.</li><li><strong>Class Models 1.96.4:</strong> traz as classes de CI para Outposts e Exadata, e o atributo Infrastructure Hosting Type em VM Object (Cloud, On-Prem, Hybrid ou Unknown).</li></ul>"],
            ["O que muda no comportamento", "<ul><li>O padrão Oracle HTTP Server passa a gravar em <code>cmdb_ci_web_server</code>, e não mais em <code>cmdb_ci_appl</code>. Ele também exige permissão de leitura do executável e da versão.</li><li>O Oracle TNS Listener passa a gravar em <code>cmdb_ci_db_ora_listener</code>, e não mais em <code>cmdb_ci_appl</code>.</li><li>DB homes e bancos Exadata só vão para as classes novas com <code>sn_itom_pattern.oci_exadata_use_exadata_db_classes</code> em <code>true</code>. O padrão é <code>false</code>.</li></ul>"],
            ["Correções de destaque", "<ul><li>O padrão \"Azure - Virtual Machine (LP)\" apagava relacionamentos válidos entre VM e interface de rede em payloads com várias páginas (PRB2083737).</li><li>O \"Oracle - HTTP Server\" criava CIs duplicados (PRB2093077).</li><li>O discovery de OCI podia causar falta de memória e reinício de nós da instância (PRB2099147).</li><li>Tags alteradas em VMs de scale sets do Azure ficavam duplicadas (PRB2079209).</li></ul>"],
            ["Por que importa", "Relatórios, regras e grupos que filtram Application podem deixar de enxergar os CIs de Oracle HTTP Server e TNS Listener depois do upgrade."]
          ],
          suggestion: "Antes de atualizar, liste relatórios, business rules e service maps que consultam <code>cmdb_ci_appl</code> para produtos Oracle. No Exadata, decida cedo sobre a propriedade: a doc avisa que, ao voltar para <code>false</code>, os campos que só existem nas classes novas são removidos.",
          howto: [
            {
              title: "Usar as classes dedicadas de Exadata",
              release: "Discovery and Service Mapping Patterns 1.37.0 ou superior",
              basis: "Página oficial \"Use dedicated Exadata classes\" (Brazil, atualizada em 18/11/2026).",
              prereqs: ["Papel <code>discovery_admin</code>."],
              path: "All &gt; filtro de navegação &gt; sys_properties.list",
              steps: [
                "Selecione <strong>All</strong>, digite <code>sys_properties.list</code> no filtro de navegação e pressione Enter.",
                "Na coluna Name, procure e abra <code>sn_itom_pattern.oci_exadata_use_exadata_db_classes</code>.",
                "No campo Value, informe <code>true</code>.",
                "Selecione <strong>Update</strong>.",
                "Rode o Discovery de novo ou espere a execução agendada."
              ],
              note: "O discovery seguinte leva para as classes novas tanto os CIs novos quanto os existentes.",
              docUrl: D + "it-operations-management/discovery-and-service-mapping-patterns/set-oracle-exadata-db-classes.html"
            }
          ],
          sources: [
            { title: "Discovery and Service Mapping Patterns release notes · versão 1.37.0", url: D + "store-release-notes/store-rn-itom-patterns.html", note: "Store release notes" },
            { title: "CMDB CI Class Models release notes · versão 1.96.4", url: D + "store-release-notes/store-rn-itom-cmdb-class-models.html", note: "Store release notes" },
            { title: "AWS Outpost pattern-based discovery", url: D + "it-operations-management/discovery-and-service-mapping-patterns/aws-outpost-pattern.html", note: "docs oficiais" },
            { title: "Use dedicated Exadata classes", url: D + "it-operations-management/discovery-and-service-mapping-patterns/set-oracle-exadata-db-classes.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["CMDB"],
          kicker: "Service Graph Connector for Qualys · versão 2.2.0 (Store, dez/2026)",
          title: "SG-Qualys 2.2.0 para de aposentar CIs que ainda estão em operação",
          rows: [
            ["O que mudou", "O import agendado SG-Qualys-Asset não roda mais o script de pós-importação. Esse script marcava como aposentados CIs ainda operacionais, como Linux Servers."],
            ["Por que importa", "CI aposentado por engano some de relatórios, de escopos de mudança e de análises de impacto. A release note não fala em restauração automática dos CIs já afetados."]
          ],
          suggestion: "Atualize o conector e procure servidores com status Retired que ainda recebem dados de outra fonte, como Discovery ou ACC. Corrija o status deles e avalie se algum processo dependia da aposentadoria automática.",
          sources: [
            { title: "Service Graph Connector for Qualys release notes · versão 2.2.0", url: D + "store-release-notes/store-platcap-rn-service-graph-connector-qualys.html", note: "Store release notes" }
          ]
        },
        {
          module: "secops", subs: ["AIOps", "IA (Otto)"],
          kicker: "Otto for ITOM 2.10.5, AIOps Experience 27.2.84 e AIOps LEAP 4.4.3 (Store, dez/2026)",
          title: "IA de ITOM passa a vir desligada; AI Specialist consulta ferramentas de observabilidade",
          rows: [
            ["O que mudou", "<ul><li><strong>Desligado por padrão:</strong> skills e agentes de IA vêm desativados para clientes novos.</li><li><strong>AIOps LEAP:</strong> os recursos de IA só ligam com consentimento na ativação do LEAP installer. Automation Projects também pedem consentimento para iniciar a análise.</li><li><strong>Onboarding do AI Specialist:</strong> avisa quais skills estão desligadas e como pedir a ativação ao administrador. As ações ficam bloqueadas até lá.</li><li><strong>Observabilidade:</strong> o AI Specialist pode buscar impacto e causa raiz em ferramentas de terceiros durante a investigação.</li><li><strong>Alert Automation:</strong> recomendações de agrupamento proativo não são mais geradas sozinhas na instalação do plugin.</li></ul>"],
            ["Quem já usa IA", "As release notes de Cryptographic Asset Compliance 1.1.4, também de dezembro, dizem que os recursos de IA em uso ativo continuam ligados depois do upgrade."],
            ["Por que importa", "Em instalações novas, o AI Specialist não funciona só com o plugin instalado. A doc diz que ele exige todos os agentes e skills habilitados, e que só um system admin pode fazer isso."]
          ],
          suggestion: "Inclua a ativação de skills e agentes no plano de implantação, com responsável e aprovação de governança de IA. Depois do upgrade, confira no ambiente de teste quais continuam ativos.",
          howto: [
            {
              title: "Habilitar os agentes e skills do AIOps AI Specialist",
              release: "Família Brazil",
              basis: "Página oficial \"Configure AIOps AI Specialist\" (Brazil, atualizada em 23/12/2026).",
              prereqs: [
                "Papel <code>evt_mgmt_admin</code> para abrir a página; só um system admin habilita agentes e skills.",
                "Plugin AIOps AI Specialist (<code>sn_ai_aiops_force</code>), ITOM AIOps e ServiceNow Otto for ITOM instalados.",
                "Estar na página Configure IT Operations Management."
              ],
              path: "Configuration Summary &gt; Event Management &gt; Platform foundations",
              steps: [
                "Acesse <strong>Configuration Summary &gt; Event Management &gt; Platform foundations</strong> e expanda <strong>Platform foundations</strong>.",
                "Selecione <strong>Configure AIOps AI Specialist</strong>.",
                "Revise os agentes e skills que o especialista usa.",
                "Se você é system admin, selecione <strong>Enable all</strong>; se não, selecione <strong>Create task</strong> para pedir a ativação.",
                "Com tudo habilitado, selecione <strong>Mark as configured</strong>.",
                "Selecione <strong>Onboard AI Specialist</strong> e revise os grupos de atribuição e papéis.",
                "Para concluir, selecione <strong>Mark as configured</strong>."
              ],
              note: "Não é possível habilitar só parte dos agentes e skills. Habilitá-los não adiciona o especialista ao time.",
              docUrl: D + "it-operations-management/event-management/conf-console-ai-specialist.html"
            }
          ],
          sources: [
            { title: "ServiceNow Otto for ITOM release notes · versão 2.10.5", url: D + "store-release-notes/store-rn-itom-now-assist-itom.html", note: "Store release notes" },
            { title: "AIOps Experience release notes · versão 27.2.84", url: D + "store-release-notes/store-rn-itom-aiops-experience.html", note: "Store release notes" },
            { title: "AIOps LEAP release notes · versão 4.4.3", url: D + "store-release-notes/store-rn-itom-aiops-leap.html", note: "Store release notes" },
            { title: "Cryptographic Asset Compliance release notes · versão 1.1.4", url: D + "store-release-notes/store-rn-itom-cryptographic-asset-compliance.html", note: "Store release notes" },
            { title: "Configure observability tool connections for ITOM AI", url: D + "it-operations-management/configure-integration-agents-for-now-assist.html", note: "docs oficiais (Brazil, 11/12/2026)" }
          ]
        },
        {
          module: "secops", subs: ["CMDB"],
          kicker: "CMDB Workspace · versão 9.8.0 (Store, dez/2026)",
          title: "Exposure Snapshot mostra no CMDB Workspace o que está sem agente e o que tem CVE",
          rows: [
            ["O que mudou", "<ul><li><strong>Dispositivos sem agente:</strong> computadores sem proteção ou gestão de endpoint reportada ao CMDB.</li><li><strong>Fragmentação de versões:</strong> softwares com muitas versões instaladas.</li><li><strong>Exposição ativa:</strong> versões de software e de sistema operacional que casam com CVEs, com base na inteligência da Armis. Por padrão, CVSS 8 ou maior, com destaque para o catálogo CISA KEV.</li></ul>"],
            ["Disponibilidade", "O serviço é habilitado automaticamente em instâncias elegíveis nos data centers comerciais dos EUA. Não existe em ambientes regulados nem self-hosted. Exige CMDB 360 ativo e, por padrão, ao menos 500 dispositivos no CMDB."],
            ["O que é compartilhado", "A parte de CVEs só abre depois do consentimento. Segundo a doc, saem da instância apenas nomes e versões de software e de sistema operacional, sem nome de CI, IP, usuário ou nome da instância."],
            ["Por que importa", "Usa só dados que já estão no CMDB. O número depende dos conectores: a doc lembra que dispositivo sem agente reportado não é necessariamente dispositivo sem agente."]
          ],
          suggestion: "Confirme em qual data center está a sua instância antes de prometer o dashboard. Se ele aparecer, leve o texto de consentimento ao time de segurança antes de selecionar Share and unlock.",
          howto: [
            {
              title: "Completar o Exposure Snapshot",
              release: "CMDB Workspace 9.8.0",
              basis: "Página oficial \"Complete your snapshot\" (Brazil, atualizada em 11/12/2026).",
              prereqs: ["Papel <code>sn_cmdb_admin</code>.", "Primeiro snapshot já concluído."],
              path: "Workspaces &gt; CMDB Workspace &gt; Insights",
              steps: [
                "Acesse <strong>Workspaces &gt; CMDB Workspace</strong> e selecione <strong>Insights</strong> na barra de menu.",
                "No tile Exposure Snapshot, selecione <strong>View Snapshot</strong>.",
                "Selecione <strong>Complete your snapshot</strong>.",
                "Revise o que é e o que nunca é compartilhado; para o detalhe, selecione <strong>Read exactly what is shared</strong>.",
                "Selecione <strong>Share and unlock</strong>."
              ],
              note: "Share and unlock é o consentimento: seu nome e a hora ficam registrados na instância. Em CMDBs grandes, o snapshot completo pode levar algumas horas.",
              docUrl: D + "servicenow-platform/configuration-management-database-cmdb/cmdb-workspace-review-exposure-snapshot.html"
            }
          ],
          sources: [
            { title: "CMDB Workspace release notes · versão 9.8.0", url: D + "store-release-notes/store-cmdb-rn-workspace.html", note: "Store release notes" },
            { title: "Exposure Snapshot dashboard", url: D + "servicenow-platform/configuration-management-database-cmdb/cmdb-workspace-prereqs-exp-snapshot.html", note: "docs oficiais (Brazil, 11/12/2026)" },
            { title: "Complete your snapshot", url: D + "servicenow-platform/configuration-management-database-cmdb/cmdb-workspace-review-exposure-snapshot.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Discovery"],
          kicker: "Visibility Content 6.36.0, ACC Framework 7.1.6 e MID Admin Workspace 2.0.4 (Store, dez/2026)",
          title: "Correções de dezembro: F5 em standby, porta do SQL Server, OpenSSL do agente e MID Server",
          rows: [
            ["Visibility Content 6.36.0", "<ul><li>F5 BIG-IP em Standby não é mais marcado como Non-Operational (PRB2094294).</li><li>SQL Server em Windows não recebe mais a porta 1434, da conexão administrativa dedicada, no lugar da porta do listener (PRB2054560).</li><li>JBoss EAP 7+ volta a ter diretório, versão e dados da aplicação descobertos em mais cenários (PRB2085761).</li><li>Cisco Catalyst C9606R traz o serial do equipamento, e não o da placa-mãe (PRB1709829).</li></ul>"],
            ["ACC Framework 7.1.6", "Corrige várias vulnerabilidades com novas versões de OpenSSL (3.5.10), Go (1.26.11), Ruby (3.3.14) e Brotli (1.2.7). Quem ainda ia para a 7.1.2, da edição anterior, pode ir direto para esta."],
            ["MID Admin Workspace 2.0.4", "Corrige a autenticação de MID Server em instâncias com Custom URL e migrações IPKI que ficavam travadas. Aviso da release note: depois de migrar para IPKI, as integrações precisam usar a Custom URL."],
            ["Discovery Admin Workspace 1.24.0", "O Quick Discovery aceita IPs separados por vírgula, espaço ou quebra de linha, e a lista de schedules por IP ganhou filtro por condição."]
          ],
          suggestion: "Depois do upgrade, reveja regras de alerta ou relatórios que compensavam F5 em standby como fora de operação. Se a instância usa Custom URL, teste a migração IPKI com um MID Server de homologação antes dos demais.",
          sources: [
            { title: "Visibility Content release notes · versão 6.36.0", url: D + "store-release-notes/store-rn-itom-visibility-content.html", note: "Store release notes" },
            { title: "Agent Client Collector Framework release notes · versão 7.1.6", url: D + "store-release-notes/store-rn-itom-acc-framework.html", note: "Store release notes" },
            { title: "MID Admin Workspace release notes · versão 2.0.4", url: D + "store-release-notes/store-rn-itom-mid-admin-ws.html", note: "Store release notes" },
            { title: "Discovery Admin Workspace release notes · versão 1.24.0", url: D + "store-release-notes/store-rn-itom-discovery-admin-workspace.html", note: "Store release notes" }
          ]
        },
        {
          module: "secops", subs: ["AIOps", "Observabilidade"],
          kicker: "Health Log Analytics · versão 41.0.12 (Store, dez/2026)",
          title: "Health Log Analytics deixa o operador definir quanto a anomalia precisa durar",
          rows: [
            ["O que mudou", "<ul><li><strong>Sustained Alert:</strong> ao dar esse feedback, o operador escolhe de 15 a 60 minutos, em passos de 5. A duração aparece no alerta e pode ser editada.</li><li><strong>Métricas ausentes:</strong> um aviso aparece quando as métricas de streaming de log não estão sendo coletadas.</li><li><strong>Tokens OTEL sem MID Server:</strong> a validade vira indicador de status, e token expirado bloqueia a ativação.</li><li><strong>MCP:</strong> as ferramentas do HLA configuram sozinhas os pré-requisitos do ITOM Gateway.</li><li><strong>Correção:</strong> regras de alerta com filtro de várias palavras voltam a criar alertas.</li></ul>"],
            ["Por que importa", "Anomalias curtas de uma métrica ruidosa deixam de gerar alerta sem desligar a detecção. O administrador vê e desativa essas configurações na lista <code>sn_occ_sustained_alert.list</code>."]
          ],
          suggestion: "Combine com os operadores um valor inicial e revise a lista de sustained alerts todo mês, para que uma supressão antiga não esconda um problema real. Reveja também as regras com filtro de várias palavras: elas podem passar a disparar depois do upgrade.",
          sources: [
            { title: "Health Log Analytics release notes · versão 41.0.12", url: D + "store-release-notes/store-rn-itom-health-log-analytics.html", note: "Store release notes" },
            { title: "Deactivate sustained alerts", url: D + "it-operations-management/health-log-analytics/hla-sustained-alert-remove.html", note: "docs oficiais (Brazil, 21/12/2026)" }
          ]
        },
        {
          module: "secops", subs: ["Discovery"],
          kicker: "Community · post de funcionário da ServiceNow (21/12/2026)",
          title: "Discovery de AWS por eventos com API key no lugar de basic authentication",
          rows: [
            ["O que é", "Derek Kitzelman, da ServiceNow, mostra como receber eventos do AWS Config, via Amazon SNS, na Cloud Events REST API com autenticação por API key. A configuração documentada usa basic authentication."],
            ["Como funciona", "O post cria um usuário de integração, um inbound authentication profile, uma REST API key e uma REST API access policy para a API Cloud Event. A chave vai na URL do endpoint assinado no SNS."],
            ["Por que importa", "O autor diz que a ServiceNow planeja descontinuar basic authentication, sem informar data. Como a chave fica visível na URL, ele recomenda restringir quem vê a assinatura no SNS e trocar a chave periodicamente."]
          ],
          suggestion: "Faça o piloto numa conta AWS de não produção e confirme que os registros chegam em <code>sn_cmp_cloud_event</code>. Mantenha o discovery agendado: o próprio post trata os eventos como complemento.",
          sources: [
            { title: "Replacing Basic Authentication with API Key Authentication for AWS Event-Driven Discovery", url: "https://www.servicenow.com/community/itom-blog/replacing-basic-authentication-with-api-key-authentication-for/ba-p/3630548", note: "ServiceNow Community, post de funcionário" }
          ]
        }
      ],
      notes: "As release notes da Store não trazem o dia de cada versão, só o mês; as páginas citadas foram atualizadas em 17/12. As páginas de release notes da família Brazil não trouxeram versões novas no período. Também saíram em dezembro, com mudanças menores: Service Observability 1.17.7, CMDB success advisor 3.3.1, Certificate Inventory and Management 4.5.1 e os conectores de IA para LangGraph (1.3.0) e n8n (1.1.2). Em 8/12, a ServiceNow confirmou em press release um produto de Post Quantum Cryptography previsto para o 1º trimestre de 2027, ligado ao Cryptographic Asset Compliance de ITOM. Sem eventos oficiais com data para a agenda."
    },
    {
      id: 4,
      date: "2026-12-17",
      period: "5 a 17 de dezembro de 2026",
      summary: [
        { tag: "Discovery", module: "secops", html: "<strong>Discovery and Service Mapping Patterns 1.35.2:</strong> 24 novos padrões (Oracle, Red Hat, IBM FlashSystem, AWS Marketplace), VRF em Cisco Nexus e Kubernetes com MID Server cluster." },
        { tag: "Discovery", module: "secops", html: "<strong>Oracle Wallet no Windows:</strong> com Patterns 1.35.2 e Visibility Content 6.35.1, o Discovery lê credenciais do Oracle Database direto do host, também em Windows." },
        { tag: "ação", module: "warn", html: "<strong>ACC Framework 7.1.2:</strong> corrige CA raiz compartilhada no AI Proxy e Windows Servers classificados como Computer genérico. Vale priorizar o upgrade." },
        { tag: "Discovery", module: "secops", html: "<strong>Visibility Content 6.35.1:</strong> fim do serial number que mudava a cada scan em Linux Server e gerava CIs duplicados; pools do F5 BIG-IP GTM." },
        { tag: "IA", module: "secops", html: "<strong>AI Agent Topology Mapping 2.2.0:</strong> descobre agentes do Microsoft Foundry (new) e assistentes do Foundry Hub, com modelos e prompts." }
      ],
      items: [
        {
          module: "secops", subs: ["Discovery", "Service Mapping"],
          kicker: "Discovery and Service Mapping Patterns · versão 1.35.2 (Store, nov/2026; release notes Brazil atualizadas em 8/12)",
          title: "Patterns 1.35.2 traz 24 padrões novos e Kubernetes com MID Server cluster",
          rows: [
            ["O que mudou", "<ul><li><strong>Novos padrões:</strong> IBM FlashSystem (servidores, pools, volumes, adaptadores, portas Fibre Channel e controladoras), produtos do AWS Marketplace (AMI e SaaS), AWS Linux e Windows Server (cloud discovery), shapes do Oracle OCI, 12 aplicações Oracle (Access Manager, Coherence, Forms, HTTP Server, Reports, Siebel, TNS Listener, Unified Directory e outras) e 7 da Red Hat (389 Directory Server, JBoss EAP, Podman, Single Sign-On, WildFly).</li><li><strong>Cisco Nexus:</strong> os padrões \"Network Switch\" e \"Network Router\" descobrem instâncias de VRF.</li><li><strong>Kubernetes:</strong> discovery por MID Server cluster, para alta disponibilidade e balanceamento, pela propriedade <code>sn_itom_pattern.k8s_midserver</code>; e o padrão \"Kubernetes Cluster - Per-Namespace LP\" para clusters com payload grande.</li><li><strong>Oracle:</strong> Oracle Wallet também em Windows e suporte a contas do OCI UK Sovereign Cloud.</li></ul>"],
            ["O que muda no comportamento", "<ul><li>O discovery de AWS passa a usar a Resource Explorer API, e não mais a Config API, para decidir se uma região está ativa ou passiva. A propriedade <code>mid.cloud.discovery.sonar.exclude_resource_types</code> exclui tipos de recurso dessa avaliação.</li><li>O padrão \"Oracle OCI - Virtual Machine (LP)\" passa a trazer o tipo de licença Windows da VM (BYOL ou License Included).</li><li>O job Populate SA and LDC IN CMDB aceita resync completo pela propriedade <code>sn_itom_pattern.populate_saldc_full_resync</code>, para corrigir service accounts e logical datacenters com valores errados.</li></ul>"],
            ["Por que importa", "Quem tem legado Oracle e Red Hat on-premises ganha cobertura de aplicação sem padrão customizado. A mudança na detecção de regiões AWS pode alterar quais datacenters aparecem como ativos depois do upgrade."]
          ],
          suggestion: "Antes de atualizar, tire uma foto dos logical datacenters AWS marcados como ativos e compare depois do primeiro discovery. Em clusters Kubernetes grandes que hoje dependem de um único MID Server, teste o MID Server cluster em subprodução para eliminar esse ponto único de falha.",
          sources: [
            { title: "Discovery store applications release notes · Discovery and Service Mapping Patterns 1.35.2", url: RN + "discovery-store-apps-rn.html", note: "docs oficiais (Brazil, atualizada em 8/12/2026)" },
            { title: "Discovery and Service Mapping Patterns release notes · versão 1.35.2", url: D + "store-release-notes/store-rn-itom-patterns.html", note: "Store release notes" }
          ]
        },
        {
          module: "secops", subs: ["Discovery"],
          kicker: "Visibility Content · versão 6.35.1 (Store, nov/2026)",
          title: "Visibility Content 6.35.1 corrige CIs duplicados de Linux e leva Oracle Wallet ao Windows",
          rows: [
            ["O que mudou", "<ul><li><strong>Novo:</strong> discovery de Oracle Database em Windows com Oracle Wallet, sem guardar credenciais aplicativas na instância.</li><li><strong>Alterado:</strong> o discovery do F5 BIG-IP GTM passa a trazer pools e pool members.</li><li><strong>Correções:</strong> o serial number de Linux Server não muda mais a cada execução, o que criava CIs duplicados quando outras fontes casavam pelo serial (PRB2141298, PRB2128486); Cloud Discovery deixa de gastar boa parte do tempo numa consulta ineficiente (PRB2003240); os padrões Netscaler não marcam mais o load balancer sempre como Operational (PRB2078124); o \"Linux Server\" volta a ler a versão do SUSE no campo certo e a trazer discos de Debian 12.</li></ul>"],
            ["Por que importa", "Serial number instável quebra a identificação entre Discovery e Service Graph Connectors e infla o CMDB com duplicados. Status operacional errado em load balancers distorce o impacto de incidentes no Service Mapping."]
          ],
          suggestion: "Depois do upgrade, rode um relatório de Linux Servers com o mesmo nome e serial numbers diferentes criados nos últimos meses e use o fluxo de deduplicação do CMDB Workspace para limpar o que sobrou.",
          sources: [
            { title: "Visibility Content release notes · versão 6.35.1", url: D + "store-release-notes/store-rn-itom-visibility-content.html", note: "Store release notes" }
          ]
        },
        {
          module: "secops", subs: ["Discovery"], alert: true,
          kicker: "Agent Client Collector Framework · versão 7.1.2 (Store, nov/2026)",
          title: "ACC Framework 7.1.2 fecha falha de CA compartilhada no AI Proxy",
          rows: [
            ["O que mudou", "<ul><li><strong>Segurança:</strong> instalações com AI Proxy confiavam na mesma CA raiz embutida. Agora o agente gera uma CA única por host e a rotaciona na instalação ou no upgrade. Antes, comprometer a chave privada de uma CA permitiria se passar por TLS em outros hosts afetados.</li><li>O gem <code>rubyzip</code> embutido foi atualizado por causa de uma vulnerabilidade.</li><li>Alguns hosts Windows eram registrados como Computer genérico em vez de Windows Server porque o ACC não coletava os campos de sistema operacional.</li><li>Upgrades gerenciados em Linux falhavam na verificação GPG quando a home da conta de serviço não existia.</li></ul>"],
            ["Contexto", "O AI Proxy entrou no ACC na versão 7.1.1 (out/2026) para interceptar e descobrir uso de IA nos hosts."],
            ["Por que importa", "Quem habilitou o AI Proxy na 7.1.1 está exposto ao problema da CA compartilhada até atualizar. A correção de classificação também acerta a classe de servidores Windows no CMDB e nos relatórios."]
          ],
          suggestion: "Se o AI Proxy foi ligado em algum grupo de hosts, trate o upgrade para a 7.1.2 como correção de segurança e confira, depois, se os Windows Servers antes registrados como Computer foram reclassificados.",
          sources: [
            { title: "Agent Client Collector Framework release notes · versões 7.1.1 e 7.1.2", url: D + "store-release-notes/store-rn-itom-acc-framework.html", note: "Store release notes" }
          ]
        },
        {
          module: "secops", subs: ["Discovery", "IA (Otto)"],
          kicker: "AI Agent Topology Mapping · versão 2.2.0 (Store; release notes Brazil atualizadas em 8/12)",
          title: "AI Agent Topology Mapping passa a descobrir o novo Microsoft Foundry",
          rows: [
            ["O que mudou", "<ul><li><strong>Microsoft Foundry (new):</strong> descobre agentes, modelos, prompts e tags, cria Product e Asset Models com o Control Tower preenchido e relaciona Agent e Model.</li><li><strong>Microsoft Foundry Hub:</strong> descobre assistentes, prompts, modelos, hub projects e tags, com relacionamentos Assistant–Model e Assistant–Hub Project.</li><li><strong>Amazon Bedrock e Foundry (classic):</strong> Vendor preenchido nos digital assets de AI System e AI Prompt; Manufacturer vem da propriedade <code>glide.appcreator.company.friendly_name</code>, e não de valor fixo.</li></ul>"],
            ["Por que importa", "Agentes de IA criados fora da ServiceNow entram no CMDB com dono, modelo e prompt, o que dá base para governança no AI Control Tower."]
          ],
          suggestion: "Se o time de dados usa Foundry, rode o discovery numa assinatura de teste e confira se os agentes aparecem ligados aos modelos certos antes de expor o inventário no AI Control Tower.",
          sources: [
            { title: "Discovery store applications release notes · AI Agent Topology Mapping 2.2.0", url: RN + "discovery-store-apps-rn.html", note: "docs oficiais (Brazil)" },
            { title: "Microsoft Foundry (new)", url: D + "it-operations-management/itom-visibility/microsoft-foundry-new-pattern.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Discovery"],
          kicker: "Oracle Wallet authentication · Patterns 1.35.2 e Visibility Content 6.35.1",
          title: "Tutorial: ligar Oracle Wallet no discovery de Oracle Database",
          rows: [
            ["O que é", "Com Oracle Wallet, as credenciais do banco ficam no host do banco, e não como credencial aplicativa na instância. Em UNIX já existia; agora vale também para Windows."],
            ["Requisitos em Windows", "Visibility Content 6.35.1, Discovery and Service Mapping Patterns 1.35.2 e, para Oracle GLAS, Data Collection for Oracle GLAS 1.13.0. O Wallet precisa estar configurado no host para o usuário do Discovery (KB3150013, Now Support)."]
          ],
          suggestion: "Comece por um banco de homologação, valide que o CI do Oracle Database continua sendo atualizado e só então remova a credencial aplicativa correspondente da instância.",
          howto: [
            { featured: true, title: "Ativar Oracle Wallet authentication para discovery de Oracle Database", release: "Patterns 1.35.2 e Visibility Content 6.35.1 (Windows); Patterns 1.31.0 e Visibility Content 6.32.0 (UNIX)",
              basis: "Página oficial \"Enable Oracle Wallet authentication for discovery on database servers\" (Brazil, atualizada em 2/12/2026).",
              prereqs: ["Papel <code>discovery_admin</code>.", "Oracle Wallet configurado no host do banco para o usuário do Discovery (KB3150013 para Windows, KB3059862 para UNIX).", "O usuário do Discovery alcança e autentica no host (SSH em UNIX)."],
              path: "All &gt; filtro de navegação &gt; sys_properties.list",
              steps: ["Selecione <strong>All</strong>.", "No filtro de navegação, digite <code>sys_properties.list</code> e pressione Enter.", "Na coluna Name, procure <code>glide.discovery.oracle_wallet_authentication</code>.", "Abra a propriedade.", "No campo Value, informe <code>true</code> (o padrão é <code>false</code>).", "Selecione <strong>Update</strong>.", "Rode o Discovery para aplicar a mudança."],
              note: "Para voltar às credenciais aplicativas, defina a propriedade como <code>false</code>. A propriedade vale para a instância toda.",
              docUrl: D + "it-operations-management/discovery-and-service-mapping-patterns/enable-oracle-wallet-authentication.html" }
          ],
          sources: [
            { title: "Enable Oracle Wallet authentication on database servers", url: D + "it-operations-management/discovery-and-service-mapping-patterns/enable-oracle-wallet-authentication.html", note: "docs oficiais" },
            { title: "Oracle Wallet authentication for database discovery", url: D + "it-operations-management/discovery-and-service-mapping-patterns/oracle-wallet-authentication.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "As versões desta edição são de outubro e novembro de 2026; entram agora porque a página de release notes dos apps de Discovery da Store (família Brazil) foi atualizada em 8/12. As demais páginas de release notes da Store do escopo foram republicadas em 17/12 sem versões além de novembro. As release notes da família Brazil de Discovery, Service Mapping, CMDB, Event Management, ITOM AIOps, AIOps AI Specialist e Health Log Analytics não trouxeram versões novas no período. Sem eventos oficiais novos para a agenda."
    },
    {
      id: 3,
      date: "2026-12-04",
      period: "20 de novembro a 4 de dezembro de 2026",
      summary: [
        { tag: "CMDB", module: "secops", html: "<strong>SG-Intune 2.9.1:</strong> novo import opcional SG-Intune Software Removal tira do CMDB o software que o Intune não reporta mais, sem o post-script lento em tenants grandes." },
        { tag: "CMDB", module: "secops", html: "<strong>Integration Commons for CMDB 2.26.1:</strong> extension point <code>RecordRemovalBatchDeletion</code> deixa cada conector trazer a própria lógica de remoção de registros obsoletos." },
        { tag: "Rede", module: "secops", html: "<strong>SGC for Nautobot 1.0.2:</strong> tags de Namespace, Prefix, IP Address e Server entram na tabela key-value do CMDB, com custom fields configuráveis." },
        { tag: "Otto", module: "secops", html: "<strong>CMDB success advisor 3.2.2:</strong> o Ask Otto do advisor de Data Foundations volta a passar pelo AI agent, e o painel abre mais rápido." }
      ],
      items: [
        {
          module: "secops", subs: ["CMDB"],
          kicker: "Service Graph Connectors · SG-Intune 2.9.1 e Integration Commons for CMDB 2.26.1 (Store, nov/2026)",
          title: "SG-Intune ganha import próprio para remover software obsoleto",
          rows: [
            ["O que mudou", "<ul><li><strong>SG-Intune 2.9.1:</strong> novo import opcional <strong>SG-Intune Software Removal</strong>. Ele remove o software que o Intune deixou de reportar e substitui a remoção feita pelos post-scripts dos data sources Software e Software Reports, que pode demorar muito em tenants grandes.</li><li>O recurso liga pela propriedade <code>sn_intune_integrat.enable_software_removal_import</code>, desativada por padrão. Desligada, a remoção continua como antes.</li><li><strong>Integration Commons for CMDB 2.26.1:</strong> novo extension point <code>RecordRemovalBatchDeletion</code>, para conectores fornecerem a própria lógica de remoção de registros obsoletos. Conectores existentes, como o SG-Tanium, seguem com o comportamento anterior.</li></ul>"],
            ["Pré-requisitos", "Papel <code>sgc_admin</code> e Integration Commons for CMDB 2.26.1 ou superior. Detalhes do processo no KB3234519 (Now Support)."],
            ["Por que importa", "Em tenants grandes, a remoção de software no post-script alonga a importação e deixa software desinstalado no CMDB por mais tempo, o que distorce os dados que o SAM usa."]
          ],
          suggestion: "Se o import de software do Intune passa horas rodando, teste a propriedade numa instância de subprodução: compare a duração do import e a contagem de software removido antes e depois. Atualize primeiro o Integration Commons, que é a base de todos os conectores certificados.",
          howto: [
            { featured: true, title: "ativar o import SG-Intune Software Removal", release: "SG-Intune 2.9.1+ (Store)",
              basis: "Seção \"System property\" da página oficial de propriedades do Service Graph Connector for Microsoft Intune.",
              prereqs: ["Service Graph Connector for Microsoft Intune 2.9.1 ou superior.", "Integration Commons for CMDB 2.26.1 ou superior.", "Papel <code>sgc_admin</code>."],
              path: "Filtro de navegação &gt; sys_properties.list",
              steps: ["No filtro de navegação, digite <code>sys_properties.list</code> para abrir a tabela System Properties [sys_properties].", "Localize a propriedade <code>sn_intune_integrat.enable_software_removal_import</code>.", "Mude o valor de <code>false</code> (padrão) para <code>true</code> e salve.", "A partir daí, a remoção de software roda no import <strong>SG-Intune Software Removal</strong>, e não mais no post-script dos data sources Software ou Software Reports.", "Para voltar ao comportamento anterior, defina a propriedade como <code>false</code>."],
              note: "A doc remete ao KB3234519 para detalhes do processo de remoção.",
              docUrl: D + "servicenow-platform/service-graph-connectors/cmdb-sgc-intune-props.html" }
          ],
          sources: [
            { title: "Service Graph Connector for Microsoft Intune release notes · versão 2.9.1", url: D + "store-release-notes/store-platcap-rn-service-graph-connector-ms-intune.html", note: "Store release notes" },
            { title: "Integration Commons for CMDB release notes · versão 2.26.1", url: D + "store-release-notes/store-cmdb-rn-integration-commons.html", note: "Store release notes" },
            { title: "Service Graph Connector for Microsoft Intune properties", url: D + "servicenow-platform/service-graph-connectors/cmdb-sgc-intune-props.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["CMDB"],
          kicker: "Service Graph Connector for Nautobot · versão 1.0.2 (Store, nov/2026)",
          title: "Conector do Nautobot passa a trazer tags para o CMDB",
          rows: [
            ["O que mudou", "<ul><li>Tags agora são gravadas na tabela key-value do CMDB para CIs de Namespace, Prefix, IP Address e Server.</li><li>Nova propriedade de conexão define quais custom fields adicionais do Nautobot entram como tags.</li></ul>"],
            ["Contexto", "O conector saiu em out/2026 (1.0.1). Ele importa redes e endereços IP do Nautobot, uma plataforma de \"Network Source of Truth\", é configurado pelo SGC Central e filtra por namespace e tipo de rede (IPv4 ou IPv6)."],
            ["Por que importa", "Tags levam ao CMDB o contexto que o time de redes já mantém no Nautobot, como site, dono ou ambiente, sem customizar o transform."]
          ],
          suggestion: "Escolha dois ou três custom fields do Nautobot que ajudam a rotear incidentes (ex.: site e time responsável) e importe como tags. Depois use esses valores em filtros do CMDB Workspace e em regras de atribuição.",
          sources: [
            { title: "Service Graph Connector for Nautobot release notes · versão 1.0.2", url: D + "store-release-notes/store-platcap-rn-service-graph-connector-nautobot.html", note: "Store release notes" },
            { title: "Service Graph Connector for Nautobot", url: D + "servicenow-platform/service-graph-connectors/sgc-integration-nautobot.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["CMDB", "IA (Otto)"],
          kicker: "CMDB success advisor · versões 3.2.1 e 3.2.2 (Store, nov/2026)",
          title: "CMDB success advisor corrige o Ask Otto e gráficos de SAM e HAM",
          rows: [
            ["O que mudou", "<ul><li><strong>3.2.2:</strong> selecionar <strong>Ask Otto</strong> no dashboard do advisor de Data Foundations não pula mais o AI agent.</li><li><strong>3.2.1:</strong> o painel do Otto deixou de levar de 10 a 15 segundos para abrir; o gráfico de CIs virtuais sem relacionamento de cluster (SAM advisor) volta a permitir drill-down com uma só tecnologia de virtualização; a tendência do KPI de install status vs. asset state (HAM advisor) volta a aparecer depois do drill-down.</li></ul>"],
            ["Contexto", "São correções sobre a 3.2.0 (out/2026), que trouxe os agentes de deduplicação, de CI obsoleto e o ingestion optimizer, além de tendências de KPI de 6 meses."],
            ["Por que importa", "Quem testou o Ask Otto no advisor e achou a resposta rasa ou lenta pode ter batido nesses defeitos. Vale reavaliar depois de atualizar."]
          ],
          suggestion: "Atualize para a 3.2.2 antes de demonstrar o advisor a donos de dados ou ao time de SAM, e refaça o teste do Ask Otto com uma pergunta concreta, como quais classes concentram CIs duplicados.",
          sources: [
            { title: "CMDB success advisor release notes · versões 3.2.1 e 3.2.2", url: D + "store-release-notes/store-cmdb-rn-success-advisor.html", note: "Store release notes" }
          ]
        }
      ],
      notes: "As versões desta edição são de novembro de 2026 e tiveram as release notes da Store publicadas em 19/11, depois do fechamento da edição nº 2. As release notes da família Brazil de Discovery, Service Mapping, CMDB, Event Management, ITOM AIOps, AIOps AI Specialist, Health Log Analytics e OT Discovery não mudaram desde então. O comunicado da ServiceNow com a Microsoft no Ignite (17/11) é anterior ao período."
    },
    {
      id: 2,
      date: "2026-11-19",
      period: "13 a 19 de novembro de 2026",
      summary: [
        { tag: "Discovery", module: "secops", html: "<strong>Discovery Admin Workspace 1.23.0:</strong> novo papel <code>discovery_operator</code> dá acesso só de leitura ao workspace, com \"Discover now\" e exportação." },
        { tag: "MSP", module: "secops", html: "<strong>Filtro por domínio:</strong> schedules por IP e detecção de anomalias passam a mostrar só o domínio atual, os filhos e o global." },
        { tag: "ação", module: "warn", html: "<strong>Certificate discovery depende de app separado:</strong> sem o Certificate Inventory and Management instalado, a aba e o tile de certificados ficam indisponíveis." }
      ],
      items: [
        {
          module: "secops", subs: ["Discovery"],
          kicker: "Discovery Admin Workspace · versão 1.23.0 (Brazil, nov/2026)",
          title: "Discovery Admin Workspace ganha papel de operador e filtro por domínio",
          rows: [
            ["O que mudou", "<ul><li><strong>Papel <code>discovery_operator</code>:</strong> acesso só de leitura ao workspace. O operador vê schedules, diagnósticos, anomalias e IP inventory, roda schedules existentes com <strong>Discover now</strong>, exporta dados e muda o estado de erros (\"Mark error as\").</li><li><strong>O que ele não faz:</strong> criar, editar ou apagar schedules, usar Quick Discovery, mexer em settings ou instalar apps. As páginas Content 360, Tuning e Settings nem aparecem.</li><li><strong>Filtro por domínio:</strong> dados de schedules por IP e de detecção de anomalias aparecem só para o domínio atual, os domínios filhos e o global, nas abas Home, Schedules e Diagnostics. Schedules de cloud e de certificados ficam fora nesta versão.</li></ul>"],
            ["Atenção no upgrade", "A descoberta de certificados agora exige instalar à parte o <strong>Certificate Inventory and Management</strong>. Sem ele, a aba Certificate Discovery fica desabilitada e o tile de certificados some na criação de schedule. Quem já tem o app instalado não o perde ao atualizar o workspace."],
            ["Por que importa", "Dá para abrir o workspace para NOC, suporte ou times de aplicação acompanharem o Discovery sem risco de alterar configuração. Para MSPs, o filtro por domínio reduz a exposição de dados entre clientes."]
          ],
          suggestion: "Troque acessos de admin \"só para olhar\" pelo <code>discovery_operator</code>: por exemplo, o time de redes acompanha erros e roda Discover now depois de uma mudança, sem poder editar ranges. Antes de atualizar, confira se o seu processo usa certificate discovery e planeje a instalação do app.",
          sources: [
            { title: "Discovery release notes · Discovery Admin Workspace 1.23.0", url: RN + "discovery-rn.html", note: "docs oficiais" },
            { title: "Discovery Operator role access", url: D + "it-operations-management/discovery/daw-discovery-operator-access.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "Semana curta em ITOM: as release notes de AIOps AI Specialist, CMDB, Service Mapping, Event Management, Health Log Analytics, OT Discovery e dos apps de Discovery da Store não trouxeram versões novas desde a edição nº 1. A documentação oficial não traz passo a passo para atribuir o papel, por isso esta edição não tem tutorial."
    },
    {
      id: 1,
      date: "2026-11-13",
      period: "release Brazil e versões da Store até nov/2026 (edição de estreia)",
      summary: [
        { tag: "AIOps", module: "secops", html: "<strong>AIOps AI Specialist (GA em nov/2026):</strong> um \"colega\" de IA que faz a triagem de alertas, descarta ruído e sugere remediação, sem mudar nada sozinho." },
        { tag: "ação", module: "warn", html: "<strong>Service Graph Workspace descontinuado:</strong> os recursos foram para o CMDB Workspace, e alguns papéis mudaram." },
        { tag: "Discovery", module: "secops", html: "<strong>Discovery na Brazil:</strong> PowerShell 7 no MID Server e scan sem credencial com UDP e palpite de sistema operacional." },
        { tag: "MCP", module: "secops", html: "<strong>Service Mapping e Health Log Analytics via MCP:</strong> assistentes de IA consultam topologia de serviços e criam integrações em linguagem natural." }
      ],
      items: [
        {
          module: "secops", subs: ["AIOps", "IA (Otto)"],
          kicker: "AIOps AI Specialist · versão 3.0.0 (primeira versão geral, nov/2026)",
          title: "AIOps AI Specialist assume a triagem de alertas de rotina",
          rows: [
            ["O que é", "Um membro de equipe de IA que faz a triagem de alertas dentro do escopo definido: descarta alertas insignificantes, roda análise de causa raiz e de impacto e sugere opções de remediação, que um operador precisa ativar. Ele recebe o papel de Operator e é \"contratado\" como um membro humano."],
            ["Limites", "O especialista <strong>não faz mudanças autônomas</strong> no ambiente: os operadores revisam e decidem. Não é suportado em instâncias com domain separation. Ao ativar, o agentic workflow Manage Alerts Autonomously é desativado e o especialista assume o trabalho."]
          ],
          suggestion: "Comece limitando o especialista a um grupo de atribuição com muito volume e baixo risco (ex.: alertas de disco ou de rede de filiais) e compare por algumas semanas os alertas que ele descarta com o que o NOC faria.",
          howto: [
            { featured: true, title: "colocar o AIOps AI Specialist na equipe", release: "Brazil Patch 2+",
              basis: "Procedimento \"Onboard the AIOps specialist\" da documentação oficial.",
              prereqs: ["Brazil Patch 2 ou superior; ServiceNow Otto for ITOM 2.10.0+; AIOps Experience 27.2.68+; plugin AIOps AI Specialist (<code>sn_ai_aiops_force</code>) 3.0.0+.", "Uma equipe já criada na instância.", "Role <code>evt_mgmt_admin</code> ou <code>evt_aiops_manager</code>.", "Não funciona em instâncias com domain separation."],
              path: "Workspaces &gt; Service Operations Workspace &gt; Onboard a new team member",
              steps: ["No homepage do Service Operations Workspace, selecione <strong>Onboard a new team member</strong>.", "No tile <strong>AIOps AI Specialist</strong>, selecione <strong>Add to team</strong>.", "Opcional: dê um nome que diga o que ele cuida (ex.: \"NOC AI specialist\").", "Em <strong>Assignment groups</strong>, escolha grupos específicos ou <strong>All groups</strong>.", "Revise o papel atribuído (Operator, <code>evt_mgmt_operator</code>) e, se quiser, desmarque <strong>Handle unassigned alerts</strong>.", "Selecione <strong>Save</strong>."],
              note: "Depois, configure o escopo de alertas e os módulos de tarefa do especialista antes de deixá-lo trabalhar. Se o workflow Manage Alerts Autonomously estava em uso, ele é desativado na ativação.",
              docUrl: D + "it-operations-management/onboard-ai-specialist.html" }
          ],
          sources: [
            { title: "AIOps AI Specialist release notes", url: RN + "aiops-specialist-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["CMDB", "Deprecações"], alert: true,
          kicker: "CMDB · Brazil Early Availability",
          title: "Service Graph Workspace descontinuado e CMDB Workspace ampliado",
          rows: [
            ["O que mudou", "O <strong>Service Graph Workspace foi descontinuado</strong> e seus recursos passaram para o CMDB Workspace, com atualização de vários papéis (por exemplo, <code>app_service_owner</code> agora contém <code>app_service_user</code>). As tarefas de certificação podem ser reiniciadas (\"reset\"), ganharam um painel de informações importantes, anexos e um percentual de conclusão em tempo real."],
            ["Nome novo", "As experiências de IA do CMDB passaram a se chamar ServiceNow Otto, como o Duplicate CI Remediator."]
          ],
          suggestion: "Se o time usa o Service Graph Workspace no dia a dia, atualize favoritos, treinamentos e procedimentos para o CMDB Workspace, e revise quem tem quais papéis depois do upgrade.",
          sources: [
            { title: "CMDB release notes · Brazil", url: RN + "cmdb-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Discovery"],
          kicker: "Discovery · Brazil Early Availability",
          title: "PowerShell 7, scan sem credencial ampliado e mais desempenho em software",
          rows: [
            ["O que mudou", "<ul><li><strong>PowerShell 7:</strong> dois parâmetros do MID Server fazem o File-based Discovery e o Windows ADME preferirem o PowerShell 7 ao 5 no MID e nos hosts de destino.</li><li><strong>Discovery sem credencial:</strong> pode checar portas UDP (<code>mid.discovery.credentialless.include_udp_scan</code>) e arriscar o sistema operacional quando não há match exato (<code>mid.discovery.credentialless.include_os_scan_guess</code>). As duas opções vêm desligadas.</li><li>A propriedade <code>com.glide.ensurer.partitions.cmdb_ci_spkg</code> subiu de 64 para 128 no upgrade, melhorando a descoberta de software em instâncias grandes sem SAM.</li></ul>"]
          ],
          suggestion: "O palpite de sistema operacional ajuda a classificar dispositivos sem credencial (impressoras, IoT), mas pode errar. Ligue primeiro num range de teste e confira as classificações antes de ampliar.",
          sources: [
            { title: "Discovery release notes · Brazil", url: RN + "discovery-rn.html", note: "docs oficiais" }
          ]
        },
        {
          module: "secops", subs: ["Service Mapping", "Observabilidade", "IA (Otto)"],
          kicker: "Service Mapping 1.24.4 · Health Log Analytics 40.4.0",
          title: "Service Mapping e Health Log Analytics conversam com assistentes de IA",
          rows: [
            ["Service Mapping", "As ferramentas MCP do Service Mapping (no plugin CMDB MCP Server 1.0.0) expõem dados de serviços para clientes de IA: consultar topologia, achar lacunas de mapeamento e criar serviços em linguagem natural. Também chegou o <strong>Lightweight Service Model</strong>, que melhora o desempenho ao converter serviços Dynamic e Tag-Based."],
            ["Health Log Analytics", "<strong>Sustained Alert feedback</strong> suprime alertas de picos curtos e só avisa quando o problema persiste. O Smart Parser com IA ganhou mais transparência e testes. Administradores podem criar integrações sem MID Server por um cliente MCP, em linguagem natural."]
          ],
          suggestion: "O Sustained Alert feedback é uma vitória rápida contra a fadiga de alertas: aplique nas métricas que mais geram picos falsos e meça a queda de alertas na semana seguinte.",
          sources: [
            { title: "Service Mapping release notes", url: RN + "service-mapping-rn.html", note: "docs oficiais" },
            { title: "Health Log Analytics release notes", url: RN + "health-log-analytics-rn.html", note: "docs oficiais" }
          ]
        }
      ],
      notes: "Edição de estreia montada a partir das release notes oficiais da família Brazil e das versões da Store dos apps de ITOM. O guia de integrações deste módulo entra numa próxima versão."
    }
  ],
  events: []
};
