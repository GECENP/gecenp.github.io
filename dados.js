/* =========================================================
   DADOS DO SITE — edite só este arquivo para atualizar o site.
   Para adicionar alguém: copie um bloco { ... }, cole abaixo
   e troque as informações. Não esqueça a vírgula entre blocos.
   ========================================================= */

const GRUPO = {
  sigla: "GECENP",
  nomeCompleto: "Grupo de Estudos — escreva aqui o nome completo do grupo",
  frase: "Pesquisa aplicada ao campo, formando profissionais para a agricultura do Cerrado.",
  instituicao: "Universidade Federal de Mato Grosso do Sul — Câmpus de Chapadão do Sul",
  anoFundacao: 2018,
  email: "contato@exemplo.com",
  instagram: "https://instagram.com/",
  whatsapp: "https://wa.me/5567999999999",
  formularioInscricao: "", // cole aqui o link do Google Forms (opcional)
  sobre:
    "O GECENP reúne professores, pós-graduandos e alunos de graduação da UFMS em Chapadão do Sul. " +
    "Conduzimos experimentos de campo na Fazenda Escola e em parceria com produtores da região, " +
    "sempre com o objetivo de gerar resultados que cheguem à lavoura."
};

/* Linhas de pesquisa. icone: folha | gota | grafico | solo */
const LINHAS = [
  { titulo: "Nutrição de plantas", icone: "folha",
    resumo: "Doses, fontes e épocas de aplicação de nutrientes.",
    texto: "Estudamos a resposta de culturas como soja, milho e algodão à adubação com macro e micronutrientes, buscando recomendações mais eficientes para os solos do Cerrado." },
  { titulo: "Fertilidade do solo", icone: "solo",
    resumo: "Manejo químico e físico do solo.",
    texto: "Avaliamos calagem, gessagem e sistemas de manejo e seus efeitos na fertilidade e na produtividade ao longo das safras." },
  { titulo: "Manejo hídrico", icone: "gota",
    resumo: "Uso da água e resposta ao clima.",
    texto: "Relacionamos dados climáticos e disponibilidade hídrica com o desempenho das culturas em diferentes épocas de semeadura." },
  { titulo: "Estatística experimental", icone: "grafico",
    resumo: "Planejamento e análise de experimentos.",
    texto: "Apoiamos o grupo no delineamento, na condução e na análise estatística dos experimentos, do campo até a publicação." }
];

/* Integrantes. categoria: professor | pos | graduacao | egresso
   lattes: link completo, ex.: http://lattes.cnpq.br/1234567890123456
   foto: caminho da imagem, ex.: "maria.jpg" (deixe "" para mostrar as iniciais)
   hoje: só para egressos — onde a pessoa está agora */
const INTEGRANTES = [
  { nome: "Prof. Dr. Nome do Orientador", funcao: "Coordenador", categoria: "professor",
    lattes: "http://lattes.cnpq.br/0000000000000000", foto: "", linha: "Nutrição de plantas" },
  { nome: "Profa. Dra. Nome da Professora", funcao: "Vice-coordenadora", categoria: "professor",
    lattes: "http://lattes.cnpq.br/0000000000000000", foto: "", linha: "Fertilidade do solo" },
  { nome: "Nome do Mestrando", funcao: "Mestrado em Agronomia", categoria: "pos",
    lattes: "http://lattes.cnpq.br/0000000000000000", foto: "", linha: "Manejo hídrico" },
  { nome: "Nome da Doutoranda", funcao: "Doutorado em Agronomia", categoria: "pos",
    lattes: "http://lattes.cnpq.br/0000000000000000", foto: "", linha: "Estatística experimental" },
  { nome: "Gabriel Canzi da Silva", funcao: "Graduação em Agronomia", categoria: "graduacao",
    lattes: "http://lattes.cnpq.br/0000000000000000", foto: "", linha: "Nutrição de plantas" },
  { nome: "Nome do Aluno", funcao: "Graduação em Agronomia", categoria: "graduacao",
    lattes: "http://lattes.cnpq.br/0000000000000000", foto: "", linha: "Fertilidade do solo" },
  { nome: "Nome da Aluna", funcao: "Graduação em Agronomia", categoria: "graduacao",
    lattes: "http://lattes.cnpq.br/0000000000000000", foto: "", linha: "Manejo hídrico" },
  { nome: "Nome do Egresso", funcao: "Agrônomo", categoria: "egresso",
    lattes: "http://lattes.cnpq.br/0000000000000000", foto: "", hoje: "Consultor técnico em empresa de sementes" },
  { nome: "Nome da Egressa", funcao: "Mestre em Agronomia", categoria: "egresso",
    lattes: "http://lattes.cnpq.br/0000000000000000", foto: "", hoje: "Doutorado em Ciência do Solo" }
];

