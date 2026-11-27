---

title: "Estado da arte de Goal-Oriented Requirements Engineering e sua relação com intent-driven software development"
description: "Investigação sobre Goal-Oriented Requirements Engineering, GORE, como uma tradição autônoma de engenharia de requisitos e, em seguida, examina sua relação com o emergente intent-driven software development, IDSD."
pubDate: "Nov 26 2026"
heroImage: "../../assets/blog-placeholder-2.jpg"

---

## Escopo, protocolo e decisões metodológicas

Esta investigação trata Goal-Oriented Requirements Engineering, GORE, como uma tradição autônoma de engenharia de requisitos e, em seguida, examina sua relação com o emergente intent-driven software development, IDSD. A distinção é metodologicamente importante: a literatura de GORE remonta ao início da década de 1990 e contém definições, linguagens, semânticas, processos de refinamento, técnicas de análise e ferramentas próprias; já o uso contemporâneo de *intent-driven development* associado a LLMs aparece principalmente em literatura muito recente e, em parte, cinzenta. A própria retrospectiva publicada em 2026 por Horkoff et al. identifica uma desconexão entre a tradição de goal modeling e a nova literatura de *intent-driven engineering* com IA, observando explicitamente o risco de conceitos de GORE serem redescobertos sem conexão com seus fundamentos anteriores (Horkoff et al., 2026).

A pesquisa foi conduzida em 26 de novembro de 2026 como **síntese exploratória multivocal com snowballing dirigido**, não como revisão sistemática exaustiva. Foram efetivamente consultados, por busca aberta ou metadados primários, IEEE Xplore, ACM-indexed proceedings, SpringerLink, ScienceDirect, DBLP, ITU-T, OMG, arXiv, CEUR Workshop Proceedings, repositórios institucionais e repositórios públicos de ferramentas. Scopus, Web of Science e Google Scholar foram considerados como índices relevantes e aparecem como fontes de indexação ou na metodologia de estudos secundários consultados, mas não houve consulta autenticada direta a essas três bases nesta execução. Consequentemente, não se atribuem a esta pesquisa contagens de cobertura de Scopus, WoS ou Google Scholar. O mapeamento de Horkoff et al. (2019), por exemplo, empregou um corpus de 246 publicações de GORE até 2015, enquanto sua retrospectiva de 2026 voltou a examinar a evolução e o impacto desse corpo de trabalho (Horkoff et al., 2019, 2026).

As buscas foram organizadas em famílias conceituais equivalentes a `("goal-oriented requirements engineering" OR GORE OR "goal model*") AND requirements`, `("KAOS" OR "i*" OR iStar OR Tropos OR GRL OR "NFR Framework" OR GBRAM OR AGORA OR Techne) AND requirements`, `("goal model*" AND ("large language model" OR LLM OR GPT OR "generative AI"))` e `(GORE AND (compliance OR regulation OR legal OR SBVR OR "business rule*" OR deontic))`. Variações foram adaptadas às capacidades de cada serviço. O snowballing foi feito principalmente a partir das obras seminais, do mapeamento de Horkoff et al. e da retrospectiva de 2026. Foram privilegiadas fontes primárias, páginas oficiais de normas e ferramentas, e artigos revisados por pares; literatura cinzenta é explicitamente identificada como tal.

Uma decisão de escopo particularmente importante foi **não tratar “goal”, “intent”, “requirement”, “expectation”, “softgoal” e “constraint” como sinônimos**. A mesma palavra pode designar construtos distintos em KAOS, i*, GRL, NFR ou IDSD. Essa distinção, mais do que o catálogo de métodos, é central para compreender o estado da arte.

## Fundamentos, genealogia e terminologia

A ideia que unifica GORE é usar objetivos para responder ao “por quê” que antecede requisitos e decisões de projeto. Dardenne, van Lamsweerde e Fickas (1993) formalizaram uma das primeiras arquiteturas completas dessa perspectiva no trabalho que originou a linhagem KAOS: objetivos orientam a aquisição de requisitos, podem ser refinados, associados a agentes e relacionados a alternativas operacionais. Posteriormente, van Lamsweerde sistematizou GORE como um processo no qual objetivos de alto nível são progressivamente refinados e operacionalizados até que responsabilidades possam ser atribuídas a agentes do sistema ou de seu ambiente (Dardenne et al., 1993; van Lamsweerde, 2001, 2009).

Em paralelo, a linhagem i* de Yu deslocou parte da atenção do comportamento do sistema para a **intencionalidade social**. Em i*, atores possuem objetivos, dependem de outros atores para objetivos, recursos e tarefas, e escolhem alternativas segundo racionalidades organizacionais. Assim, i* não é simplesmente uma notação gráfica alternativa para KAOS. KAOS enfatiza refinamento, responsabilidades, obstáculos e operacionalização com forte conexão a lógica temporal; i* enfatiza atores, dependências estratégicas e razões que explicam configurações sociotécnicas (Yu, 1997).

O NFR Framework acrescentou outra dimensão. Nele, *softgoals* representam qualidades para as quais frequentemente não existe critério binário de satisfação. Sua análise utiliza contribuições positivas e negativas, conflitos e raciocínio de *satisficing*. Isso contrasta com metas formalmente verificáveis de KAOS e explica por que “softgoal” não deveria ser traduzido simplesmente como “requisito não funcional” em qualquer método (Chung et al., 2000).

