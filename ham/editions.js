/* Radar HAM — dados das edições. Nova edição: adicionar um objeto no INÍCIO de RADAR.editions. */
var RN = "https://www.servicenow.com/docs/r/release-notes/";
window.RADAR = {
  "editions": [
    {
      "id": 3,
      "date": "2026-12-23",
      "period": "27 de novembro a 23 de dezembro de 2026",
      "summary": [
        {
          "tag": "integração",
          "module": "secops",
          "html": "<strong>HAM 16.1.0 + Apple Business:</strong> garantia e número de modelo dos equipamentos Apple passam a ser atualizados toda semana, sem consulta manual."
        },
        {
          "tag": "IA",
          "module": "warn",
          "html": "<strong>IA de HAM passa a vir desligada:</strong> skills, AI agents e agentic workflows chegam inativos. Segundo a doc, o que você já usa ativamente continua ligado depois do upgrade."
        },
        {
          "tag": "correções",
          "module": "secops",
          "html": "<strong>HAM 16.1.0</strong> corrige ativos duplicados quando a propriedade do IRE está desativada, nomes de modelo cortados na importação e a data do pedido no import de ASN."
        },
        {
          "tag": "EAM",
          "module": "secops",
          "html": "<strong>Enterprise Asset Management 11.0.2</strong> segue a mesma regra: muitos recursos de IA passam a vir desligados por padrão."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "Integrações",
            "Inventário"
          ],
          "kicker": "Hardware Asset Management · versão 16.1.0 (dezembro de 2026)",
          "title": "HAM integrado ao Apple Business: garantia e modelo atualizados toda semana",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Garantia:</strong> cada ativo Apple registrado na sua conta Apple Business ganha registros de garantia com cobertura e vencimento, visíveis na aba <strong>Asset Warranties</strong> do Hardware Asset Workspace.</li><li><strong>Modelo:</strong> modelos Apple sem número recebem o part number informado pela Apple.</li><li><strong>Frequência:</strong> dois scheduled jobs semanais, que também podem ser rodados manualmente.</li></ul>"
            ],
            [
              "Por que importa",
              "Garantia vencida ou desconhecida distorce decisões de reparo e refresh. Com a data vindo da própria Apple, some a consulta de número de série um a um."
            ],
            [
              "O que ela não faz",
              "<ul><li>Não sobrescreve o campo <strong>Warranty expiration</strong> preenchido por outra origem (digitação, importação ou contrato), mesmo que a Apple tenha uma data posterior.</li><li>Não apaga registros de garantia nem cria modelos novos.</li><li>Ignora ativos com status Retired ou Missing, sem número de série ou excluídos pelo licenciamento de HAM.</li></ul>"
            ],
            [
              "Atenção com o Discovery",
              "A doc avisa: se o Discovery rodar e não encontrar o número de modelo preenchido pela integração, ele cria um registro de modelo duplicado."
            ],
            [
              "Requisitos",
              "Zurich Patch 13, Australia Patch 7 ou versões posteriores, e um destes apps: HAM - Advanced 1.2.0+, HAM - Prime 1.2.0+ ou Otto for HAM 5.3.0+. O Apple Business Spoke (<code>sn_apple_biz_spoke</code>) é instalado junto."
            ]
          ],
          "suggestion": "Antes de ligar a integração, liste os ativos Apple que já têm Warranty expiration preenchido à mão ou por importação: essas datas não serão corrigidas. Decida com o time se vale limpar o campo nos casos duvidosos para a Apple passar a ser a fonte. Depois da primeira execução, olhe a contagem \"not found\" no log: ela mostra quais números de série não estão registrados no Apple Business, um bom ponto de partida para reconciliar compras.",
          "howto": [
            {
              "featured": true,
              "title": "conectar o HAM ao Apple Business",
              "release": "HAM 16.1.0 · Zurich Patch 13, Australia Patch 7 ou posterior",
              "basis": "Procedimentos de \"Set up the Apple Business connection\" da documentação oficial (quatro tarefas, nesta ordem).",
              "prereqs": [
                "Um dos apps: HAM - Advanced 1.2.0+, HAM - Prime 1.2.0+ ou Otto for HAM 5.3.0+.",
                "Papel de administrador no Apple Business.",
                "Na instância, roles <code>admin</code> e <code>sn_kmf.cryptographic_manager</code>.",
                "Um computador com OpenSSL."
              ],
              "path": "All &gt; Key Management &gt; Cryptographic Modules &gt; All (chave) e All &gt; Connections &amp; Credentials &gt; Connection &amp; Credential Aliases (conexão)",
              "steps": [
                "No Apple Business, em <strong>Preferences &gt; API</strong>, crie uma conta de API para a ServiceNow. Baixe a chave privada (<code>.pem</code>, gerada uma única vez) e anote o <strong>Client ID</strong> e o <strong>Key ID</strong>.",
                "No computador, gere um certificado autoassinado: <code>openssl req -new -x509 -key AuthKey_XXXXXXXXXX.pem -subj \"/CN=Apple Business API key\" -days 3650 -sha256 -out apple-business-cert.pem</code> (troque pelo nome do seu arquivo).",
                "Empacote chave e certificado: <code>openssl pkcs12 -export -inkey AuthKey_XXXXXXXXXX.pem -in apple-business-cert.pem -name apple-business -keypbe PBE-SHA1-3DES -certpbe PBE-SHA1-3DES -macalg sha1 -out apple-business-key.p12</code>. Guarde a senha escolhida.",
                "Na instância, mude o application scope para <strong>Apple Business Spoke</strong>. Em <strong>Cryptographic Modules</strong>, abra <code>sn_apple_biz_spoke.apple_business</code> e, na lista Crypto Specifications, selecione o key alias <strong>apple-business</strong>.",
                "Selecione <strong>Import Key</strong>, informe a senha, escolha o arquivo <code>apple-business-key.p12</code> e selecione <strong>OK</strong>.",
                "Ainda no mesmo scope, em <strong>Connection &amp; Credential Aliases</strong>, abra o alias <code>apple_business</code> e selecione <strong>Create New Connection &amp; Credential</strong>.",
                "Preencha <strong>Connection Name</strong>, <strong>Key ID</strong>, <strong>Key store</strong> e <strong>Client ID</strong> e selecione <strong>Create and Get OAuth Token</strong>."
              ],
              "note": "O nome <code>apple-business</code> e o formato 3DES/SHA-1 são obrigatórios: com o formato AES padrão do OpenSSL 3, a importação falha com erro de senha mesmo com a senha certa. Depois de importar, apague o arquivo <code>.pem</code>. Os jobs já vêm ativos; acompanhe os resultados na tabela Asset Job Log (<code>asset_job_log</code>).",
              "docUrl": "https://www.servicenow.com/docs/r/it-asset-management/hardware-asset-management/apple-business-connection-setup.html"
            }
          ],
          "sources": [
            {
              "title": "Hardware Asset Management release notes · Brazil",
              "url": "https://www.servicenow.com/docs/r/release-notes/hardware-asset-management-rn.html",
              "note": "seção da versão 16.1.0"
            },
            {
              "title": "Apple Business integration for Hardware Asset Management",
              "url": "https://www.servicenow.com/docs/r/it-asset-management/hardware-asset-management/ham-with-apple-business.html",
              "note": "docs oficiais, atualizado em 02/12/2026"
            },
            {
              "title": "Troubleshooting Apple Business scheduled jobs",
              "url": "https://www.servicenow.com/docs/r/it-asset-management/hardware-asset-management/apple-business-job-log-reference.html",
              "note": "docs oficiais, atualizado em 11/12/2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "IA (Otto)"
          ],
          "kicker": "Otto for HAM 5.3.0 · HAM Prime e Advanced 1.2.0 · EAM 11.0.2 (dezembro de 2026)",
          "title": "Skills, agentes e workflows de HAM passam a vir desligados",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>HAM:</strong> skills de IA generativa, AI agents, agentic workflows e seus triggers agora vêm <strong>inativos por padrão</strong>. É preciso ativá-los antes de usar.</li><li><strong>EAM 11.0.2:</strong> a mesma regra vale para muitos dos recursos de IA, incluindo AI specialists.</li></ul>"
            ],
            [
              "E no upgrade?",
              "Segundo as release notes, os recursos de IA que você já usa ativamente continuam ligados. Para HAM Prime e Advanced, a Store diz que as configurações de ativação existentes não mudam."
            ],
            [
              "Onde ativar",
              "Skills: <strong>AI Admin Hub</strong>. AI agents e agentic workflows: <strong>AI Agent Studio</strong>. No Otto for HAM, a ativação exige a role de administrador do sistema ou <code>sn_aia.admin</code>."
            ],
            [
              "Por que importa",
              "Uma instalação nova não mostra nenhum recurso de IA até alguém ativá-lo. Quem não souber disso pode tratar a ausência como defeito ou falta de licença."
            ]
          ],
          "suggestion": "Inclua a ativação de IA no roteiro de implantação de HAM, com responsável e lista do que será ligado. Em instâncias existentes, registre antes do upgrade quais skills, agentes e triggers estão ativos e compare depois, começando pelos fluxos de sourcing e reparo.",
          "sources": [
            {
              "title": "ServiceNow Otto for HAM release notes · Brazil",
              "url": "https://www.servicenow.com/docs/r/release-notes/servicenow-otto-for-ham-rn.html",
              "note": "seção da versão 5.3.0"
            },
            {
              "title": "Hardware Asset Management - Prime release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itam-hardware-asset-mgmt-prime.html",
              "note": "Store Version History, versão 1.2.0, atualizado em 17/12/2026"
            },
            {
              "title": "Hardware Asset Management - Advanced release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itam-hardware-asset-mgmt-advanced.html",
              "note": "Store Version History, versão 1.2.0, atualizado em 17/12/2026"
            },
            {
              "title": "Enterprise Asset Management release notes · Brazil",
              "url": "https://www.servicenow.com/docs/r/release-notes/enterprise-asset-management-rn.html",
              "note": "seção da versão 11.0.2"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Inventário",
            "Correções"
          ],
          "kicker": "Hardware Asset Management · versão 16.1.0 (Store, dezembro de 2026)",
          "title": "HAM 16.1.0 corrige importação, duplicidade e refresh de ativos",
          "rows": [
            [
              "Importação e cadastro",
              "<ul><li>Não cria mais ativos duplicados quando a propriedade do IRE está desativada; o número de série é gravado corretamente.</li><li>A importação em massa não corta mais nomes de modelo.</li><li>O import de ASN preenche a data do pedido no ativo quando existe um pedido de compra.</li><li>Dá para criar um modelo customizado mesmo que exista um inativo com o mesmo número na Content Library.</li></ul>"
            ],
            [
              "Operação",
              "<ul><li>Resolvidos os problemas ao criar transportadoras (shipping carriers) no Hardware Asset Workspace.</li><li>Os utilitários de refresh consideram o status da migração para o CSDM Lifecycle ao definir o modelo substituto.</li><li>Pedidos são processados mesmo que a data de início passe sem alocação.</li></ul>"
            ],
            [
              "Por que importa",
              "Vários desses defeitos afetam a qualidade do inventário na entrada dos dados, onde o erro custa mais para corrigir depois."
            ]
          ],
          "suggestion": "Se a sua instância roda com a propriedade do IRE desativada ou importa ativos por planilha, procure números de série repetidos e nomes de modelo cortados. A release note descreve a correção do comportamento, mas não menciona limpeza dos registros que já foram criados errados.",
          "sources": [
            {
              "title": "Hardware Asset Management release notes (Store)",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-hardware-mgnt.html",
              "note": "Store Version History, versão 16.1.0, atualizado em 17/12/2026"
            }
          ]
        }
      ],
      "notes": "Conferidas as release notes da família Brazil (HAM, Otto for HAM, ITAM, EAM e DCNAM), o Store Version History dos apps de HAM e EAM e os blogs e eventos de HAM na Community. A release note da família cita o Otto for HAM 5.3.0; a página da Store lista a versão de dezembro como 5.2.101, com a mesma mudança. Confira o número na sua instância. A lista \"New\" da 16.1.0 na Store repete a da 16.0.1 (setembro) e por isso não foi tratada como novidade. O Data Center Network Asset Management 7.1.1 só atualizou uma dependência."
    },
    {
      "id": 2,
      "date": "2026-11-26",
      "period": "13 a 26 de novembro de 2026",
      "summary": [
        {
          "tag": "IA",
          "module": "warn",
          "html": "<strong>Otto for HAM 5.2.1</strong> aposenta os modelos genéricos Claude (small), GPT (small) e Gemini (small) e troca cada um pelo sucessor: Claude Haiku 4.5, GPT-5.4 mini e Gemini 3.5 Flash."
        },
        {
          "tag": "IA",
          "module": "secops",
          "html": "<strong>HAM Prime e HAM Advanced 1.1.1:</strong> prompts e configurações deixam de usar referências como \"small\" ou \"large\" e passam a citar a versão exata do modelo."
        },
        {
          "tag": "release notes",
          "module": "secops",
          "html": "As release notes da família Brazil para HAM, ITAM e EAM seguem sem mudanças desde setembro. As novidades da quinzena vieram só da Store."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "IA (Otto)",
            "Deprecações"
          ],
          "kicker": "ServiceNow Otto for HAM · versão 5.2.1 (Store, novembro de 2026)",
          "title": "Otto for HAM troca modelos genéricos aposentados pelos sucessores",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Aposentados:</strong> Claude (small), GPT (small) e Gemini (small), que chegaram ao fim do suporte.</li><li><strong>Substitutos:</strong> Claude Haiku 4.5, GPT-5.4 mini e Gemini 3.5 Flash. Cada modelo aposentado foi trocado pelo sucessor atual com suporte completo.</li></ul>"
            ],
            [
              "Por que importa",
              "A ServiceNow justifica a troca por confiabilidade e desempenho. Na prática, as respostas das skills de HAM (resumo do ativo, extração de pedidos de compra, sourcing) passam a vir de outro modelo, e o texto gerado pode mudar de estilo ou de tamanho."
            ],
            [
              "Contexto",
              "Segue a 5.1.0 (outubro de 2026), que trouxe suporte ao Gemma e correções para cenários com SKUs AI Native misturados."
            ]
          ],
          "suggestion": "Depois de atualizar para a 5.2.1, rode em subprodução os mesmos casos de teste das skills de HAM que vocês já usam (por exemplo, o resumo de um ativo com histórico longo e a leitura de um PDF de pedido de compra) e compare com o resultado anterior. Se algum time de compliance aprovou um provedor específico de LLM, confirme que o sucessor continua dentro do que foi aprovado.",
          "sources": [
            {
              "title": "ServiceNow Otto for Hardware Asset Management (HAM) release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itam-now-assist-ham.html",
              "note": "Store Version History, atualizado em 19/11/2026"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "IA (Otto)"
          ],
          "kicker": "Hardware Asset Management - Prime e - Advanced · versão 1.1.1 (Store, novembro de 2026)",
          "title": "Pacotes Prime e Advanced passam a citar a versão exata do modelo",
          "rows": [
            [
              "O que mudou",
              "Os apps de assinatura Hardware Asset Management - Prime e Hardware Asset Management - Advanced deixam de usar referências genéricas de modelo, como \"small\" ou \"large\". Todos os prompts e configurações passam a apontar para versões específicas."
            ],
            [
              "Por que importa",
              "Fica explícito qual modelo atende cada skill. Isso facilita auditoria, aprovação de provedores de IA e diagnóstico quando uma resposta muda depois de um upgrade."
            ],
            [
              "Versões anteriores",
              "A 1.0.16 (outubro de 2026) atualizou a dependência do ServiceNow Otto for Platform (Prime ou Advanced) para a 3.1.0."
            ]
          ],
          "suggestion": "Aproveite a atualização para registrar, numa planilha de governança de IA, cada skill de HAM ativa e o modelo que ela usa agora. Com a referência explícita, essa lista deixa de ficar desatualizada a cada troca de modelo.",
          "sources": [
            {
              "title": "Hardware Asset Management - Prime release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itam-hardware-asset-mgmt-prime.html",
              "note": "Store Version History, atualizado em 19/11/2026"
            },
            {
              "title": "Hardware Asset Management - Advanced release notes",
              "url": "https://www.servicenow.com/docs/r/store-release-notes/store-rn-itam-hardware-asset-mgmt-advanced.html",
              "note": "Store Version History, atualizado em 19/11/2026"
            }
          ]
        }
      ],
      "notes": "Conferidas as release notes da família Brazil (HAM, Otto for HAM, ITAM e EAM) e o Store Version History dos apps de HAM e EAM. Só os apps Otto for HAM, HAM Prime e HAM Advanced tiveram versões novas no período. Sem tutorial nesta edição: não há procedimento oficial publicado para as mudanças."
    },
    {
      "id": 1,
      "date": "2026-11-13",
      "period": "release Brazil (set a nov/2026, edição de estreia)",
      "summary": [
        {
          "tag": "setup",
          "module": "secops",
          "html": "<strong>HAM 16.0.0:</strong> instalação pelo Product Hub e uma Configuration Console que concentra toda a configuração, inclusive por conversa com IA."
        },
        {
          "tag": "contratos",
          "module": "secops",
          "html": "<strong>Integração com Contract Management Pro:</strong> um fluxo com IA extrai dados e obrigações dos contratos assinados de hardware."
        },
        {
          "tag": "IA",
          "module": "warn",
          "html": "<strong>Otto for HAM 5.1.0</strong> passa a suportar o Gemma. Modelos antigos do Now LLM seguem nas skills publicadas, mas não podem ser usados em desenvolvimento novo."
        }
      ],
      "items": [
        {
          "module": "secops",
          "subs": [
            "Implantação"
          ],
          "kicker": "Hardware Asset Management · versão 16.0.0",
          "title": "Instalação pelo Product Hub e Configuration Console",
          "rows": [
            [
              "O que mudou",
              "<ul><li><strong>Product Hub:</strong> o HAM e as aplicações dependentes passam a ser instalados a partir dele, o local central dos apps incluídos na sua assinatura.</li><li><strong>Configuration Console:</strong> configura num só lugar usuários, papéis, ciclo de vida do ativo, inventário, integrações de ativos e skills de IA generativa. Grupos, usuários e o Content Service também podem ser configurados por uma interface de conversa com IA.</li></ul>"
            ],
            [
              "Por que importa",
              "Reduz a dependência de configurações espalhadas por módulos diferentes, que é onde implantações de HAM costumam travar."
            ]
          ],
          "suggestion": "Em implantações novas ou em reorganizações de HAM, use a Configuration Console como checklist: ela mostra de forma organizada o que falta configurar em ciclo de vida, inventário e integrações.",
          "sources": [
            {
              "title": "Hardware Asset Management release notes · Brazil",
              "url": RN + "hardware-asset-management-rn.html",
              "note": "docs oficiais"
            }
          ],
          "howto": [
            {
              "featured": true,
              "title": "configurar o HAM pela Configuration Console",
              "release": "Brazil · HAM 16.0.0+",
              "basis": "Procedimento \"Configure Hardware Asset Management using the Configuration Console\" da documentação oficial.",
              "prereqs": [
                "Hardware Asset Management 16.0.0 ou superior e Setup Hub (<code>sn_ia_base</code>) 3.0.4 ou superior.",
                "Roles <code>ham_admin</code> e <code>ia_user</code>. Os itens que aparecem dependem dos papéis adicionais e dos apps dependentes instalados."
              ],
              "path": "Manage Platform &gt; Hardware Asset Management (Product Hub) &gt; Configure your product &gt; Configure",
              "steps": [
                "No Product Hub, em <strong>Configure your product</strong>, selecione <strong>Configure</strong>.",
                "Escolha um módulo na Configuration Summary ou selecione <strong>Get started</strong> no card do módulo. Os módulos podem ser feitos em qualquer ordem.",
                "Use o campo <strong>Search configurations</strong> para achar um item específico.",
                "Ao terminar cada item, selecione <strong>Mark as configured</strong> (dá para desfazer depois).",
                "Acompanhe o progresso na seção <strong>Setup status</strong>.",
                "Opcional: selecione <strong>Package and download</strong> para baixar o update set e aplicar em produção."
              ],
              "note": "Tudo o que é feito na console vai automaticamente para um update set (um filho por módulo). Também dá para subir no Product Hub um update set de outra instância para replicar uma configuração pronta.",
              "docUrl": "https://www.servicenow.com/docs/r/it-asset-management/hardware-asset-management/configure-ham-from-console.html"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "Contratos"
          ],
          "kicker": "Hardware Asset Management · versão 16.0.0",
          "title": "HAM integrado ao Contract Management Pro",
          "rows": [
            [
              "O que mudou",
              "O HAM passa a se integrar ao Contract Management Pro para gerir o ciclo de vida dos contratos de hardware: renovações, vencimentos e obrigações. Um fluxo agêntico extrai metadados e obrigações dos documentos de contrato assinados e acompanha os compromissos de forma proativa."
            ],
            [
              "Por que importa",
              "Contratos de leasing, garantia e manutenção de hardware costumam ficar fora do HAM, e isso gera renovações automáticas e custos inesperados."
            ],
            [
              "Requisito",
              "Disponível só com o SKU <strong>Hardware Asset Management Prime</strong>. A extração de metadados e obrigações com IA exige Contract Management Pro Prime e ServiceNow Otto for Contract Management Pro (<code>sn_cm_gen_ai</code>)."
            ]
          ],
          "suggestion": "Comece pelos contratos de leasing e garantia com vencimento nos próximos 12 meses: são os que mais geram custo inesperado. Antes, confirme com o account team se a assinatura é HAM Prime, porque a integração depende dela.",
          "sources": [
            {
              "title": "Hardware Asset Management release notes · Brazil",
              "url": RN + "hardware-asset-management-rn.html",
              "note": "docs oficiais"
            },
            {
              "title": "HAM integration with Contract Management Pro",
              "url": "https://www.servicenow.com/docs/r/it-asset-management/hardware-asset-management/ham-cm-pro-integration.html",
              "note": "docs oficiais"
            }
          ]
        },
        {
          "module": "secops",
          "subs": [
            "IA (Otto)"
          ],
          "kicker": "ServiceNow Otto for HAM · versão 5.1.0",
          "title": "Otto for HAM com suporte ao Gemma e mudança nos modelos do Now LLM",
          "rows": [
            [
              "O que é",
              "O Otto for HAM traz IA agêntica ao HAM: automatiza tarefas repetitivas de sourcing, reduz o tempo de resposta a pedidos de hardware e de reparo e consolida dados do ativo com análises geradas por IA. É instalado pela ServiceNow Store."
            ],
            [
              "O que mudou",
              "A versão 5.1.0 suporta o Gemma. A partir da release de outubro de 2026, o Gemma 4 entra no Now LLM Service. Os modelos antigos continuam disponíveis para skills, agentes e fluxos já publicados, mas não podem ser usados em desenvolvimento ou configuração novos."
            ]
          ],
          "suggestion": "Se o time já criou skills ou agentes com o Otto for HAM, liste quais usam modelos antigos e planeje a revisão. Eles continuam funcionando, mas qualquer ajuste futuro vai exigir os modelos novos.",
          "sources": [
            {
              "title": "ServiceNow Otto for HAM release notes",
              "url": RN + "servicenow-otto-for-ham-rn.html",
              "note": "docs oficiais, atualizado em 30/09/2026"
            }
          ]
        }
      ],
      "notes": "Edição de estreia montada a partir das release notes oficiais da família Brazil. O guia de integrações deste módulo entra numa próxima versão."
    }
  ],
  "events": [
    {
      "date": "2027-05-04",
      "module": "secops",
      "title": "Knowledge 2027 (Las Vegas)",
      "detail": "Conferência anual da ServiceNow, de 4 a 6 de maio de 2027. A chamada de palestrantes incluiu histórias de Asset Management.",
      "url": "https://www.servicenow.com/community/ham-blog/knowledge-2027-call-for-speakers-is-live-closes-oct-30th/ba-p/3605661"
    }
  ]
};