/* Notícias: data no formato AAAA-MM-DD. foto opcional. */
const NOTICIAS = [
  { data: "2026-11-20", titulo: "Dia de campo na Fazenda Escola",
    texto: "O grupo apresentou os resultados parciais dos experimentos de soja para alunos e produtores da região.", foto: "" },
  { data: "2026-10-08", titulo: "Trabalhos aprovados em congresso",
    texto: "Três resumos do grupo foram aceitos para apresentação em congresso nacional.", foto: "" },
  { data: "2026-08-15", titulo: "Seleção de novos membros",
    texto: "Abertas as inscrições para alunos de graduação interessados em participar do grupo.", foto: "" }
];

/* Publicações. tipo: Artigo | Resumo | TCC | Dissertação. link: DOI ou PDF */
const PUBLICACOES = [
  { ano: 2026, tipo: "Artigo", titulo: "Título do artigo de exemplo sobre adubação em soja",
    autores: "Sobrenome, A.; Sobrenome, B.; Sobrenome, C.", revista: "Nome da Revista", link: "" },
  { ano: 2026, tipo: "TCC", titulo: "Título de um TCC defendido no grupo",
    autores: "Sobrenome, A.", revista: "UFMS — Chapadão do Sul", link: "" },
  { ano: 2025, tipo: "Resumo", titulo: "Título de resumo apresentado em congresso",
    autores: "Sobrenome, A.; Sobrenome, B.", revista: "Anais do Congresso", link: "" },
  { ano: 2024, tipo: "Artigo", titulo: "Outro artigo de exemplo sobre fertilidade do solo",
    autores: "Sobrenome, A.; Sobrenome, D.", revista: "Nome da Revista", link: "" }
];

/* Galeria: coloque as fotos junto com os outros arquivos e escreva o nome aqui. */
const GALERIA = [
  { foto: "", legenda: "Instalação do experimento" },
  { foto: "", legenda: "Coleta de plantas" },
  { foto: "", legenda: "Análises no laboratório" },
  { foto: "", legenda: "Dia de campo" },
  { foto: "", legenda: "Colheita das parcelas" },
  { foto: "", legenda: "Equipe do grupo" }
];

/* Arquivos para baixar: envie o arquivo junto com os outros e escreva o nome aqui. */
const DOWNLOADS = [
  { titulo: "Modelo de TCC", descricao: "Arquivo Word formatado nas normas ABNT/UFMS.", arquivo: "", formato: "DOCX" },
  { titulo: "Slide padrão do grupo", descricao: "Modelo de apresentação com a identidade do grupo.", arquivo: "", formato: "PPTX" }
];

const PERGUNTAS = [
  { p: "Preciso ter experiência para entrar?",
    r: "Não. O grupo recebe alunos desde os primeiros semestres e o aprendizado acontece na prática, junto com os mais experientes." },
  { p: "Quanto tempo preciso dedicar?",
    r: "Depende do projeto. Em geral são algumas horas por semana, com mais dedicação nas épocas de instalação e colheita dos experimentos." },
  { p: "Participar conta como atividade complementar?",
    r: "Sim, a participação pode ser comprovada com declaração do coordenador. Confira as regras do seu curso." },
  { p: "Quando abre seleção?",
    r: "Normalmente no início de cada semestre. Os avisos saem aqui no site e no Instagram do grupo." }
];