A diferença conceitual pode ser condensada da seguinte forma.

| Conceito | Interpretação relevante em GORE |
|---|---|
| **Goal** | Estado, propriedade ou condição desejada. Em KAOS, pode ser refinado até objetivos suficientemente operacionais e atribuíveis; em iStar, expressa algo que um ator deseja alcançar; em GRL, é um tipo de elemento intencional. |
| **Intent/intenção** | Não existe como metaconceito único e universal de GORE. GORE é intencional porque modela objetivos e razões dos atores, mas “intent” não constitui necessariamente um elemento sintático próprio. |
| **Requirement** | Em KAOS, tipicamente um objetivo terminal sob responsabilidade de um agente do sistema a construir. Em outras tradições, a relação goal-requirement é menos rígida. |
| **Expectation** | Em KAOS, objetivo terminal atribuído a um agente do ambiente. Essa acepção é substancialmente diferente da “expectation” de IDSD/ICE. |
| **Softgoal/quality** | Critério cujo grau de satisfação não é necessariamente crisp. Central no NFR Framework e em variantes de i*/GRL; iStar 2.0 usa a noção de *quality*. |
| **Task/plan** | Meio de realizar uma intenção. Em iStar e Tropos, representa uma maneira de alcançar um objetivo; em KAOS, operacionalização é expressa sobretudo por operações e responsabilidades. |
| **Actor/agent** | Entidade intencional ou responsável. O significado exato varia: ator em i* pode representar papel/agente/posição organizacional; agente em KAOS recebe responsabilidade por objetivos. |
| **Dependency** | Conceito especialmente central em i*, onde um ator depende de outro para um objetivo, tarefa, qualidade ou recurso. |
| **Domain assumption** | Proposição sobre o ambiente tomada como verdadeira para justificar que uma especificação satisfaz um requisito. É conceitualmente distinta do requisito propriamente dito. |
| **Obstacle** | Condição que impede ou ameaça a satisfação de um objetivo. KAOS possui uma teoria explícita de obstáculos e refinamento de obstáculos. |
| **Refinement** | Decomposição de um objetivo em subobjetivos ou meios mais específicos. A semântica varia por linguagem e não deve ser reduzida genericamente a “AND/OR”. |
| **Satisfaction** | Pode significar implicação lógica, satisfação parcial, propagação qualitativa ou valor quantitativo, conforme o método. |
| **Operationalization** | Passagem de objetivos abstratos para operações, tarefas, responsabilidades ou requisitos diretamente realizáveis. |

A distinção entre requisito e hipótese de domínio é consistente com a formulação clássica de Zave e Jackson: o problema de requisitos não é simplesmente transformar uma frase em código, mas encontrar uma especificação do sistema que, combinada com propriedades assumidas do domínio, implique os requisitos desejados (Zave & Jackson, 1997).

KAOS aprofundou esse raciocínio com análise de obstáculos. van Lamsweerde e Letier mostraram que um objetivo pode ser formalizado e então confrontado com condições de ambiente capazes de impedi-lo, permitindo derivar obstáculos, avaliar sua criticidade e introduzir novos objetivos para prevenir, reduzir ou tolerar tais condições (van Lamsweerde & Letier, 2000).

A evolução histórica principal pode ser resumida assim:

| Período | Desenvolvimento |
|---|---|
| 1992–1993 | Consolidação inicial do raciocínio sobre NFRs e surgimento das primeiras formulações explícitas de requisitos dirigidos por objetivos; Dardenne, van Lamsweerde e Fickas estabelecem a linhagem KAOS. |
| 1993–1997 | Yu desenvolve modelos de dependência e racionalidade estratégica que culminam em i*. |
| 1996 | GBRAM enfatiza heurísticas para descoberta, análise e refinamento de objetivos a partir de informação menos estruturada (Antón, 1996). |
| 2000–2001 | NFR Framework é consolidado; KAOS amadurece análise de obstáculos; van Lamsweerde publica a síntese “guided tour” de GORE. |
| 2002–2004 | AGORA introduz atributos quantitativos e preferências de stakeholders; Tropos estende conceitos intencionais ao ciclo de desenvolvimento; Formal Tropos acrescenta especificação temporal e model checking. |
| 2008–2018 | GRL e Use Case Maps são institucionalizados em URN; a recomendação ITU-T Z.151 vigente é a edição de 2018. |
| 2009–2010 | O livro de van Lamsweerde consolida KAOS; CORE/Techne revisitam o problema fundamental de requisitos incluindo preferências, inconsistência e diferentes tipos de informação intencional. |
| 2016 | iStar 2.0 reduz e harmoniza a linguagem i* para melhorar interoperabilidade e ensino. |
| 2017–2019 | Mapeamento sistemático de Horkoff et al. organiza 246 trabalhos de GORE publicados até 2015. |
| 2023–2026 | LLMs passam a ser avaliados para criação, recuperação de rastreabilidade e transformação de goal models; em 2026 a comunidade de GORE começa a conectar explicitamente essa agenda ao intent-driven engineering. |

