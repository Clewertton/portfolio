/* =====================================================================
   📝 DADOS DO PORTFÓLIO — EDITE AQUI
   =====================================================================
   Este é o ÚNICO arquivo que você precisa mexer para atualizar o
   conteúdo do site. O HTML e o JavaScript (script.js) leem estes dados
   e montam as seções sozinhos.

   REGRAS GERAIS
   • Textos ficam entre aspas: "assim".
   • Cada item de uma lista fica entre chaves { ... } e é separado do
     próximo por VÍRGULA.
   • Para adicionar um item novo: copie um bloco { ... } existente,
     cole logo abaixo, troque os textos e não esqueça a vírgula.
   • Para remover: apague o bloco { ... } inteiro (e a vírgula dele).
   • Campo que você não quer usar: deixe vazio "" — ele some do site.
   • Lista vazia [] → a seção inteira some do site e do menu.
   • Ícones: use nomes do Font Awesome 6 (https://fontawesome.com/icons),
     por exemplo "fa-solid fa-shield-halved" ou "fa-brands fa-python".
   • Imagens: coloque o arquivo na pasta img/ (ex.: img/projetos/ritmo.webp)
     e escreva o caminho no campo "imagem". Prefira .webp ou .jpg com
     até ~1200 px de largura para o site carregar rápido.

   Depois de salvar, é só recarregar o index.html no navegador.
   ===================================================================== */

