// ===== CHECKOUT (Hotmart — redirect pra página hospedada) =====
// A chave é a MESMA do ?s= (o som da headline). Cole o LINK de checkout da
// Hotmart de cada som (1 produto por som). O botão da oferta redireciona pra
// esse link — a página hospedada da Hotmart (com o botão "Comprar agora" fixo).
// A UTMify anexa as UTMs no href automaticamente → atribuição segue pro checkout.
//
// • 1 produto POR som (caminho A): preencha cada chave com o link do produto.
// • 1 produto pra TODOS (caminho B): preencha só o "_default" e deixe os sons "".
export const CHECKOUT: Record<string, string> = {
  _default: "https://pay.hotmart.com/H106672371O?off=jc37a408", // = 528 Hz (som padrão)

  aurea: "https://pay.hotmart.com/W106646708E?off=1nxhda4h", // Frecuencia de la Proporción Áurea
  flauta: "https://pay.hotmart.com/J106662567X?off=vu9fbak2", // Flauta Tibetana
  "432": "https://pay.hotmart.com/B106663181P?off=qfwr9qs2", // 432 Hz
  "528": "https://pay.hotmart.com/H106672371O?off=jc37a408", // 528 Hz
  zen: "https://pay.hotmart.com/C106672498L?off=c4b6dybt", // Sonido Zen Tibetano
  alfa: "https://pay.hotmart.com/T106672853P?off=ooyl2emi", // Onda Alfa
  gratitud: "https://pay.hotmart.com/A106672955A?off=mnvc28w8", // Canto de Gratitud
  decretos: "https://pay.hotmart.com/A106672998T?off=kqolr1ua", // Decretos Nocturnos
  ganesha: "https://pay.hotmart.com/D106673055U?off=3wwul0bq", // Mantra de Ganesha
  india: "https://pay.hotmart.com/B106673263M?off=seqg828a", // Flauta India
  cuencos: "https://pay.hotmart.com/I106673310B?off=5ypcnfkq", // Cuencos Tibetanos
};

// Resolve o LINK de checkout pelo som (?s=). Server-safe (não usa window).
// Vazio (som sem produto) → null → botão fica inerte, não quebra o teste.
export function checkoutFor(
  key: string | string[] | undefined | null
): string | null {
  const raw = Array.isArray(key) ? key[0] : key;
  const k = (raw || "").toLowerCase().trim();
  return CHECKOUT[k] || CHECKOUT._default || null;
}