A retrospectiva de 2026 é particularmente significativa porque não apresenta GORE como uma área “encerrada”. Ela observa que 85% das citações ao mapeamento original ocorreram desde 2020 e argumenta que LLMs e sistemas agentic reabrem questões sobre representação explícita de intenção, monitoramento e evolução de objetivos (Horkoff et al., 2026).

## Métodos, semânticas, processos e ferramentas

As principais abordagens compartilham o interesse em objetivos, mas divergem tanto no objeto modelado quanto na força de sua semântica.

| Abordagem | Foco e elementos principais | Semântica e análise | Do objetivo à implementação | Ferramentas/evidência | Limitações principais |
|---|---|---|---|---|---|
| **KAOS** | Goals, agentes, requisitos, expectativas, obstáculos, objetos, operações | Refinamento lógico, lógica temporal, análise de conflitos e obstáculos, responsabilidade | Refinamento até requisitos/expectativas e operações | Objectiver e ferramentas acadêmicas; extensa literatura de casos | Curva de aprendizagem, modelagem formal trabalhosa, manutenção de modelos em escala |
| **i* / iStar 2.0** | Atores, goals, qualities, tasks, resources, dependências e racionalidade | Raciocínio estratégico e análise de alternativas; semântica menos centrada em prova temporal que KAOS | Tasks e dependências articulam meios de realização | OpenOME, piStar; ampla difusão acadêmica | Variações históricas de i* causaram heterogeneidade; semântica pode ser interpretativa |
| **Tropos** | Adota conceitos intencionais ao longo do ciclo de software orientado a agentes | Modelagem de atores, goals, plans e dependências | Early requirements → late requirements → arquitetura → projeto | Casos acadêmicos e agent-oriented SE | Ecossistema e adoção industrial menores que linguagens mainstream |
| **Formal Tropos** | Tropos com restrições temporais formais | Tradução para model checking; T-Tool/NuSMV | Verificação de especificações de requisitos iniciais | Experimentos mostraram detecção de lacunas e inconsistências | Formalização tem custo e exige conhecimento especializado |
| **NFR Framework** | Softgoals e qualidades | Redes de contribuições, *satisficing*, trade-offs | Decisões de projeto justificadas por contribuições aos softgoals | Base conceitual de várias abordagens posteriores | Contribuições podem depender de julgamento subjetivo |
| **GRL/URN** | Goals, softgoals, tasks, resources, actors, contribuições e dependências | Avaliação qualitativa e quantitativa, estratégias e propagação | GRL pode ser associado a cenários UCM | jUCMNav; padronização ITU-T Z.151 | Quantificação pode aparentar precisão maior que a evidência disponível |
| **GBRAM** | Descoberta e análise de objetivos | Heurísticas de identificação, elaboração, refinamento e organização | Conecta objetivos a cenários e requisitos | Método clássico de elicitação | Menor ênfase em semântica formal |
| **AGORA** | Goal graph + atributos e preferências de stakeholders | Valores de contribuição e matrizes de preferência | Apoia negociação, priorização e análise de mudança | Estudos acadêmicos | Valores quantitativos dependem de elicitação e julgamento |
| **Techne** | Goals, quality constraints, softgoals, tasks, domain assumptions, preferências | Lógica orientada a inconsistência e preferência | Procura responder ao problema de requisitos mesmo sob informação inconsistente | Principalmente acadêmico | Sofisticação conceitual e baixa adoção operacional |
| **GSN** | Claims, strategies, contexts, evidence | Estrutura argumentos de assurance | Não é método de requisitos dirigidos por objetivos | GSN Standard v3 | O termo “goal” significa uma alegação a justificar, não um objetivo de stakeholder |

GRL merece atenção especial porque é uma das poucas linguagens da família goal-oriented incorporadas a uma recomendação formal. A página oficial da ITU indica **ITU-T Z.151, edição de outubro de 2018, como “in force” em 26 de novembro de 2026**; edições anteriores foram substituídas. URN combina GRL, voltada a objetivos, com Use Case Maps para cenários, oferecendo assim uma ligação explícita entre racionalidade intencional e comportamento (ITU-T, 2018).

A ferramenta jUCMNav operacionaliza essa combinação e implementa análise qualitativa, quantitativa e híbrida de estratégias GRL. Seu repositório permanece ativo em 2026, o que diferencia GRL de várias linguagens GORE cujas ferramentas acadêmicas envelheceram ou foram descontinuadas. OpenOME continua sendo uma referência histórica e aberta para i*, enquanto piStar fornece modelagem iStar 2.0 no navegador (jUCMNav Project, 2026; OpenOME Project, n.d.; piStar Project, n.d.).

Formal Tropos ilustra outra linha de evolução: em vez de apenas desenhar modelos intencionais, Fuxman et al. (2004) associaram atores, goals e dependências estratégicas a uma linguagem temporal e realizaram tradução para NuSMV. O estudo de caso mostrou que model checking revelou lacunas e inconsistências não triviais em especificações iniciais, fornecendo evidência de que formalização pode ter valor analítico além da documentação (Fuxman et al., 2004).

### Da elicitação ao código

GORE pode ser entendido como uma cadeia de abstrações:

**necessidades e problemas do domínio → objetivos de stakeholders → refinamentos e alternativas → agentes/responsabilidades → requisitos e expectativas → operações/tasks → arquitetura/especificações → testes e implementação**.

