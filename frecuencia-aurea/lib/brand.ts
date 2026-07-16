// ===== NOME DO PRODUTO (identidade: logo, opt-in, oferta Sin/Con, SEO) =====
export const BRAND = "Frecuencia Áurea";

// ===== GANCHOS DE SOM ("nomes chicletes") — testáveis por URL =====
// Cada som tem uma CHAVE CURTA usada na URL: seusite.com/?s=<chave>
// Ex.: /?s=528 · /?s=cuencos · /?s=flauta  → a headline e o kicker da oferta
// montam esse som automaticamente. Sem ?s= na URL, usa SONIDO_DEFAULT.
// Nomes com artigo (el/la/los) pra ler natural em "…con ___" e "Escucha ___".

// Som usado quando a URL não traz ?s= (ou traz uma chave desconhecida):
export const SONIDO_DEFAULT = "528";

export function resolveSonido(key?: string | null): string {
  const k = (key || "").toLowerCase().trim();
  return SONIDOS[k] || SONIDOS[SONIDO_DEFAULT];
}
