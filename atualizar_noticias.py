"""Busca as notícias mais recentes sobre a Embrapa e o agro e salva em noticias-agro.json.
Roda sozinho todo dia pelo GitHub (arquivo .github/workflows/noticias.yml)."""
import json
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from urllib.parse import quote

BUSCAS = [
    "Embrapa",
    "Embrapa soja OR milho OR algodão OR fertilizante OR solo",
]
MAXIMO = 8


def buscar(termo):
    url = ("https://news.google.com/rss/search?q=" + quote(termo + " when:3d")
           + "&hl=pt-BR&gl=BR&ceid=BR:pt-419")
    pedido = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (site GECENP)"})
    with urllib.request.urlopen(pedido, timeout=30) as resposta:
        raiz = ET.fromstring(resposta.read())
    itens = []
    for item in raiz.iter("item"):
        titulo = (item.findtext("title") or "").strip()
        fonte = (item.findtext("source") or "").strip()
        if fonte and titulo.endswith(" - " + fonte):
            titulo = titulo[: -len(" - " + fonte)]
        try:
            data = parsedate_to_datetime(item.findtext("pubDate")).astimezone(timezone.utc).isoformat()
        except Exception:
            data = ""
        itens.append({"titulo": titulo, "fonte": fonte or "Notícia",
                      "link": (item.findtext("link") or "").strip(), "data": data})
    return itens


def main():
    todos, vistos = [], set()
    for termo in BUSCAS:
        try:
            for n in buscar(termo):
                chave = n["titulo"].lower()
                if n["titulo"] and n["link"] and chave not in vistos:
                    vistos.add(chave)
                    todos.append(n)
        except Exception as erro:
            print("Falha ao buscar", termo, erro)
    if not todos:
        print("Nenhuma notícia encontrada; arquivo mantido.")
        return
    todos.sort(key=lambda n: n["data"], reverse=True)
    saida = {"atualizado": datetime.now(timezone.utc).isoformat(), "itens": todos[:MAXIMO]}
    with open("noticias-agro.json", "w", encoding="utf-8") as f:
        json.dump(saida, f, ensure_ascii=False, indent=2)
    print(len(saida["itens"]), "notícias salvas.")


if __name__ == "__main__":
    main()