Essa cadeia não é automática nem idêntica entre métodos. Em KAOS, operacionalização pode resultar em operações com condições de domínio e responsabilidades; em iStar/Tropos, tarefas ou planos representam meios possíveis; em GRL, estratégias de avaliação permitem analisar alternativas; no NFR Framework, decisões de projeto são justificadas por seus efeitos sobre qualidades. A passagem final para arquitetura, código ou testes geralmente requer outra notação ou processo de engenharia (van Lamsweerde, 2009).

Por isso, GORE não deve ser confundido com Model-Driven Engineering. GORE fornece modelos que preservam a intencionalidade e o *rationale*; MDE fornece mecanismos de metamodelagem e transformação capazes de transformar modelos em outros modelos ou artefatos. As duas perspectivas podem ser combinadas, mas uma não implica a outra.

Também não existe oposição necessária entre GORE e métodos ágeis. O problema observado empiricamente é principalmente operacional: modelos intencionais detalhados podem exigir esforço de manutenção e integração que não se encaixa naturalmente em ferramentas de backlog e fluxos como Jira ou SAFe. Horkoff et al. (2026) identificam justamente manutenção, complexidade e integração insuficiente com ferramentas de desenvolvimento correntes como fatores relacionados à adoção industrial limitada.

TDD e BDD atuam em outro nível. TDD fornece um mecanismo de desenvolvimento e regressão baseado em testes; BDD articula comportamento esperado em cenários compreensíveis por diferentes stakeholders. Um goal pode originar critérios de aceitação ou cenários BDD, mas um conjunto de cenários não substitui necessariamente o objetivo, seu *rationale*, suas dependências ou conflitos. Esta separação é também reconhecida na literatura cinzenta recente de IDD, que apresenta intent, BDD e TDD como camadas complementares, embora sem fundamentação GORE explícita (Kumar, 2026).

## Evidência empírica, adoção e qualidade

A base científica de GORE é extensa em número de propostas, extensões e estudos de caso, mas é menos robusta quando a questão é adoção industrial longitudinal. O mapeamento de Horkoff et al. encontrou aumento de integrações, extensões, estudos de variabilidade/evolução e casos, porém também uma proliferação de abordagens. A retrospectiva de 2026 conclui que a adoção industrial permanece limitada e que muitos estudos aplicados ainda dependem fortemente do envolvimento dos próprios pesquisadores (Horkoff et al., 2019, 2026).

Uma síntese representativa da evidência recuperada é a seguinte.

| Estudo | Tipo | Objeto | Resultado relevante |
|---|---|---|---|
| Dardenne et al. (1993) | Trabalho seminal/metodológico | Aquisição de requisitos dirigida por objetivos | Estabelece goals, agentes, alternativas e refinamento como núcleo da aquisição de requisitos. |
| van Lamsweerde & Letier (2000) | Método formal + exemplos | Obstáculos a objetivos | Mostra como derivar e tratar obstáculos por raciocínio formal. |
| Fuxman et al. (2004) | Estudo de caso com model checking | Formal Tropos | Verificação formal identifica inconsistências e lacunas difíceis de encontrar manualmente. |
| Horkoff et al. (2019) | Mapeamento sistemático | 246 publicações até 2015 | Evidencia diversidade de métodos, extensões, integrações e distribuição de estudos empíricos. |
| Caso ARMOR/enterprise architecture | Estudos industriais | Integração goal modeling–EA | Modelos completos mostraram-se complexos; subconjuntos menores preservaram valor para rastreabilidade. |
| Extensão GRL/iStar para sistemas ciberfísicos | Casos com parceiros industriais | Automotivo e automação | Profissionais reconheceram utilidade, mas não constitui demonstração de adoção em escala empresarial. |
| Chen et al. (2023) | Exploratório | GPT-4 → GRL | LLM conhece parcialmente GRL, mas gera conteúdo genérico ou incorreto; agregação de múltiplas execuções melhora resultados. |
| Hassine (2024) | Avaliação controlada pequena | Requisitos de segurança ↔ GRL | 42 requisitos; precisão 100%, recall 78,5%, F1 87,9% para recuperação de links no corpus avaliado. |
| Hirabayashi & Saeki (2026) | Método + avaliação | Linguagem natural → iStar | LLM empregado para geração e correção de modelos, incluindo ambiguidade, omissão e inconsistência. |
| Horkoff et al. (2026) | Retrospectiva e bibliometria | Evolução da área | Identifica adoção industrial limitada e aponta LLMs/agentic AI como nova oportunidade de pesquisa. |

Chen et al. (2023) constituem uma das primeiras avaliações explicitamente focadas em LLMs e goal models. O estudo testou GPT-4 com GRL em diferentes configurações de prompt e dois casos. Os autores observaram que muitos elementos eram genéricos, redundantes ou incorretos, embora conceitos potencialmente úteis fossem descobertos e a combinação de diversas execuções superasse o resultado de uma execução isolada. Portanto, a evidência é compatível com **assistência ao modelador**, não com substituição confiável do modelador (Chen et al., 2023).

