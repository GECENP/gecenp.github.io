"""Atualiza o quadro "Agro hoje" do site do GECENP (noticias-agro.json):
  1. Destaque da UFMS (notícia mais recente do site da UFMS)
  2. Cotações de soja e milho nas praças de MS (Agrolink)
  3. Notícias do agro, somente de fontes confiáveis
  4. Últimos posts do Instagram do grupo (via feed JSON do Behold)
Roda sozinho todo dia pelo GitHub (arquivo .github/workflows/noticias.yml).
Se alguma parte falhar, mantém o que já estava salvo dessa parte."""
import html
import unicodedata
import json
import re
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from urllib.parse import quote, urlparse

ARQUIVO = "noticias-agro.json"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"}

# ---------- Fontes confiáveis (edite à vontade) ----------
FONTES_CONFIAVEIS = [
    "embrapa.br", "gov.br", "conab.gov.br", "agenciabrasil.ebc.com.br", "ufms.br",
    "canalrural.com.br", "globorural.globo.com", "g1.globo.com", "valor.globo.com",
    "noticiasagricolas.com.br", "agrolink.com.br", "revistacultivar.com.br",
    "estadao.com.br", "portaldbo.com.br", "cepea.esalq.usp.br", "esalq.usp.br",
    "famasul.com.br", "aprosojams.org.br", "campograndenews.com.br", "correiodoestado.com.br",
]
# Só entram notícias que falem de algum destes assuntos (sem acento, minúsculas)
ASSUNTOS = [
    "soja", "milho", "algodao", "cana", "trigo", "feijao", "sorgo", "cafe", "canefora", "conilon", "safra", "grao", "graos",
    "solo", "aduba", "fertiliz", "nutri", "calcario", "gesso", "fosforo", "potassio", "nitrogenio", "boro",
    "plantio", "semeadura", "colheita", "lavoura", "cultivar", "semente", "praga", "doenca", "ferrugem",
    "cigarrinha", "fungicida", "herbicida", "irriga", "clima", "chuva", "seca", "cerrado", "agro",
    "agricult", "pecuar", "pastagem", "produtor", "produtividade", "exporta", "preco", "cotacao",
    "embrapa pesquisa", "bioinsumo", "biologico", "sustentab", "carbono", "sensoriamento",
]
BUSCAS = ["Embrapa soja OR milho OR solo OR safra", "soja OR milho Mato Grosso do Sul", "agronegócio Cerrado produtividade", "Embrapa pesquisa agricultura"]
MAX_NOTICIAS = 6

# ---------- Instagram (Behold) ----------
# Cole aqui o link do feed JSON criado em behold.so (ex.: "https://feeds.behold.so/AbCdEf123")
BEHOLD_FEED = "https://feeds.behold.so/3lUaXO4sQsT9Pcda3JdE"
MAX_POSTS = 6

# ---------- Praças de cotação (Agrolink) ----------
PRACAS = [
    ("Chapadão do Sul", "ms/chapadao-do-sul"),
    ("Costa Rica", "ms/costa-rica"),
    ("São Gabriel do Oeste", "ms/sao-gabriel-do-oeste"),
    ("Campo Grande", "ms/campo-grande"),
    ("Maracaju", "ms/maracaju"),
    ("Dourados", "ms/dourados"),
]


