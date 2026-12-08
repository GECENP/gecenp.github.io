/* =========================================================
   ÁREA DE MEMBROS — edite este arquivo para mudar o conteúdo.
   Arquivos (TCC, slides, vídeos .mp4): envie para o GitHub junto
   com os outros e escreva só o nome do arquivo no campo "arquivo".
   ========================================================= */

/* Senha: aqui fica só um código gerado a partir dela, não a senha.
   Para trocar: abra gerar-senha.html no site, digite a nova senha
   e cole o código aqui. Senha atual de teste: gecenp2026 */
const SENHA_CODIGO = "bdac2f019e6f69761dcd3d4660d12bb04cfc8a35a3834c02b3605f3a059e0df7";

/* Modelos para baixar. formato: DOCX | PPTX | PDF | XLSX
   arquivo: ex. "modelo-tcc.docx" (deixe "" enquanto não tiver) */
const MODELOS = [
  { titulo: "Modelo de TCC", descricao: "Word nas normas ABNT – Agronomia UFMS/CPCS", formato: "DOCX", arquivo: "modelo-tcc-gecenp.docx" },
  { titulo: "Slide padrão do grupo", descricao: "PowerPoint com 31 modelos de slide do GECENP", formato: "PPTX", arquivo: "slide-padrao-gecenp.pptx" }
];

/* Metodologias de análise do laboratório (arquivos enviados ao GitHub). */
const METODOLOGIAS = [
  { titulo: "Aminoácidos", descricao: "Hidrólise ácida, derivatização AccQ.Fluor e UPLC", formato: "DOCX", arquivo: "Metodologia-Aminoacidos-GECENP.docx" },
  { titulo: "Triptofano", descricao: "Hidrólise básica, derivatização AccQ.Fluor e UPLC", formato: "DOCX", arquivo: "Metodologia-Triptofano-GECENP.docx" },
  { titulo: "Flavonoides", descricao: "Extração de isoflavonas e quantificação em UPLC", formato: "DOCX", arquivo: "Metodologia-Flavonoides-GECENP.docx" },
  { titulo: "Vitaminas", descricao: "Extração ácida e análise em UPLC-PDA", formato: "DOCX", arquivo: "Metodologia-Vitaminas-GECENP.docx" },
  { titulo: "Enzimas", descricao: "Atividade enzimática antioxidante (SOD e outras)", formato: "DOCX", arquivo: "Metodologia-Enzimas-GECENP.docx" },
  { titulo: "Material vegetal (macro e micronutrientes)", descricao: "Preparo, digestão nítrico-perclórica, K, Ca, Mg, P, S, micros, B e N (Boletim 78 – IAC)", formato: "DOCX", arquivo: "Metodologia-Material-Vegetal-GECENP.docx" },
  { titulo: "Silício na planta", descricao: "Método amarelo: digestão com H₂O₂ + NaOH em autoclave e leitura a 410 nm", formato: "DOCX", arquivo: "Metodologia-Silicio-Planta-GECENP.docx" },
  { titulo: "Boro – azometina-H", descricao: "Boro foliar e no solo (HCl quente), Metodologia Inside – UFMS", formato: "DOCX", arquivo: "Metodologia-Boro-Azometina-GECENP.docx" },
  { titulo: "Carboidratos solúveis totais", descricao: "Fenol-sulfúrico (Dubois): três protocolos do laboratório, leitura a 490 nm", formato: "DOCX", arquivo: "Metodologia-Carboidratos-Soluveis-Totais-GECENP.docx" },
  { titulo: "Atividade da urease", descricao: "Ensaio in vivo em folha e N-NH₄ pelo indofenol (636 nm)", formato: "DOCX", arquivo: "Metodologia-Atividade-Urease-GECENP.docx" },
  { titulo: "Clorofila a e feofitina a", descricao: "Norma CETESB L5.306 – método espectrofotométrico", formato: "DOCX", arquivo: "Metodologia-Clorofila-a-Feofitina-CETESB-GECENP.docx" },
  { titulo: "Soluções da casa de vegetação", descricao: "Hoagland & Arnon (1950) e rotina de Ca, Mg e B nos vasos", formato: "DOCX", arquivo: "Protocolo-Solucoes-Casa-de-Vegetacao-GECENP.docx" },
  { titulo: "Inventário de reagentes", descricao: "Reagentes por código e local, reagentes por análise e lista de compras", formato: "DOCX", arquivo: "Inventario-Reagentes-Laboratorio-GECENP.docx" },
];

/* Vídeos dos equipamentos.
   arquivo: um vídeo enviado ao GitHub (ex. "balanca.mp4")
            OU um link do YouTube (ex. "https://www.youtube.com/watch?v=XXXX") */
const VIDEOS = [
  { titulo: "Balança analítica", descricao: "Pesagem de amostras", arquivo: "" },
  { titulo: "Estufa de secagem", descricao: "Secagem de material vegetal", arquivo: "" },
  { titulo: "Moinho tipo Willey", descricao: "Moagem de folhas", arquivo: "" },
  { titulo: "Medidor de clorofila", descricao: "Leitura no campo", arquivo: "" }
];

/* Avisos (os mais novos primeiro) */
const AVISOS = [
  { data: "10/12", texto: "Reunião geral do grupo às 14h." },
  { data: "15/12", texto: "Prazo para entregar os dados de campo." },
  { data: "Jan", texto: "Recesso. Quem estiver na escala de campo segue o cronograma." }
];

/* Cronograma de atividades */
const CRONOGRAMA = [
  { data: "08/12", atividade: "Avaliação de estande", responsavel: "Nome" },
  { data: "12/12", atividade: "Coleta de folhas para análise", responsavel: "Nome" },
  { data: "19/12", atividade: "Aplicação dos tratamentos", responsavel: "Equipe toda" }
];

/* Documentos e protocolos: link para arquivo do GitHub (ex. "protocolo-folhas.pdf")
   ou para qualquer site (ex. pasta do Google Drive) */
const DOCUMENTOS = [
  { titulo: "Pasta do grupo no Google Drive", link: "https://drive.google.com/" },
  { titulo: "Planilha de dados de campo", link: "" },
  { titulo: "Protocolo de coleta de folhas", link: "" },
  { titulo: "Protocolo de amostragem de solo", link: "" }
];