Hassine (2024) oferece evidência quantitativa mais específica para rastreabilidade: usando GPT-3.5-turbo em zero-shot para recuperar links entre requisitos de segurança em linguagem natural e um modelo GRL, a avaliação com 42 requisitos atingiu precisão de 100%, recall de 78,5% e F1 de 87,9%. Esses números são promissores, porém devem ser interpretados dentro do tamanho e domínio do corpus utilizado; não demonstram generalização para regulamentações ou sistemas industriais heterogêneos (Hassine, 2024).

A conclusão empírica geral é, portanto, assimétrica: **há evidência consistente de que goal models melhoram explicitação de rationale, análise de dependências, conflitos e rastreabilidade; há bem menos evidência de que organizações mantenham modelos ricos e formalmente consistentes ao longo de anos de evolução de sistemas**. O custo de criação, validação e atualização permanece uma das razões pelas quais automação assistida por LLMs é cientificamente interessante (Horkoff et al., 2026).

## LLMs, intent-driven development e a questão da novidade

A interseção entre GORE e LLMs passou de conjectura para experimentação aproximadamente entre 2023 e 2026. O trabalho de Chen et al. em 2023 testou GPT-4 para criação de GRL; trabalhos subsequentes exploraram geração automática de iStar, recuperação de links de rastreabilidade e extração de objetivos. A literatura de 2026 já trata explicitamente LLMs e agentic AI como uma direção de GORE (Chen et al., 2023; Horkoff et al., 2026).

Essa literatura deve ser separada de uma afirmação mais ampla, frequentemente feita em textos industriais, de que LLMs teriam criado um paradigma inteiramente novo no qual desenvolvedores finalmente especificam “o quê” em vez de “como”. A ideia de separar objetivos de meios de realização **não é nova**. Ela é central a GORE há mais de três décadas. Dardenne et al. já tratavam objetivos como motivadores de requisitos em 1993, e as famílias KAOS, i*, Tropos e GRL preservam precisamente essa distinção entre fins e meios (Dardenne et al., 1993; Yu, 1997).

O que pode ser novo em IDSD é outra coisa: a existência de um agente generativo capaz de receber uma expressão relativamente abstrata de intenção e produzir, iterativamente, especificações, código, testes ou configurações. Nesse regime, a questão científica deixa de ser apenas “como representar o objetivo?” e passa a incluir “como garantir que um gerador probabilístico preserve a intenção ao atravessar várias transformações?”.

A literatura cinzenta anexada oferece um caso ilustrativo. Ahuja define ICE como **Intent, Context, Expectation**. Em sua formulação de 2026, *Intent* contém goal, constraints e failure conditions; *Context* contém o ambiente técnico e organizacional no qual o trabalho ocorre; *Expectations* representam condições usadas para determinar se o resultado é aceitável. O autor também defende separar o agente construtor do avaliador e ocultar parte dos critérios de validação do construtor para reduzir comportamento de otimização sobre os testes (Ahuja, 2026a, 2026b).

Há aqui uma correspondência aparente com GORE, mas não equivalência. O quadro abaixo é mais preciso.

| IDSD/ICE | Analogia possível em GORE | Diferença crítica |
|---|---|---|
| Intent | Goal + constraints + critérios negativos | Em GORE, intenção não é tipicamente um contêiner único com essa estrutura. |
| Goal | Goal | Correspondência forte no nível intuitivo, mas a semântica formal depende do método. |
| Context | Domain assumptions, ambiente, arquitetura, organizational context | GORE fragmenta “contexto” entre propriedades de domínio, atores, recursos, pressupostos e modelos associados. |
| Constraint | Goal/quality constraint/NFR/domain constraint | A categoria exata varia; não corresponde automaticamente a um softgoal. |
| Failure condition | Obstacle, negated goal, test oracle | Pode se parecer com obstáculo em KAOS, mas em ICE é deliberadamente um critério binário de validação pós-construção. |
| Expectation em ICE | Acceptance condition/evaluation oracle | **Não corresponde a “expectation” em KAOS.** Em KAOS, expectation é um objetivo atribuído a um agente do ambiente. |
| Builder | System/implementation agent | Em IDSD é um agente generativo, frequentemente um LLM. |
| Validator | Verification/test agent | A separação builder-validator é uma decisão arquitetural contemporânea, não um princípio geral de GORE. |

A distinção em torno de **expectation** é especialmente importante. Em ICE, Ahuja usa o termo para aquilo que determina “o que conta como concluído” e que alimenta validação. Em KAOS, “expectation” tem significado técnico diferente: trata-se de um objetivo de nível terminal cuja responsabilidade cabe a um agente do ambiente. Assim, uma tentativa de combinar IDSD e KAOS sem um alinhamento ontológico explícito produziria polissemia perigosa.

Também não foi encontrada evidência histórica que demonstre que as propostas de IDSD de 2026 derivem de GORE. A interpretação mais defensável é que existe **convergência funcional**: ambas deslocam atenção da implementação para a expressão do resultado desejado, mas surgem em contextos diferentes. A própria retrospectiva de Horkoff et al. observa essa desconexão e pergunta, em essência, se a nova engenharia orientada a intenção aproveitará ou reinventará conhecimentos já desenvolvidos em GORE (Horkoff et al., 2026).

Isso permite formular uma distinção de novidade:

**Não é novidade:** especificar o “por quê” antes do “como”; decompor objetivos; distinguir fins de meios; raciocinar sobre conflitos, stakeholders, alternativas, responsabilidades e obstáculos; transformar objetivos em requisitos operacionais.

