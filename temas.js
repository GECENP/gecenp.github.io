/* =========================================================
   TEMAS DE DATAS COMEMORATIVAS
   O site olha a data de hoje e aplica o tema sozinho.
   Para mudar o período de uma data, troque "inicio" e "fim" (mês-dia).
   Para testar um tema fora da época, abra o site assim:
     index.html?tema=natal        (ou anonovo, pascoa, junina, agronomo...)
     index.html?data=2026-12-10   (finge que hoje é essa data)
   ========================================================= */
const TEMAS = [
  { id: "natal",      inicio: "12-01", fim: "12-26", visual: "natal",
    faixa: "Boas festas! O GECENP deseja a todos um Feliz Natal." },
  { id: "anonovo",    inicio: "12-27", fim: "01-07", visual: "anonovo",
    faixa: "Feliz {ANO}! Que venha uma ótima safra de pesquisas." },
  { id: "mulher",     inicio: "03-08", fim: "03-08", visual: "",
    faixa: "Dia Internacional da Mulher: nossa homenagem às mulheres da ciência e do campo." },
  { id: "pascoa",     pascoa: [-7, 1], visual: "pascoa",
    faixa: "Feliz Páscoa! Renovação e boas colheitas para todos." },
  { id: "ambiente",   inicio: "06-05", fim: "06-05", visual: "",
    faixa: "Dia Mundial do Meio Ambiente: produzir e conservar andam juntos." },
  { id: "junina",     inicio: "06-06", fim: "06-30", visual: "junina",
    faixa: "Arraiá do GECENP! Bom São João a todos." },
  { id: "agricultor", inicio: "07-28", fim: "07-28", visual: "",
    faixa: "Dia do Agricultor: obrigado a quem coloca comida na nossa mesa." },
  { id: "estudante",  inicio: "08-11", fim: "08-11", visual: "",
    faixa: "Dia do Estudante: parabéns a todos os alunos do GECENP!" },
  { id: "patria",     inicio: "09-01", fim: "09-07", visual: "patria",
    faixa: "7 de Setembro: Independência do Brasil." },
  { id: "arvore",     inicio: "09-21", fim: "09-21", visual: "",
    faixa: "Dia da Árvore." },
  { id: "agronomo",   inicio: "10-10", fim: "10-14", visual: "agronomo",
    faixa: "12 de outubro – Dia do Engenheiro Agrônomo! Parabéns a todos que fazem o agro acontecer." },
];

(function () {
  const params = new URLSearchParams(location.search);
  const hoje = params.get("data") ? new Date(params.get("data") + "T12:00:00") : new Date();
  const ano = hoje.getFullYear();

  // Domingo de Páscoa (algoritmo de Meeus/Jones/Butcher)
  function pascoa(Y) {
    const a = Y % 19, b = Math.floor(Y / 100), c = Y % 100, d = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(Y, mes - 1, dia, 12);
  }
  const md = (d) => (d.getMonth() + 1) * 100 + d.getDate();
  const num = (s) => parseInt(s.replace("-", ""), 10);

  function ativo(t) {
    if (t.pascoa) {
      const p = pascoa(ano), ini = new Date(p), fim = new Date(p);
      ini.setDate(p.getDate() + t.pascoa[0]); fim.setDate(p.getDate() + t.pascoa[1]);
      ini.setHours(0, 0, 0, 0); fim.setHours(23, 59, 59, 0);
      return hoje >= ini && hoje <= fim;
    }
    const h = md(hoje), a = num(t.inicio), b = num(t.fim);
    return a <= b ? h >= a && h <= b : h >= a || h <= b; // períodos que viram o ano (27/12 a 07/01)
  }

  const escolhido = params.get("tema") ? TEMAS.find((t) => t.id === params.get("tema")) : TEMAS.find(ativo);
  if (!escolhido) return;

  const anoFaixa = hoje.getMonth() === 11 ? ano + 1 : ano;
  if (escolhido.visual) document.documentElement.dataset.festa = escolhido.visual;

  document.addEventListener("DOMContentLoaded", () => {
    let fechada = false;
    try { fechada = sessionStorage.getItem("faixa-" + escolhido.id) === "fechada"; } catch (e) {}
    if (escolhido.faixa && !fechada) {
      const faixa = document.createElement("div");
      faixa.className = "faixa-festa";
      faixa.innerHTML = `<span>${escolhido.faixa.replace("{ANO}", anoFaixa)}</span><button aria-label="Fechar aviso">✕</button>`;
      faixa.querySelector("button").addEventListener("click", () => {
        faixa.remove();
        try { sessionStorage.setItem("faixa-" + escolhido.id, "fechada"); } catch (e) {}
      });
      const topo = document.querySelector(".topo");
      topo ? topo.after(faixa) : document.body.prepend(faixa);
    }
    const capa = document.querySelector(".capa");
    if (capa && (escolhido.visual === "natal" || escolhido.visual === "anonovo")) {
      const camada = document.createElement("div");
      camada.className = "festa-particulas";
      camada.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 28; i++) {
        const p = document.createElement("i");
        p.style.left = Math.random() * 100 + "%";
        p.style.animationDelay = -Math.random() * 12 + "s";
        p.style.animationDuration = 8 + Math.random() * 8 + "s";
        p.style.setProperty("--tam", (escolhido.visual === "natal" ? 3 + Math.random() * 4 : 3 + Math.random() * 3) + "px");
        camada.appendChild(p);
      }
      capa.prepend(camada);
    }
  });
})();
