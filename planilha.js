/* =========================================================
   PLANILHA DO GRUPO — lê as abas da planilha do Google
   (link em GRUPO.planilha, no dados.js).
   A planilha precisa estar compartilhada como
   "Qualquer pessoa com o link: Leitor".
   Se a planilha não responder, o site usa o que está no dados.js.
   ========================================================= */
const Planilha = (() => {
  const semAcento = (s) => String(s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

  function lerCSV(texto) {
    const linhas = []; let campo = "", linha = [], aspas = false;
    for (let i = 0; i < texto.length; i++) {
      const c = texto[i];
      if (aspas) {
        if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
        else if (c === '"') aspas = false;
        else campo += c;
      } else if (c === '"') aspas = true;
      else if (c === ",") { linha.push(campo); campo = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && texto[i + 1] === "\n") i++;
        linha.push(campo); linhas.push(linha); linha = []; campo = "";
      } else campo += c;
    }
    if (campo || linha.length) { linha.push(campo); linhas.push(linha); }
    return linhas.filter((l) => l.some((x) => x.trim()));
  }

  // Aceita o link da planilha (…/spreadsheets/d/ID/edit…) ou só o ID
  function idPlanilha() {
    const p = String((typeof GRUPO !== "undefined" && GRUPO.planilha) || "").trim();
    if (!p) return "";
    if (/\/d\/e\//.test(p)) { console.warn("Use o link de compartilhar da planilha, não o de 'Publicar na Web'."); return ""; }
    const m = p.match(/\/d\/([\w-]{20,})/);
    return m ? m[1] : (/^[\w-]{20,}$/.test(p) ? p : "");
  }

  // Link de foto: Google Drive vira miniatura; nome de arquivo fica como está
  function foto(url) {
    url = String(url ?? "").trim();
    const id = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)([\w-]{20,})/);
    return id ? `https://drive.google.com/thumbnail?id=${id[1]}&sz=w1000` : url;
  }

  function data(s) {
    s = String(s ?? "").trim();
    let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (m) return new Date(+(m[3].length === 2 ? "20" + m[3] : m[3]), +m[2] - 1, +m[1], 12);
    m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? new Date(+m[1], +m[2] - 1, +m[3], 12) : null;
  }

  /* Lê uma aba. campos = { chave: "começo do nome da coluna" }.
     Devolve uma lista de objetos, ou null se a aba não existir/não responder. */
  async function aba(nome, campos) {
    const id = idPlanilha();
    if (!id) return null;
    try {
      const url = `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(nome)}&v=${Date.now()}`;
      const r = await fetch(url);
      if (!r.ok) return null;
      const [cab = [], ...linhas] = lerCSV(await r.text());
      const cabN = cab.map(semAcento);
      const idx = {};
      for (const [chave, prefixo] of Object.entries(campos)) {
        idx[chave] = cabN.findIndex((c) => c.startsWith(prefixo));
        if (idx[chave] < 0) return null; // não é a aba certa
      }
      return linhas.map((l) => {
        const o = {};
        for (const k in idx) o[k] = String(l[idx[k]] ?? "").trim();
        return o;
      });
    } catch (e) { console.warn("Planilha:", e); return null; }
  }

  const sim = (v) => !semAcento(v).startsWith("n"); // vazio ou "sim" = mostra

  return { aba, foto, data, sim, semAcento };
})();