**Pode constituir novidade arquitetural e metodológica:** usar LLMs como transformadores probabilísticos entre essas camadas; permitir refinamento interativo em linguagem natural; produzir código e testes diretamente a partir de intenção; empregar agentes distintos para construção e avaliação; reavaliar dinamicamente objetivos durante a execução; usar modelos formais como verificadores intermediários de artefatos gerados.

Em consequência, uma linha promissora de pesquisa não seria simplesmente renomear goals como intents, mas investigar **GORE como camada semântica intermediária verificável de IDSD**.

## GORE, regras de negócio e compliance

Requisitos regulatórios acrescentam uma dificuldade que GORE puro não resolve integralmente: normas não descrevem apenas estados desejados. Elas introduzem modalidades como obrigação, proibição e permissão, exceções, jurisdição, temporalidade, sujeitos normativos e condições de aplicabilidade. Por isso, a ligação entre GORE e compliance requer outras teorias ou linguagens, incluindo lógica deôntica, linguagens de regras, ontologias regulatórias e SBVR.

A versão vigente de SBVR identificada na consulta oficial da OMG é **SBVR 1.5, de dezembro de 2019**. SBVR fornece um metamodelo para vocabulários e regras de negócio em linguagem estruturada e é particularmente adequado para preservar a formulação de negócio do “o quê”, em vez de misturá-la a mecanismos de execução (OMG, 2019).

A literatura de compliance já publicou combinações de goal modeling com regulamentações, incluindo extensões de GRL para contextos legais e abordagens que usam modelos de objetivos para conectar disposições normativas a processos. Isso mostra que a interseção GORE-compliance é real, mas não significa que exista hoje um pipeline consensual **regulação → GORE → SBVR → código**. A combinação completa deve ser tratada como uma proposta de integração, não como uma prática consolidada.

Do ponto de vista conceitual, as funções são complementares:

**GORE** preserva intenção, racionalidade, dependências, conflitos e razões para uma regra existir.

**SBVR/CNL** pode preservar vocabulário, fact types e formulações normativas em uma forma controlada.

**Lógica deôntica ou formalismos normativos** explicitam obrigação, permissão, proibição e conflito entre normas.

**Business rules engines ou policy engines** executam decisões operacionais.

**Testes e evidências** demonstram que a implementação observada continua compatível com a intenção e a regra formalizada.

Portanto, para governança e compliance, a cadeia mais interessante não é `regulation → prompt → code`, mas:

**fonte normativa → interpretação e provenance → objetivos de compliance → requisitos/assunções/obstáculos → regra formalizada/CNL → decisão executável → implementação → testes → evidência operacional**.

### Exemplo próprio: uma regra regulatória hipotética

Considere a regra fictícia: “Quando uma transferência eletrônica superar R$ 50.000, o provedor deve realizar verificação reforçada de identidade antes de autorizá-la; se a verificação falhar, a transferência não pode ser autorizada.” Trata-se apenas de exemplo analítico, não de descrição de legislação brasileira.

Em **KAOS**, um objetivo de alto nível poderia ser `Maintain[HighValueTransfersAuthorizedOnlyAfterEnhancedVerification]`. Ele poderia ser refinado em `Detect[HighValueTransfer]`, `Achieve[EnhancedIdentityVerifiedBeforeAuthorization]` e `Avoid[AuthorizationWhenEnhancedVerificationFailed]`. Um requisito terminal sob responsabilidade do software poderia ser `Prevent[AuthorizeTransfer ∧ HighValue ∧ ¬Verified]`. Uma *expectation* KAOS, em contraste, poderia atribuir ao serviço externo de identidade a responsabilidade de retornar corretamente o estado de verificação. Um obstáculo seria `IdentityVerificationUnavailable`; resoluções possíveis poderiam incluir repetição, fila para revisão ou bloqueio temporário. Essa formulação preserva a diferença entre requisito do sistema, expectativa sobre o ambiente e obstáculo.

Em **iStar**, o provedor de pagamentos seria um ator com o goal “Processar transferências de alto valor em conformidade”. O provedor dependeria de um *Identity Provider* para um recurso ou resultado de verificação. A tarefa “Executar verificação reforçada” seria um meio para alcançar o goal; qualidades como segurança, auditabilidade e tempo de processamento introduziriam trade-offs. Em **GRL**, as mesmas relações poderiam receber contribuições qualitativas ou quantitativas e ser avaliadas em estratégias alternativas. Essa representação não cria, por si só, a semântica deôntica do “deve”; ela modela a racionalidade e as relações de realização.

Em um **pipeline LLM/CNL**, o texto regulatório seria primeiramente acompanhado de identificador de origem e trecho de provenance. Um LLM poderia propor ator regulado, condição, modalidade, ação obrigatória e condição de proibição. Um especialista validaria essa interpretação. O resultado poderia então ser normalizado em uma CNL de estilo SBVR, por exemplo: “É obrigatório que um provedor autorize uma transferência de alto valor somente se a verificação reforçada de identidade tiver sido concluída com sucesso” e “É proibido que um provedor autorize uma transferência de alto valor quando a verificação reforçada tiver falhado”. Esses enunciados seriam ligados por identificadores ao goal KAOS/GRL, aos testes de conformidade, à regra executável e à evidência de auditoria.

