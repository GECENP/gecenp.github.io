/* Criptografia da área de membros (AES-GCM 256 + PBKDF2).
   O conteúdo fica embaralhado no site e só abre com a senha certa.
   A senha nunca fica gravada em nenhum arquivo. */
const Cofre = (() => {
  const ITERACOES = 250000;
  const enc = new TextEncoder(), dec = new TextDecoder();
  const paraB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const deB64 = (txt) => Uint8Array.from(atob(txt), (c) => c.charCodeAt(0));

  async function chave(senha, sal) {
    const base = await crypto.subtle.importKey("raw", enc.encode(senha), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: sal, iterations: ITERACOES, hash: "SHA-256" },
      base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }

  async function trancar(texto, senha) {
    const sal = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const k = await chave(senha, sal);
    const dados = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, enc.encode(texto));
    return { sal: paraB64(sal), iv: paraB64(iv), dados: paraB64(dados) };
  }

  async function abrir(pacote, senha) {
    const k = await chave(senha, deB64(pacote.sal));
    const texto = await crypto.subtle.decrypt({ name: "AES-GCM", iv: deB64(pacote.iv) }, k, deB64(pacote.dados));
    return dec.decode(texto); // senha errada gera erro
  }

  return { trancar, abrir };
})();
if (typeof module !== "undefined") module.exports = Cofre;