const PORTFOLIO = {

  /* -------------------------------------------------------------------
     1) PERFIL — aparece no topo (hero), no "Sobre" e no rodapé
     ------------------------------------------------------------------- */
  perfil: {
    nome: "Clewerton de Souza Santos",
    nomeCurto: "Clewerton",            // usado na saudação "Olá, eu sou ..."
    marca: "Clever",                   // logo do cabeçalho → "Clever.TI"
    marcaDestaque: ".TI",

    // Frases que aparecem sendo "digitadas" no topo, uma depois da outra.
    // Adicione ou remova à vontade.
    cargos: [
      "Assistente de TI na Conab",
      "Estudante de Sistemas de Informação",
      "IA aplicada à Segurança",
      "DevSecOps & Programação Segura",
    ],

    // Resumo curto do topo (1 ou 2 frases).
    resumo:
      "Estudante de Sistemas de Informação (UEA) e de Defesa Cibernética (FMF), " +
      "atuando como Assistente de TI na Companhia Nacional de Abastecimento (Conab). " +
      "Meu foco é a interseção entre Inteligência Artificial e Segurança da Informação.",

    // Versão em inglês do resumo (deixe "" para esconder).
    resumoIngles:
      "Information Systems and Cyber Defense student, IT Assistant at Conab (Brazil), " +
      "focused on AI applied to cybersecurity, secure coding and DevSecOps.",

    // Texto longo da seção "Sobre mim". Cada item da lista vira um parágrafo.
    sobre: [
      "Sou técnico em Informática para Internet pelo Instituto Federal do Amazonas (IFAM, 2024) " +
      "e hoje curso Sistemas de Informação na Universidade do Estado do Amazonas (UEA) e Defesa " +
      "Cibernética no Centro Universitário Martha Falcão (FMF). Desde 2026 sou servidor público da " +
      "Companhia Nacional de Abastecimento (Conab), onde atuo como Assistente de Tecnologia da Informação.",

      "Minha primeira experiência com pesquisa foi como bolsista de Iniciação Científica Júnior " +
      "(PIBIC-Jr) no IFAM Campus Coari, mapeando os resíduos eletrônicos da instituição — trabalho " +
      "que virou artigo publicado na Revista IGAPÓ. Na UEA, participo do programa PRÓ-INOVALAB, " +
      "tratando dados e construindo indicadores para a gestão da qualidade acadêmica.",

      "Meu principal interesse está em Aprendizado de Máquina e Modelos de Linguagem de Grande Porte " +
      "(LLMs) aplicados à segurança cibernética: usar IA para encontrar falhas em código antes que " +
      "elas cheguem à produção.",
    ],

    // Fotos (veja a pasta img/perfil/). A foto do topo funciona melhor
    // com fundo transparente (.png ou .webp).
    fotoTopo: "img/perfil/foto-hero.webp",
    fotoSobre: "img/perfil/foto-sobre.webp",

    // Arquivo do botão "Baixar currículo". Troque o PDF em docs/ quando
    // atualizar seu currículo (mantenha o mesmo nome ou altere aqui).
    curriculoPdf: "docs/curriculo-clewerton.pdf",
  },

  /* -------------------------------------------------------------------
     2) CONTATO E REDES — itens vazios "" não aparecem
     ------------------------------------------------------------------- */
  contato: {
    email: "cdss.snf25@uea.edu.br",               // e-mail que aparece no site
    whatsapp: "5597991883942",                   // só números, com 55 + DDD (o link wa.me usa isso)
    whatsappExibicao: "(97) 99188-3942",         // como o número aparece escrito
    localizacao: "Manaus, AM — Brasil",
    lattes: "http://lattes.cnpq.br/3433740664876690",
    github: "https://github.com/Clewertton",
    linkedin: "https://www.linkedin.com/in/clewerton-souza-288543295",
    instagram: "",                               // opcional
  },

  /* -------------------------------------------------------------------
     3) NÚMEROS EM DESTAQUE (faixa logo abaixo do topo)
     ------------------------------------------------------------------- */
  destaques: [
    { numero: "2",  texto: "graduações em andamento" },
    { numero: "1",  texto: "artigo publicado" },
    { numero: "6",  texto: "projetos de pesquisa e desenvolvimento" },
    { numero: "6",  texto: "eventos e feiras" },
  ],

  /* -------------------------------------------------------------------
     4) ÁREAS DE INTERESSE / O QUE EU FAÇO (cards com ícone)
     ------------------------------------------------------------------- */
  areas: [
    {
      icone: "fa-solid fa-brain",
      titulo: "IA & Machine Learning",
      descricao: "Aprendizado de máquina e LLMs aplicados a problemas reais de segurança.",
    },
    {
      icone: "fa-solid fa-shield-halved",
      titulo: "Segurança da Informação",
      descricao: "Defesa cibernética, OWASP Top 10 e análise de vulnerabilidades em código.",
    },
    {
      icone: "fa-solid fa-infinity",
      titulo: "DevSecOps",
      descricao: "Segurança integrada ao ciclo de desenvolvimento, do commit ao deploy.",
    },
    {
      icone: "fa-solid fa-code",
      titulo: "Engenharia de Software",
      descricao: "Modelagem UML, casos de uso, POO e desenvolvimento web.",
    },
    {
      icone: "fa-solid fa-chart-column",
      titulo: "Análise de Dados",
      descricao: "Tratamento de dados, estatística e indicadores para tomada de decisão.",
    },
    {
      icone: "fa-solid fa-microscope",
      titulo: "Pesquisa Científica",
      descricao: "Iniciação científica, produção bibliográfica e propostas de pesquisa.",
    },
  ],

  /* -------------------------------------------------------------------
     5) HABILIDADES TÉCNICAS (etiquetas agrupadas)
        Adicione grupos novos ou tecnologias dentro de "itens".
     ------------------------------------------------------------------- */
  habilidades: [
    { grupo: "Linguagens",        itens: ["C", "Python", "JavaScript", "PHP", "Rust", "SQL", "HTML", "CSS"] },
    { grupo: "Web & Frameworks",  itens: ["Vue.js", "Vite", "PWA", "FastAPI", "Flask"] },
    { grupo: "Modelagem & Dados", itens: ["UML (Astah)", "Modelagem ER / Relacional", "Estruturas de Dados", "Análise de dados"] },
    { grupo: "Segurança & IA",    itens: ["OWASP Top 10", "LLMs", "Machine Learning", "NLP", "scikit-learn", "Revisão segura de código"] },
    { grupo: "Redes & Sistemas",  itens: ["Sockets TCP", "Multithreading", "Linux", "Windows"] },
    { grupo: "Ferramentas",       itens: ["Git", "GitHub", "VS Code", "Make", "Streamlit"] },
  ],

  /* -------------------------------------------------------------------
     6) EXPERIÊNCIA PROFISSIONAL E ACADÊMICA (linha do tempo)
     ------------------------------------------------------------------- */
  experiencias: [
    {
      periodo: "2026 — atual",
      cargo: "Assistente de Tecnologia da Informação",
      local: "Companhia Nacional de Abastecimento (Conab) · Manaus, AM",
      descricao: "Servidor público concursado, 40 h semanais.",
    },
    {
      periodo: "2026 — atual",
      cargo: "Integrante do PRÓ-INOVALAB",
      local: "Escola Superior de Tecnologia — UEA",
      descricao:
        "Apoio à Coordenação de Qualidade: documentos normativos, relatórios técnicos, " +
        "tratamento e consolidação de dados estatísticos, gráficos e indicadores para a gestão acadêmica.",
    },
    {
      periodo: "2023 — 2024",
      cargo: "Bolsista de Iniciação Científica (PIBIC-Jr)",
      local: "IFAM — Campus Coari",
      descricao:
        "Pesquisa sobre resíduos sólidos de TI (e-lixo): categorização, pesagem e classificação " +
        "do estado de conservação dos equipamentos, com análise de correlação.",
    },
  ],

  /* -------------------------------------------------------------------
     7) FORMAÇÃO ACADÊMICA (linha do tempo)
     ------------------------------------------------------------------- */
  formacao: [
    {
      periodo: "2026 — em andamento",
      curso: "Graduação em Defesa Cibernética",
      instituicao: "Centro Universitário Martha Falcão Wyden (FMF)",
      descricao: "",
    },
    {
      periodo: "2025 — em andamento",
      curso: "Bacharelado em Sistemas de Informação",
      instituicao: "Universidade do Estado do Amazonas (UEA)",
      descricao: "",
    },
    {
      periodo: "2022 — 2024",
      curso: "Técnico em Informática para Internet (integrado ao Ensino Médio)",
      instituicao: "Instituto Federal do Amazonas (IFAM) — Campus Coari",
      descricao: "",
    },
  ],

  /* -------------------------------------------------------------------
     8) PROJETOS
        • status: "Concluído", "Em andamento" ou "Em elaboração"
        • categoria: usada pelos botões de filtro (crie as que quiser)
        • imagem: caminho em img/projetos/ — deixe "" e o card mostra o
          ícone no lugar da foto
        • links: deixe "" para esconder o botão
     ------------------------------------------------------------------- */
  projetos: [
    {
      titulo: "Cliente-Servidor FTP",
      categoria: "Desenvolvimento",
      status: "Concluído",
      ano: "2026",
      icone: "fa-solid fa-network-wired",
      imagem: "",
      descricao:
        "Servidor FTP concorrente (2 a 10 sessões) e cliente multithread sobre TCP, em modo ativo, " +
        "com protocolo próprio. Roda em Windows, Linux e macOS e passa em 16 testes automatizados " +
        "(também com ASan, UBSan e TSan). Feito em dupla para Redes de Computadores.",
      tecnologias: ["C", "Sockets TCP", "Multithreading", "Python (testes)"],
      repositorio: "https://github.com/Clewertton/redes-cliente-servidor",
      demo: "",
    },
    {
      titulo: "Bug Classifier NLP",
      categoria: "IA & Dados",
      status: "Em andamento",
      ano: "2026",
      icone: "fa-solid fa-bug",
      imagem: "",
      descricao:
        "Classifica relatos de bugs e prevê a severidade a partir do texto, para agilizar a triagem de QA. " +
        "Pipeline TF-IDF + Naive Bayes e um portal em Streamlit para registrar novos bugs.",
      tecnologias: ["Python", "scikit-learn", "NLP", "Streamlit", "pandas"],
      repositorio: "https://github.com/Clewertton/bug-classifier-nlp",
      demo: "",
    },
    {
      titulo: "DevSecOps Orientado a IA",
      categoria: "Pesquisa",
      status: "Em elaboração",
      ano: "2026/2027",
      icone: "fa-solid fa-user-shield",
      imagem: "",
      descricao:
        "Proposta de pesquisa (PAIC 2027) que compara GPT-4, Gemini e Claude como revisores " +
        "de código Python (FastAPI/Flask) na detecção de falhas furtivas do OWASP Top 10, " +
        "avaliados por precisão, recall e F1-score.",
      tecnologias: ["Python", "LLMs", "OWASP", "DevSecOps"],
      repositorio: "",
      demo: "",
    },
    {
      titulo: "Algoritmos e Estruturas de Dados II",
      categoria: "Desenvolvimento",
      status: "Concluído",
      ano: "2026",
      icone: "fa-solid fa-layer-group",
      imagem: "",
      descricao:
        "Avaliação empírica de algoritmos de ordenação (resultados em CSV e relatório) e fila de prioridades " +
        "com heap de máxima para a fila virtual de um restaurante: código modular, Makefile e 44 testes automáticos.",
      tecnologias: ["C", "Heap", "Ordenação", "Makefile"],
      repositorio: "https://github.com/Clewertton/aed2",
      demo: "",
    },
    {
      titulo: "Ritmo — PWA de hábitos",
      categoria: "Desenvolvimento",
      status: "Em andamento",
      ano: "2026",
      icone: "fa-solid fa-heart-pulse",
      imagem: "",
      descricao:
        "Aplicativo web progressivo para acompanhar metas, atividades, sono, alimentação e humor, " +
        "construído a partir de casos de uso modelados em UML no Astah.",
      tecnologias: ["Vue.js", "Vite", "PWA", "UML"],
      repositorio: "",
      demo: "",
    },
    {
      titulo: "Resíduos Sólidos de TI no IFAM Coari",
      categoria: "Pesquisa",
      status: "Concluído",
      ano: "2023–2024",
      icone: "fa-solid fa-recycle",
      imagem: "",
      descricao:
        "Projeto de iniciação científica que identificou e avaliou o e-lixo do campus: categorização " +
        "dos equipamentos, medição de massa, estado de conservação e correlação entre categoria e estado.",
      tecnologias: ["Pesquisa", "Análise de dados", "Estatística"],
      repositorio: "",
      demo: "",
    },

    /* ⬇️ MODELO para um projeto novo — copie, descomente e preencha:
    {
      titulo: "Nome do projeto",
      categoria: "Desenvolvimento",
      status: "Concluído",
      ano: "2027",
      icone: "fa-solid fa-code",
      imagem: "img/projetos/nome-do-projeto.webp",
      descricao: "O que o projeto faz, qual problema resolve e o seu papel nele.",
      tecnologias: ["Tecnologia 1", "Tecnologia 2"],
      repositorio: "https://github.com/seu-usuario/projeto",
      demo: "https://link-do-projeto-no-ar.com",
    },
    */
  ],

  /* -------------------------------------------------------------------
     9) PUBLICAÇÕES (artigos, resumos, capítulos...)
     ------------------------------------------------------------------- */
  publicacoes: [
    {
      ano: "2026",
      titulo: "Análise de Resíduos Sólidos de Tecnologia da Informação (TI) no IFAM Campus Coari",
      autores: "SANTOS, C. S.; LIMA, G. R. P.; GRAÇA, M. B.",
      veiculo: "IGAPÓ — Revista de Educação, Ciência e Tecnologia do IFAM, v. 20",
      link: "",   // cole aqui o link do artigo/DOI quando tiver
    },
  ],

  /* -------------------------------------------------------------------
     10) CURSOS E CERTIFICAÇÕES
         Ainda vazio — preencha conforme for concluindo cursos.
         Enquanto a lista estiver vazia, a seção fica oculta.
     ------------------------------------------------------------------- */
  cursos: [
    /* ⬇️ MODELO — copie, descomente e preencha:
    {
      titulo: "Nome do curso ou certificação",
      instituicao: "Cisco / Alura / Coursera / DIO ...",
      ano: "2027",
      cargaHoraria: "40 h",
      certificado: "docs/certificados/nome-do-curso.pdf",  // ou um link externo
    },
    */
  ],

  /* -------------------------------------------------------------------
     11) EVENTOS E PARTICIPAÇÕES
     ------------------------------------------------------------------- */
  eventos: [
    { ano: "2025", nome: "Chip In The Jungle", tipo: "Congresso", detalhe: "" },
    { ano: "2025", nome: "III Mostra de Banners — ENGEMAT", tipo: "Exposição", detalhe: "Missão Lógica: O Desafio do Portal Mágico" },
    { ano: "2024", nome: "21ª Semana Nacional de Ciência e Tecnologia — IFAM Coari", tipo: "Torneio", detalhe: "Competidor do torneio Guerra de Ideias" },
    { ano: "2024", nome: "21ª Semana Nacional de Ciência e Tecnologia — IFAM Coari", tipo: "Organização", detalhe: "Organização da Mostra de Robótica" },
    { ano: "2024", nome: "I Seminário Itinerante de Direito Ambiental, Direitos Humanos e Cidadania", tipo: "Seminário", detalhe: "" },
    { ano: "2022", nome: "Ensino e Negócios: 200 anos Gerando Independência", tipo: "Feira", detalhe: "Projeto Python Anônimo — Empreendedorismo e Inovação" },
  ],

  /* -------------------------------------------------------------------
     12) IDIOMAS — nivel de 1 a 5 (preenche as bolinhas)
     ------------------------------------------------------------------- */
  idiomas: [
    { idioma: "Português", nivel: 5, rotulo: "Nativo" },
    { idioma: "Inglês",    nivel: 3, rotulo: "Intermediário" },
    { idioma: "Espanhol",  nivel: 1, rotulo: "Básico" },
  ],
};
