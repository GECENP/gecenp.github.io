/* Monta o site a partir de dados.js. Não precisa editar este arquivo. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONES = {
    folha: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15zm0 0 7-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    solo: '<path d="M3 9h18M3 14h18M3 19h18M8 9V4m4 5V6m4 3V3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    gota: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    producao: '<path d="M3 20h18M7 20v-4m5 4v-9m5 9v-6M12 11c0-3 2-5.5 5.5-5.5 0 3-2 5.5-5.5 5.5zM12 13.5c0-2.6-1.8-4.5-4.5-4.5 0 2.6 1.8 4.5 4.5 4.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    grafico: '<path d="M4 20V4m0 16h16M8 16v-4m4 4V8m4 8v-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
  };
  const CATEGORIAS = { coordenacao: "Orientador", doutorado: "Doutorandos", mestrado: "Mestrandos", graduacao: "Graduandos", egresso: "Egressos" };
  const iniciais = (nome) => nome.split(" ").filter((w) => !/\.|ª/.test(w)).join(" ")
    .split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

  /* ---- Textos do grupo ---- */
  $$("[data-sigla]").forEach((e) => (e.textContent = GRUPO.sigla));
  if (GRUPO.logo) $$(".marca-selo").forEach((s) => (s.outerHTML = `<img class="marca-logo" src="${esc(GRUPO.logo)}" alt="Logo ${esc(GRUPO.sigla)}">`));
  $("[data-sigla-grande]").textContent = GRUPO.sigla;
  $("[data-instituicao]").textContent = GRUPO.instituicao;
  $("[data-frase]").textContent = GRUPO.frase;
  $("[data-nome-completo]").textContent = GRUPO.nomeCompleto;
  $("[data-sobre]").textContent = GRUPO.sobre;
  if (GRUPO.logoCompleto) { const l = $("[data-logo-completo]"); l.src = GRUPO.logoCompleto; l.alt = "Logo " + GRUPO.sigla; l.hidden = false; }
  $("[data-email]").href = "mailto:" + GRUPO.email;
  $("[data-email]").textContent = GRUPO.email;
  $("[data-instagram]").href = GRUPO.instagram;
  $("[data-whatsapp]").href = GRUPO.whatsapp;
  $("#ano").textContent = new Date().getFullYear();

  const inscricao = $("#botaoInscricao");
  if (GRUPO.formularioInscricao) {
    inscricao.href = GRUPO.formularioInscricao; inscricao.target = "_blank"; inscricao.rel = "noopener";
  } else {
    inscricao.href = "#contato"; inscricao.textContent = "Fale com a gente";
  }

  /* ---- Linhas de pesquisa (abrem ao clicar) ---- */
  $("#linhas").innerHTML = LINHAS.map((l) => `
    <div class="linha" role="button" tabindex="0" aria-expanded="false">
      <span class="linha-icone"><svg viewBox="0 0 24 24" width="22" height="22">${ICONES[l.icone] || ICONES.folha}</svg></span>
      <h3>${esc(l.titulo)}</h3>
      <p>${esc(l.resumo)}</p>
      <div class="linha-mais"><div><p>${esc(l.texto)}</p></div></div>
      <span class="linha-seta">Saiba mais</span>
    </div>`).join("");
  $$(".linha").forEach((b) => {
    const alternar = () => {
      const aberta = b.classList.toggle("aberta");
      b.setAttribute("aria-expanded", aberta);
      $(".linha-seta", b).textContent = aberta ? "Fechar" : "Saiba mais";
    };
    b.addEventListener("click", alternar);
    b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alternar(); } });
  });

  /* ---- Integrantes com filtro e busca (planilha, aba "Integrantes", ou dados.js) ---- */
  let categoria = "todos";
  const ordem = Object.keys(CATEGORIAS);
  function mostrarPessoas() {
    const termo = Planilha.semAcento($("#buscaNome").value);
    const lista = INTEGRANTES
      .filter((p) => categoria === "todos" || p.categoria === categoria)
      .filter((p) => Planilha.semAcento(p.nome).includes(termo))
      .map((p, i) => [p, i])
      .sort((a, b) => ordem.indexOf(a[0].categoria) - ordem.indexOf(b[0].categoria) || a[1] - b[1])
      .map((x) => x[0]);
    $("#pessoas").innerHTML = lista.map((p) => `
      <article class="pessoa">
        <div class="foto-wrap">${p.foto ? `<img class="pessoa-foto" src="${esc(p.foto)}" alt="Foto de ${esc(p.nome)}" loading="lazy">`
                 : `<div class="pessoa-foto" aria-hidden="true">${esc(iniciais(p.nome))}</div>`}</div>
        <h3>${esc(p.nome)}</h3>
        <p class="funcao">${esc(p.funcao)}</p>
        ${p.destaque ? `<span class="etiqueta etiqueta-destaque">
          <svg viewBox="0 0 24 24" width="13" height="13"><path d="m8 7-5 5 5 5m8-10 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
          ${esc(p.destaque)}</span>` : ""}
        ${p.linha ? `<span class="etiqueta">${esc(p.linha)}</span>` : ""}
        ${p.hoje ? `<p class="hoje"><strong>Hoje:</strong> ${esc(p.hoje)}</p>` : ""}
        <div class="links-pessoa">
          ${p.lattes ? `<a class="link-lattes" href="${esc(p.lattes)}" target="_blank" rel="noopener">Lattes
            <svg viewBox="0 0 24 24" width="14" height="14"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2"/></svg></a>` : ""}
          ${p.linkedin ? `<a class="link-lattes" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn
            <svg viewBox="0 0 24 24" width="14" height="14"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2"/></svg></a>` : ""}
        </div>
      </article>`).join("");
    $("#semPessoas").hidden = lista.length > 0;
  }
  function montarFiltros() {
    const presentes = ordem.filter((c) => INTEGRANTES.some((p) => p.categoria === c));
    if (!presentes.includes(categoria)) categoria = "todos";
    $("#filtroCategoria").innerHTML = `<button class="aba${categoria === "todos" ? " ativa" : ""}" data-cat="todos">Todos</button>` +
      presentes.map((c) => `<button class="aba${categoria === c ? " ativa" : ""}" data-cat="${c}">${CATEGORIAS[c]}</button>`).join("");
    $$("#filtroCategoria .aba").forEach((b) => b.addEventListener("click", () => {
      $$("#filtroCategoria .aba").forEach((x) => x.classList.remove("ativa"));
      b.classList.add("ativa"); categoria = b.dataset.cat; mostrarPessoas();
    }));
  }
  $("#buscaNome").addEventListener("input", mostrarPessoas);
  montarFiltros(); mostrarPessoas();

  const qualCategoria = (t) => {
    t = Planilha.semAcento(t);
    if (/^(orient|coord|prof)/.test(t)) return "coordenacao";
    if (t.startsWith("dout")) return "doutorado";
    if (t.startsWith("mest")) return "mestrado";
    if (t.startsWith("egres")) return "egresso";
    return "graduacao";
  };
  (async () => {
    const linhas = await Planilha.aba("Integrantes", { nome: "nome", funcao: "funcao", categoria: "categoria",
      lattes: "lattes", linkedin: "linkedin", foto: "foto", destaque: "destaque", hoje: "onde", mostrar: "mostrar" });
    if (!linhas) return;
    const pessoas = linhas.filter((l) => l.nome && Planilha.sim(l.mostrar)).map((l) => ({
      nome: l.nome, funcao: l.funcao, categoria: qualCategoria(l.categoria), lattes: l.lattes, linkedin: l.linkedin,
      foto: Planilha.foto(l.foto), destaque: l.destaque, hoje: l.hoje }));
    if (!pessoas.length) return;
    INTEGRANTES.splice(0, INTEGRANTES.length, ...pessoas);
    montarFiltros(); mostrarPessoas(); atualizarContador();
  })();

  /* ---- Histórico de chuva: arquivo anual do INMET ---- */
  if ($("#anoChuva")) {
    const atual = new Date().getFullYear();
    for (let a = atual; a >= 2007; a--) $("#anoChuva").insertAdjacentHTML("beforeend", `<option value="${a}">${a}${a === atual ? " (até agora)" : ""}</option>`);
    $("#anoChuva").value = String(atual - 1);
    const link = () => ($("#baixarAno").href = `https://portal.inmet.gov.br/uploads/dadoshistoricos/${$("#anoChuva").value}.zip`);
    $("#anoChuva").addEventListener("change", link); link();
  }

  /* ---- Mural do grupo: aba "Mural" da planilha ---- */
  (async () => {
    if (!$("#mural")) return;
    const linhas = await Planilha.aba("Mural", { data: "data", titulo: "titulo", texto: "texto", foto: "foto", link: "link", publicar: "publicar" });
    if (!linhas) return;
    const noticias = linhas.filter((n) => n.titulo && Planilha.sim(n.publicar))
      .map((n) => ({ ...n, data: Planilha.data(n.data), foto: Planilha.foto(n.foto) }))
      .sort((a, b) => (b.data || 0) - (a.data || 0));
    if (!noticias.length) return;
    let limite = 3;
    const desenhar = () => {
      $("#listaNoticias").innerHTML = noticias.slice(0, limite).map((n) => `
        <article class="noticia">
          ${n.foto ? `<img class="noticia-foto" src="${esc(n.foto)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ""}
          <div class="noticia-corpo">
            ${n.data ? `<time>${n.data.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}</time>` : ""}
            <h3>${esc(n.titulo)}</h3>
            <p>${esc(n.texto)}</p>
            ${n.link ? `<a class="noticia-link" href="${esc(n.link)}" target="_blank" rel="noopener">Saiba mais →</a>` : ""}
          </div>
        </article>`).join("");
      $("#maisNoticias").hidden = noticias.length <= limite;
    };
    $("#maisNoticias").addEventListener("click", () => { limite += 3; desenhar(); });
    desenhar();
    $("#mural").hidden = false;
  })();

  /* ---- Agro hoje: lê o arquivo atualizado todo dia pelo GitHub ---- */
  (async () => {
    const fontes = [];
    if (GRUPO.repositorio) fontes.push(`https://raw.githubusercontent.com/${GRUPO.repositorio}/main/noticias-agro.json`);
    fontes.push("noticias-agro.json");
    const diaMes = (d) => new Date(d).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
    const reais = (v) => v == null ? "—" : "R$ " + v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const variacao = (v) => {
      if (!v) return "";
      const n = parseFloat(String(v).replace(",", ".").replace("%", ""));
      const cls = n > 0 ? "sobe" : n < 0 ? "desce" : "";
      return ` <small class="${cls}">${n > 0 ? "▲" : n < 0 ? "▼" : ""}${esc(String(v).replace(/^[+-]/, ""))}</small>`;
    };
    for (const url of fontes) {
      try {
        const r = await fetch(url + "?v=" + Date.now(), { cache: "no-store" });
        if (!r.ok) continue;
        const d = await r.json();
        const temNot = d.itens && d.itens.length, temCot = d.cotacoes && d.cotacoes.pracas && d.cotacoes.pracas.length, temUfms = d.ufms && d.ufms.titulo;
        if (!temNot && !temCot && !temUfms) continue;

        if (temUfms) {
          $("#ufmsDestaque").href = d.ufms.link;
          $("#ufmsTitulo").textContent = d.ufms.titulo;
          $("#ufmsData").textContent = "Notícia da UFMS" + (d.ufms.data ? " · " + diaMes(d.ufms.data) : "");
          $("#ufmsDestaque").hidden = false;
        }
        if (temCot) {
          const c = d.cotacoes;
          $("#cotUnidade").textContent = "(" + (c.unidade || "R$/saca") + ")";
          $("#cotLinhas").innerHTML = c.pracas.map((l) => `
            <tr${/chapad/i.test(l.praca) ? ' class="destaque"' : ""}><td>${esc(l.praca)}</td>
            <td>${reais(l.soja)}${variacao(l.soja_var)}</td><td>${reais(l.milho)}${variacao(l.milho_var)}</td></tr>`).join("");
          $("#cotFonte").innerHTML = `Fonte: <a href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.fonte)}</a>${c.data ? " · " + esc(c.data) : ""}. Preços referenciais.`;
          $("#cotacoes").hidden = false;
        }
        if (temNot) {
          $("#listaAgro").innerHTML = d.itens.slice(0, 6).map((n) => `
            <li><a href="${esc(n.link)}" target="_blank" rel="noopener">
              <span class="agro-titulo">${esc(n.titulo)}</span>
              <span class="agro-fonte">${esc(n.fonte)}${n.data ? " · " + diaMes(n.data) : ""}</span>
            </a></li>`).join("");
        } else {
          $(".agro-sub").hidden = true;
        }
        if (d.atualizado) $("#agroData").textContent = "Atualizado em " +
          new Date(d.atualizado).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
        $("#agroHoje").hidden = false;
        return;
      } catch (e) { /* tenta a próxima fonte */ }
    }
  })();

  /* ---- Publicações com filtro por ano ---- */
  const anos = [...new Set(PUBLICACOES.map((p) => p.ano))].sort((a, b) => b - a);
  $("#filtroAno").innerHTML = ['<button class="aba ativa" data-ano="todos">Todas</button>']
    .concat(anos.map((a) => `<button class="aba" data-ano="${a}">${a}</button>`)).join("");
  const POR_PAGINA = 10;
  let anoPub = "todos", limitePub = POR_PAGINA;
  function mostrarPub() {
    const lista = PUBLICACOES.filter((p) => anoPub === "todos" || String(p.ano) === anoPub).sort((a, b) => b.ano - a.ano);
    $("#listaPub").innerHTML = lista.slice(0, limitePub).map((p) => `
      <li class="pub">
        <span class="pub-ano">${p.ano}</span>
        <div><h3>${esc(p.titulo)}</h3><p>${esc(p.autores)} · <em>${esc(p.revista)}</em> · ${esc(p.tipo)}</p></div>
        ${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">Acessar →</a>` : "<span></span>"}
      </li>`).join("");
    const resto = lista.length - limitePub;
    $("#maisPub").hidden = resto <= 0;
    $("#maisPub").textContent = `Ver mais publicações (${resto})`;
  }
  $$("#filtroAno .aba").forEach((b) => b.addEventListener("click", () => {
    $$("#filtroAno .aba").forEach((x) => x.classList.remove("ativa"));
    b.classList.add("ativa"); anoPub = b.dataset.ano; limitePub = POR_PAGINA; mostrarPub();
  }));
  $("#maisPub").addEventListener("click", () => { limitePub += POR_PAGINA; mostrarPub(); });
  mostrarPub();

  if ($("#listaInsta")) { try {
  /* ---- Galeria: posts automáticos do Instagram (robô diário) ou links escolhidos ---- */
  if ($("#botaoInsta")) $("#botaoInsta").href = GRUPO.instagram;
  function chamadaInsta() {
    $("#listaInsta").className = "insta-chamada";
    $("#listaInsta").innerHTML = `
      <img src="equipe.jpg" alt="Equipe do GECENP no laboratório" loading="lazy">
      <div class="insta-chamada-texto">
        <span class="insta-arroba">@gecenp.ufms</span>
        <h3>Acompanhe o dia a dia do grupo</h3>
        <p>Experimentos no campo, análises no laboratório, eventos e conquistas da equipe. Tudo isso em fotos e vídeos no nosso Instagram.</p>
        <a class="botao" href="${esc(GRUPO.instagram)}" target="_blank" rel="noopener">Ver no Instagram</a>
      </div>`;
    if ($("#botaoInsta")) $("#botaoInsta").hidden = true;
  }
  (async () => {
    const fontesIg = [];
    if (GRUPO.repositorio) fontesIg.push(`https://raw.githubusercontent.com/${GRUPO.repositorio}/main/noticias-agro.json`);
    fontesIg.push("noticias-agro.json");
    for (const url of fontesIg) {
      try {
        const r = await fetch(url + "?ig=" + Date.now(), { cache: "no-store" });
        if (!r.ok) continue;
        const posts = (await r.json()).instagram;
        if (!posts || !posts.length) continue;
        $("#listaInsta").className = "grade-insta-auto";
        $("#listaInsta").innerHTML = posts.map((p) => `
          <a class="insta-post" href="${esc(p.link)}" target="_blank" rel="noopener">
            <img src="${esc(p.imagem)}" alt="${esc(p.legenda || "Publicação do Instagram do GECENP")}" loading="lazy">
            ${p.video ? '<span class="insta-video" aria-label="Vídeo">▶</span>' : ""}
            ${p.legenda ? `<span class="insta-legenda">${esc(p.legenda)}</span>` : ""}
          </a>`).join("");
        return;
      } catch (e) { /* tenta a próxima */ }
    }
    chamadaInsta();
  })();
  } catch (e) { console.error(e); } }
  const fotos = (typeof GALERIA !== "undefined" ? GALERIA : []).filter((g) => g.foto);
  if ($("#listaGaleria")) $("#listaGaleria").innerHTML = fotos.map((g) => `
    <figure class="foto-galeria">
      <img src="${esc(g.foto)}" alt="${esc(g.legenda)}" loading="lazy">
      <figcaption>${esc(g.legenda)}</figcaption>
    </figure>`).join("");
  if ($("#listaGaleria")) $("#listaGaleria").hidden = !fotos.length;
  $$(".foto-galeria img").forEach((img) => img.addEventListener("click", () => {
    const camada = document.createElement("div");
    camada.className = "ampliada";
    camada.innerHTML = `<img src="${img.src}" alt="${esc(img.alt)}">`;
    camada.addEventListener("click", () => camada.remove());
    document.body.appendChild(camada);
  }));

  /* ---- Perguntas frequentes ---- */
  $("#listaPerguntas").innerHTML = PERGUNTAS.map((q) =>
    `<details><summary>${esc(q.p)}</summary><p>${esc(q.r)}</p></details>`).join("");

  /* ---- Contadores animados ---- */
  function atualizarContador() {
    totais.membros = INTEGRANTES.filter((p) => p.categoria !== "egresso").length;
    if (contou) $("[data-contar=membros]").textContent = totais.membros;
  }
  var totais = {
    membros: INTEGRANTES.filter((p) => p.categoria !== "egresso").length,
    linhas: LINHAS.length,
    publicacoes: PUBLICACOES.length,
    anos: Math.max(1, new Date().getFullYear() - GRUPO.anoFundacao)
  };
  const contar = (el) => {
    const alvo = totais[el.dataset.contar] || 0, inicio = performance.now(), dur = 1200;
    const passo = (t) => {
      const k = Math.min(1, (t - inicio) / dur);
      el.textContent = Math.round(alvo * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  let contou = false;
  const obs = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (e.isIntersecting) { contou = true; $$("[data-contar]").forEach(contar); obs.disconnect(); }
  }), { threshold: 0.4 });
  obs.observe($("#numeros"));

  /* ---- Menu do celular, modo escuro e voltar ao topo ---- */
  $("#menuAbrir").addEventListener("click", () => $("#menu").classList.toggle("aberto"));
  $$("#menu a").forEach((a) => a.addEventListener("click", () => $("#menu").classList.remove("aberto")));

  const raiz = document.documentElement;
  try { if (localStorage.getItem("tema") === "escuro") raiz.dataset.tema = "escuro"; } catch (e) {}
  $("#tema").addEventListener("click", () => {
    const escuro = raiz.dataset.tema !== "escuro";
    if (escuro) raiz.dataset.tema = "escuro"; else delete raiz.dataset.tema;
    try { localStorage.setItem("tema", escuro ? "escuro" : "claro"); } catch (e) {}
  });

  const voltar = $("#voltarTopo");
  window.addEventListener("scroll", () => voltar.classList.toggle("visivel", scrollY > 700), { passive: true });
  voltar.addEventListener("click", () => scrollTo({ top: 0 }));
})();
