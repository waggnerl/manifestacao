# Frecuencia Áurea — Funil (Next.js)

Funil-quiz de manifestação (ES) → oferta low-ticket **$10 (acesso vitalício)**.
Reconstrução em **Next.js 14 (App Router + TypeScript)** do protótipo `../index.html`, com os tokens visuais reais do controle (Spirio): fonte **Poppins**, fundo `#141319`, verde `#227E64`, dourado `#FFCD4C`.

## Rodar

```bash
cd frecuencia-aurea
npm install
npm run dev      # http://localhost:3000  (ou PORT=3210 npm run dev)
```

Build de produção:

```bash
npm run build && npm start
```

## Arquitetura

```
app/
  layout.tsx        # <head> com Google Fonts (Poppins + Cormorant Garamond) + metadata/viewport
  globals.css       # design system completo (tokens + estilos de todos os componentes)
  page.tsx          # renderiza <Funnel/>
lib/
  screens.ts        # DADOS: GOALS, SCALE e o array SCREENS (toda a copy + ordem do funil)
components/
  Funnel.tsx        # controlador: frame/header/barra + dispatch da tela atual (por tipo)
  FunnelContext.tsx # estado (i, answers, name, goals, goal) + next/back + fill({name}/{goal})
  screens.tsx       # renderers simples: Hero, Info, Single, Scale, Multi, Input, Goal,
                    #   Consciousness (Hawkins), Diagnosis, Pillars, Prediction, Plan
  Loading.tsx       # barra + abas + depoimentos rotativos + 3 pop-ups Sí/No (em 30/62/88%)
  Discount.tsx      # raspadinha (canvas dourado → revela −50%)
  Offer.tsx         # página de venda (antes/depois, preço vitalício, comparativo, prova social, FAQ, timer)
  Toasts.tsx        # prova social flutuante (loop)
  icons.tsx         # ícones SVG (onda sonora + check/x/shield/medal/lock/gift)
public/
  person_f.svg, person_m.svg, chart_plan.svg   # assets (o chart usa __GOAL__ como placeholder)
```

## Como editar

- **Copy / ordem das telas:** `lib/screens.ts` (é data-driven — a maioria das telas nasce daí).
- **Objetivos e a palavra dinâmica `{goal}`:** `GOALS` em `lib/screens.ts`.
- **Visual / cores / espaçamento:** variáveis `:root` no topo de `app/globals.css`.
- **Loading (pop-ups, depoimentos, thresholds):** `components/Loading.tsx`.
- **Oferta (preço, features, FAQ, garantia, timer):** `components/Offer.tsx`.

## Fluxo (39 passos)

Gênero → idade → premissa → 7 afirmações → reforço → 5 afirmações → reforço → nome →
transição → objetivo → escala Hawkins → diagnóstico → familiaridade → mecanismo →
dejar atrás → métodos → pilares → tempo → comunidad → sentir → predição →
**loading (3 pop-ups)** → opt-in → plan → raspadinha → **oferta $10**.

## Pendências (herdadas do protótipo)

1. **Checkout:** o botão "Obtener mi plan" só troca para "→ Redirigiendo…" — falta a **URL real de checkout**.
2. **Claims de autoridade** (Harvard / +284.620 / Trustpilot / Premio 2023) e **prova social dos toasts** = placeholders; revisar antes de subir tráfego (risco de reprovação de anúncio).
3. **Assets visuais** em SVG simples (person_f/m) — o controle usa fotos realistas; trocar se quiser mais fidelidade.
4. Telas mecânico-dependentes p/ teste seco: Hero, Reforço 1, Reforço 2, Mecanismo (ver `../copy_frecuencia_aurea.md`).