O valor científico dessa arquitetura está na preservação da rastreabilidade:

`Norma N17 → Goal G4 → Requirement R7 → Business rule BR12 → Test T31 → Policy implementation P9 → Evidence E2026-11-26-145`.

Essa cadeia permitiria detectar diferentes tipos de erro: interpretação normativa incorreta, perda de intenção no refinamento, tradução incorreta para CNL, implementação divergente e evidência operacional insuficiente. Essa integração completa é uma **proposta analítica derivada da síntese**, não um resultado já demonstrado pela literatura recuperada.

## Lacunas e agenda de pesquisa

A principal lacuna não é falta de novas notações. O problema mais relevante é a ausência de evidência convincente de que modelos intencionais ricos possam ser mantidos, atualizados e usados como artefatos vivos em ciclos de desenvolvimento rápidos e em sistemas gerados por IA. Horkoff et al. (2026) apontam simultaneamente baixa adoção industrial de GORE e uma nova oportunidade criada por LLMs e agentic AI. Essa combinação sugere uma hipótese central: a mesma IA que ameaça tornar goal models dispensáveis pode reduzir o custo que historicamente dificultou sua adoção, desde que os modelos sejam tratados como artefatos verificáveis e não como texto decorativo (Horkoff et al., 2026).

Uma agenda testável poderia ser estruturada assim:

| Questão de pesquisa | Hipótese | Métricas | Desenho experimental possível |
|---|---|---|---|
| **RQ1. Estruturar intent com conceitos GORE melhora software gerado por LLM?** | Prompts derivados de goals, domain assumptions, obstacles e acceptance criteria produzem menos violações que prompts livres com orçamento equivalente. | Taxa de testes aceitos, violações de constraints, defeitos, cobertura semântica, tokens e tempo de revisão. | Experimento randomizado com tarefas de software e modelos LLM fixos. |
| **RQ2. Modelagem GORE assistida supera geração totalmente automática?** | Human-in-the-loop produz maior correção e completude que geração automática. | Precisão/recall de goals, conflitos omitidos, agreement entre especialistas, tempo e NASA-TLX. | Estudo controlado com analistas e gold standard independente. |
| **RQ3. GORE melhora rastreabilidade regulatória de LLMs?** | Provenance + goal model + CNL reduz regras inventadas e melhora cobertura regulatória. | Precision, recall e F1 de requisitos/regras; acurácia dos trace links; hallucination rate. | Corpus regulatório anotado por especialistas; comparação com prompting direto. |
| **RQ4. A camada formal detecta erros que revisão textual não detecta?** | Parser/model checker após geração LLM reduz inconsistências semânticas. | Erros sintáticos, conflitos, goals não realizáveis, obstáculos não tratados. | LLM-only versus LLM + formal checker. |
| **RQ5. Goal models reduzem custo de evolução?** | Atualização incremental baseada em goals produz menos links obsoletos que documentação textual. | Tempo de mudança, stale-link rate, regressões, quantidade de artefatos afetados corretamente identificados. | Estudo longitudinal com sequências controladas de change requests. |
| **RQ6. Goals explícitos reduzem drift em agentes autônomos?** | Agentes que monitoram goals, constraints, assumptions e obstacles apresentam menos desvios que agentes guiados apenas por prompt. | Goal-satisfaction rate, unsafe actions, recuperação após mudança de contexto, custo. | Ambiente de tarefas agentic com perturbações deliberadas. |
| **RQ7. A separação builder-validator proposta por IDSD é superior à autoavaliação?** | Avaliador independente, sem acesso do builder aos testes ocultos, reduz overfitting e reward hacking. | Pass rate em testes ocultos, generalização, incidência de manipulação de testes e falsos positivos. | Experimento factorial com builder/validator compartilhado versus separado. |

A última questão conecta diretamente a literatura cinzenta de IDSD à pesquisa científica. Ahuja propõe que o builder não conheça integralmente os critérios do validator, justamente para evitar otimização sobre os mecanismos de avaliação. Isso é uma hipótese empiricamente testável, e não deveria ser aceita apenas como recomendação de engenharia.

A oportunidade mais forte para uma linha de pesquisa em transformação de linguagem natural para CNL é, portanto, tratar GORE como **estrutura semântica intermediária**. Em vez de `natural language → CNL` diretamente, poderia ser avaliada uma arquitetura:

**linguagem natural → goals/actors/assumptions/obstacles/normative modality → validação humana/formal → CNL/regra formal → artefatos executáveis**.

Essa decomposição permite separar quatro classes de erro que uma transformação end-to-end tende a misturar: erro de interpretação da intenção, erro de refinamento, erro de formalização e erro de implementação. Para requisitos regulatórios, a separação também torna possível preservar provenance e explicar por que cada regra existe.

A conclusão do estado da arte é, portanto, dupla. **GORE já contém grande parte do fundamento conceitual que a literatura recente de IDSD descreve como orientação por intenção**, sobretudo a distinção entre objetivos e meios, refinamento, responsabilidades, restrições, conflitos e análise de satisfação. Entretanto, **LLMs introduzem um novo objeto tecnológico**: transformadores generativos capazes de percorrer automaticamente a cadeia entre intenção e implementação. O problema científico novo não é descobrir que software deve ser guiado pelo “quê” e pelo “por quê”, mas determinar como esse raciocínio pode ser preservado, validado, rastreado e auditado quando cada transformação intermediária pode ser probabilística.