def baixar(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return r.read()


def dominio_ok(url):
    host = (urlparse(url).hostname or "").lower()
    return any(host == d or host.endswith("." + d) for d in FONTES_CONFIAVEIS)


def data_iso(texto):
    try:
        return parsedate_to_datetime(texto).astimezone(timezone.utc).isoformat()
    except Exception:
        return ""


# ---------- 1. UFMS ----------
def destaque_ufms():
    raiz = ET.fromstring(baixar("https://www.ufms.br/feed/"))
    itens = []
    for item in raiz.iter("item"):
        cats = [c.text or "" for c in item.findall("category")]
        titulo = (item.findtext("title") or "").strip()
        if "Notícias" not in cats or titulo.lower().startswith("nota de pesar"):
            continue
        itens.append({"titulo": html.unescape(titulo), "link": (item.findtext("link") or "").strip(),
                      "data": data_iso(item.findtext("pubDate")), "fonte": "UFMS"})
    if not itens:
        return None
    # Prefere notícia do Câmpus de Chapadão do Sul publicada nos últimos 3 dias
    recente = datetime.now(timezone.utc) - timedelta(days=3)
    for n in itens:
        if "chapad" in n["titulo"].lower() and n["data"] and datetime.fromisoformat(n["data"]) >= recente:
            return n
    return itens[0]


# ---------- 2. Cotações ----------
def celulas(linha_html):
    cels = re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", linha_html, flags=re.S | re.I)
    return [re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", c))).strip() for c in cels]


def cotacoes_praca(caminho):
    pagina = baixar(f"https://www.agrolink.com.br/regional/{caminho}/cotacoes").decode("utf-8", "ignore")
    achados, data_bloco = {}, ""
    for linha in re.findall(r"<tr[^>]*>(.*?)</tr>", pagina, flags=re.S | re.I):
        cels = celulas(linha)
        texto = " ".join(cels)
        so_data = re.fullmatch(r"\s*(\d{2}/\d{2}/\d{2,4})\s*", texto)
        if so_data:
            data_bloco = so_data.group(1)
            continue
        for produto, chave in (("Soja em Gr", "soja"), ("Milho Seco", "milho")):
            if chave in achados or produto.lower() not in texto.lower():
                continue
            preco = next((c for c in cels if re.fullmatch(r"\d{1,3}(\.\d{3})*,\d{2}", c)), None)
            if not preco:
                continue
            var = next((c for c in cels if "%" in c), "")
            data = next((m.group(0) for c in cels for m in [re.search(r"\d{2}/\d{2}/\d{2,4}", c)] if m), data_bloco)
            achados[chave] = {"preco": float(preco.replace(".", "").replace(",", ".")),
                              "variacao": var.replace("▲", "+").replace("▼", "-").replace(" ", ""), "data": data}
    return achados


def data_valida(d):
    for fmt in ("%d/%m/%Y", "%d/%m/%y"):
        try:
            return datetime.strptime(d, fmt)
        except Exception:
            pass
    return None


def cotacoes():
    limite = datetime.now() - timedelta(days=10)
    linhas, datas = [], []
    for nome, caminho in PRACAS:
        try:
            c = cotacoes_praca(caminho)
        except Exception as erro:
            print("Falha na cotação de", nome, erro)
            continue
        linha = {"praca": nome}
        for chave in ("soja", "milho"):
            item = c.get(chave)
            dt = data_valida(item["data"]) if item else None
            if item and (dt is None or dt >= limite):
                linha[chave], linha[chave + "_var"] = item["preco"], item["variacao"]
                if dt:
                    datas.append(dt)
        if "soja" in linha or "milho" in linha:
            linhas.append(linha)
    if not linhas:
        return None
    return {"fonte": "Agrolink", "link": "https://www.agrolink.com.br/cotacoes/", "unidade": "R$/saca de 60 kg",
            "data": max(datas).strftime("%d/%m/%Y") if datas else "", "pracas": linhas}


# ---------- 3. Notícias de fontes confiáveis ----------
def noticias():
    todas, vistos = [], set()
    for termo in BUSCAS:
        url = ("https://news.google.com/rss/search?q=" + quote(termo + " when:3d")
               + "&hl=pt-BR&gl=BR&ceid=BR:pt-419")
        try:
            raiz = ET.fromstring(baixar(url))
        except Exception as erro:
            print("Falha ao buscar", termo, erro)
            continue
        for item in raiz.iter("item"):
            fonte_el = item.find("source")
            fonte = (fonte_el.text or "").strip() if fonte_el is not None else ""
            site = fonte_el.get("url", "") if fonte_el is not None else ""
            if not dominio_ok(site):
                continue
            titulo = (item.findtext("title") or "").strip()
            if fonte and titulo.endswith(" - " + fonte):
                titulo = titulo[: -len(" - " + fonte)]
            chave = titulo.lower()
            texto_norm = unicodedata.normalize("NFD", chave).encode("ascii", "ignore").decode()
            if not any(a in texto_norm for a in ASSUNTOS):
                continue
            if not titulo or chave in vistos:
                continue
            vistos.add(chave)
            todas.append({"titulo": titulo, "fonte": fonte, "link": (item.findtext("link") or "").strip(),
                          "data": data_iso(item.findtext("pubDate"))})
    todas.sort(key=lambda n: n["data"], reverse=True)
    return todas[:MAX_NOTICIAS]


# ---------- 4. Instagram ----------
def instagram():
    if not BEHOLD_FEED:
        return None
    dados = json.loads(baixar(BEHOLD_FEED).decode("utf-8"))
    posts = dados.get("posts", dados if isinstance(dados, list) else [])
    saida = []
    for p in posts[:MAX_POSTS]:
        tam = p.get("sizes") or {}
        img = ((tam.get("medium") or {}).get("mediaUrl") or (tam.get("large") or {}).get("mediaUrl")
               or p.get("thumbnailUrl") or p.get("mediaUrl"))
        if not img or not p.get("permalink"):
            continue
        saida.append({"link": p["permalink"], "imagem": img,
                      "legenda": (p.get("prunedCaption") or p.get("caption") or "")[:160],
                      "video": p.get("mediaType") == "VIDEO", "data": p.get("timestamp", "")})
    return saida


def main():
    try:
        with open(ARQUIVO, encoding="utf-8") as f:
            atual = json.load(f)
    except Exception:
        atual = {}
    novo = dict(atual)
    for chave, funcao in (("ufms", destaque_ufms), ("cotacoes", cotacoes), ("itens", noticias), ("instagram", instagram)):
        try:
            resultado = funcao()
            if resultado:
                novo[chave] = resultado
                print("ok:", chave)
            else:
                print("vazio, mantido o anterior:", chave)
        except Exception as erro:
            print("falha, mantido o anterior:", chave, erro)
    novo["atualizado"] = datetime.now(timezone.utc).isoformat()
    with open(ARQUIVO, "w", encoding="utf-8") as f:
        json.dump(novo, f, ensure_ascii=False, indent=2)


if __name__ == "__main__":
    main()