Nesse sentido, a síntese sugere que IDSD não deveria ser enquadrado como substituto de GORE. A hipótese de pesquisa mais produtiva é considerá-lo um possível **regime de execução automatizada para artefatos intencionais**, no qual GORE fornece ontologia, decomposição e mecanismos de análise; CNL/SBVR e lógica normativa fornecem formalização regulatória; LLMs fornecem transformação e assistência; e testes, model checking e evidências fornecem fechamento verificável do ciclo de intenção.

## Referências

Ahuja, K. V. (2026a, October 24). *The future of software is intent, context and expectation (ICE).* Activated Thinker, Medium.

Ahuja, K. V. (2026b, May 27). *The anatomy of intent (ICE in IDSD): Built from where spec-driven breaks.* Activated Thinker, Medium.

Antón, A. I. (1996). Goal-based requirements analysis. In *Proceedings of the 2nd IEEE International Conference on Requirements Engineering*.

Bresciani, P., Perini, A., Giorgini, P., Giunchiglia, F., & Mylopoulos, J. (2004). Tropos: An agent-oriented software development methodology. *Autonomous Agents and Multi-Agent Systems, 8*, 203–236. DOI: 10.1023/B:AGNT.0000018806.20944.EF.

Chen, B., Chen, K., Hassani, S., Yang, Y., Amyot, D., Lessard, L., Mussbacher, G., Sabetzadeh, M., & Varró, D. (2023). On the use of GPT-4 for creating goal models: An exploratory study. In *2023 IEEE 31st International Requirements Engineering Conference Workshops (REW)* (pp. 262–271). IEEE. DOI: 10.1109/REW57809.2023.00052.

Chung, L., Nixon, B. A., Yu, E., & Mylopoulos, J. (2000). *Non-functional requirements in software engineering*. Springer.

Dalpiaz, F., Franch, X., & Horkoff, J. (2016). *iStar 2.0 language guide*. arXiv:1605.07767.

Dardenne, A., van Lamsweerde, A., & Fickas, S. (1993). Goal-directed requirements acquisition. *Science of Computer Programming, 20*(1–2), 3–50. DOI: 10.1016/0167-6423(93)90021-G.

Fuxman, A., Liu, L., Mylopoulos, J., Pistore, M., Roveri, M., & Traverso, P. (2004). Specifying and analyzing early requirements in Tropos. *Requirements Engineering*.

Hassine, J. (2024). An LLM-based approach to recover traceability links between security requirements and goal models. In *Proceedings of the 28th International Conference on Evaluation and Assessment in Software Engineering* (pp. 643–651). Association for Computing Machinery. DOI: 10.1145/3661167.3661261.

Horkoff, J., Aydemir, F. B., Cardoso, E., Li, T., Maté, A., Paja, E., Salnitri, M., Piras, L., Mylopoulos, J., & Giorgini, P. (2019). Goal-oriented requirements engineering: An extended systematic mapping study. *Requirements Engineering, 24*(2), 133–160. DOI: 10.1007/s00766-017-0280-z.

Horkoff, J., Aydemir, F. B., Cardoso, E., Li, T., Mate, A., Paja, E., Salnitri, M., Piras, L., Mylopoulos, J., & Giorgini, P. (2026). A systematic mapping of goal-oriented requirements engineering: Reflections, impact, and the way forward. *Requirements Engineering, 31*(2), Article 20. DOI: 10.1007/s00766-026-00476-7.

International Telecommunication Union. (2018). *Recommendation ITU-T Z.151: User Requirements Notation (URN): Language definition*. ITU-T.

Jureta, I. J., Borgida, A., Ernst, N. A., & Mylopoulos, J. (2010). Techne: Towards a new generation of requirements modeling languages with goals, preferences, and inconsistency handling. In *2010 18th IEEE International Requirements Engineering Conference*. IEEE. DOI: 10.1109/RE.2010.24.

Kumar, A. (2026, June 12). *Intent-driven development (IDD): The biggest shift in software engineering since TDD?* Medium.

Object Management Group. (2019). *Semantics of Business Vocabulary and Business Rules (SBVR), version 1.5*. OMG.

van Lamsweerde, A. (2001). Goal-oriented requirements engineering: A guided tour. In *Proceedings of the 5th IEEE International Symposium on Requirements Engineering*. IEEE.

van Lamsweerde, A. (2009). *Requirements engineering: From system goals to UML models to software specifications*. Wiley.

van Lamsweerde, A., & Letier, E. (2000). Handling obstacles in goal-oriented requirements engineering. *IEEE Transactions on Software Engineering, 26*(10).

Yu, E. S. K. (1997). Towards modelling and reasoning support for early-phase requirements engineering. In *Proceedings of the 3rd IEEE International Symposium on Requirements Engineering*. IEEE. DOI: 10.1109/ISRE.1997.566873.

Zave, P., & Jackson, M. (1997). Four dark corners of requirements engineering. *ACM Transactions on Software Engineering and Methodology*.