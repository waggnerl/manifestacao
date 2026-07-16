# Comparativo de Fidelidade — Spirio (controle) × Frecuencia Áurea (seu build)

> Objetivo: mapear **tela a tela** onde o build `frecuencia-aurea/` diverge do funil real do Spirio,
> para você decidir item por item o que copiar, o que ajustar e o que manter deliberadamente diferente.
>
> **Fonte da verdade:** funil ao vivo `https://signup.spiriohub.com/en/mbt7g?lang=ES`
> (versão **espanhola nativa** do Spirio — percorrida como *Femenino · 35-49 · "María" · meta Abundancia*).
> **Build analisado:** código-fonte de `frecuencia-aurea/` (componentes + `lib/screens.ts`).

---

## 1. Veredito executivo

**O esqueleto está fiel. A pele não está.**

- ✅ **Estrutura e ordem do funil:** ~90% fiel. Todos os grandes blocos existem e na ordem certa.
- ✅ **Copy / sentido:** muito próxima. A maioria das telas tem o mesmo texto (em ES), com pequenas trocas de enunciado.
- ✅ **Design base (cores/tipografia/pills):** fiel (fundo escuro, Poppins, verde/dourado, botões-pílula).
- ❌ **Assets visuais:** é aqui que mora **~80% da diferença de fidelidade**. O Spirio é um funil *cinematográfico* (fotos realistas + artes de fundo full-screen + brasões de universidade + logos de mídia). O build usa **placeholders** (2 SVGs de linha `person_m/f.svg` reaproveitados em tudo).
- ⚠️ **Divergência deliberada única:** a **oferta** (build = $10 vitalício; Spirio = 3 planos de assinatura recorrente). Decisão sua — não é falha.
- 🐞 **Bugs herdados:** o próprio Spirio tem defeitos (timer travado em 00:00, adjetivos no masculino, título trocado). Você precisa decidir se **replica** ou **corrige**.

**Nota de fidelidade por dimensão:**

| Dimensão | Fidelidade | Comentário |
|---|---|---|
| Estrutura / fluxo | 🟢 9/10 | Falta o 1º loader "Analizando" e a captura de e-mail |
| Copy / textos | 🟢 8/10 | 2-3 telas com conteúdo diferente (autoridade, métodos) |
| Design base | 🟢 8/10 | Pills, cores e header batem bem |
| **Assets visuais** | 🔴 3/10 | Fotos e artes de fundo = placeholders SVG |
| Interações | 🟡 6/10 | Raspadinha é "clique", não raspa; loader tem 3 fases (faltam 1) |
| Gráficos (consciência/predição) | 🟡 6/10 | Aproximações em SVG; Spirio é mais polido |

---

## 2. Divergências DELIBERADAS (confirmar, não são bugs)

| # | Spirio | Seu build | Status |
|---|--------|-----------|--------|
| A | Marca "Spirio" | "Frecuencia Áurea" | Rebrand intencional ✅ |
| B | 3 planos **assinatura recorrente** ($39.99/mês · $89.99/3m "MÁS POPULAR" · $119.99/6m, auto-renovação via EBANX) | **$10 pagamento único vitalício** | ✅ **DECIDIDO:** trazer 1º a assinatura recorrente (clone), depois adicionar o $10 vitalício como variante |
| C | Idioma ES nativo | ES | **Sem divergência** (bate) ✅ |

> Só o item **B** é uma escolha de verdade em aberto. Todo o resto abaixo é *fidelidade* (copiar o Spirio).

---

## 3. Comparativo tela a tela

Legenda: ✅ fiel · 🟡 parcial · 🔴 diverge muito · 🖼️ falta asset visual

| # | Tela (Spirio) | Spirio real | Seu build hoje | Gap |
|---|---|---|---|---|
| 1 | **Gênero (abertura)** | Cards com **fotos realistas** (homem barbudo / mulher ~40); selo "★ 4,6/5"; 3 links legais (Términos/Privacidad/Cookies); H1 "Conviértete en una persona de altas vibraciones…" | Cards com **SVG de linha**; sem selo; sem links legais; H1 diferente | 🔴🖼️ |
| 2 | **Idade 1/21** | 4 cards com **fotos** de mulheres por faixa etária | 4 opções de **texto** | 🔴🖼️ |
| 3 | **Info "Lo que atraemos…"** | **Arte full-screen**: silhueta em lótus + mandala de energia cósmica roxa/dourada | Fundo = `person_m.svg` (linha) em marca d'água + ícone de onda | 🔴🖼️ |
| 4–10 | **Scale 2/21–8/21** (7 afirmações) | Pills com borda, auto-avança | ✅ Pills com borda, auto-avança | ✅ |
| 11 | **Info "Esperar lo peor…"** | Mesma arte cósmica | Marca d'água SVG | 🔴🖼️ |
| 12–16 | **Scale 9/21–13/21** (5 afirmações) | Pills | ✅ Pills | ✅ (⚠️ 13/21 no original tem "_" cru no texto — bug) |
| 17 | **Info "Las personas inseguras…"** | Arte cósmica + ícone | Marca d'água SVG | 🔴🖼️ |
| 18 | **Nome** | Campo "Tu nombre" + "Omitir" | ✅ Campo + "Saltar" | ✅ (label "Omitir"≠"Saltar") |
| 19–20 | **Transição "Antes de continuar…" → "María, ¿qué deseas?"** | **Nova arte**: lótus à beira de lago na floresta (teal); texto animado 2 tempos | Uma tela `info` com marca d'água SVG, sem animação 2 tempos | 🔴🖼️ |
| 21 | **Meta 14/21 "En 2026, quiero manifestar"** | Multi: Amor/Abundancia/Éxito/Alegría/Confianza/Vida de sueños | ✅ Mesmas 6 metas, multi-select | ✅ |
| 22 | **Mapa de consciência (Hawkins)** | Card "La mente crea vibraciones"; 17 níveis (Iluminación 700+ → Vergüenza 20); ondas coloridas; setas ▲Expansiva/▼Destructiva | ✅ Recriado em SVG (mesmos 17 níveis + ondas + setas) | 🟡 (bom, menos polido) |
| 23 | **Loader "Analizando tus respuestas"** | Anel circular 42%, dourado, **sem pop-ups**, antes do diagnóstico | **NÃO EXISTE** no build | 🔴 falta tela |
| 24 | **Diagnóstico "Tu vibración es baja"** | Medidor 325Hz "Tú -20"; caixa "MODO DE ESCASEZ"; **foto de mulher assustada**; grid de padrão | ✅ Medidor + MODO DE ESCASEZ + grid — **sem a foto** | 🟡🖼️ |
| 25 | **Single "¿Familiarizado con técnicas de manifestación?"** | No / Sí | Build pergunta **"¿Ya habías oído hablar de la Frecuencia Áurea?"** | 🔴 conteúdo diferente |
| 26 | **Autoridade "La manifestación no es magia"** | 2 brasões: **Universidad de California** + **Harvard Medical School** (escudo VERITAS) | Build: texto genérico "sabiduría ancestral de Oriente con neurociencia moderna" | 🔴🖼️ |
| 27 | **Multi 15/21 "¿Qué quieres dejar atrás?"** (máx 2) | Ansiedad financiera/Estrés/Soledad/Piloto automático/Otro | ✅ Multi "dejar atrás" (máx 2) | ✅ |
| 28 | **Métodos (single, cards c/ ícone+descrição)** | Binaurales/Liberación/Meditaciones/Afirmaciones/Somáticos/Sanación sonora | Build: multi **"¿Qué has probado antes?"** (audios/meditación/yoga/afirmaciones/ley de atracción/mantras) | 🔴 conteúdo+formato diferente |
| 29 | **Plan "Tu plan personal está tomando forma"** | **Foto** mulher meditando em campo dourado + 4 badges flutuantes com barrinhas (Calma/Materializa/Libera/Activa) | Build: 4 **pills de texto** numeradas | 🟡🖼️ |
| 30 | **Single 17/21 "¿Cuánto tiempo al día?"** | 5-10/10-15/15-20/20+ | ✅ Igual | ✅ |
| 31 | **Prova social "No estás manifestando solo"** | **Mapa-múndi** com ~12 avatares (fotos) em anéis dourados | Build: texto "Más de 284.000 personas…" | 🔴🖼️ |
| 32 | **Multi 18/21 "¿Cómo quieres sentirte?"** (máx 2) | Vivo/Orgulloso/Feliz/Otro | ✅ Igual | ✅ |
| 33 | **Predição (gráfico de linha)** | Curva exponencial vermelho→verde; "atraerás abundancia para 7 de agosto"; nota "solo ilustrativo" | Build: `chart_plan.svg` (aproximação) | 🟡🖼️ |
| 34–38 | **Loader "Creando tu Plan…" (4 fases + 3 pop-ups Sí/No + depoimentos)** | Fases **Metas·Perfil·Calidad·Plan personal** (4); pop-ups: "¿priorizas a los demás?", "¿te preocupa el dinero?", "¿la vida simplemente pasa?"; depoimentos Jennifer/Susan/Alex/Oliver com estrelas | Build: **3 fases** (Metas/Perfil/Calidad — falta "Plan"); 3 pop-ups com **copy diferente**; depoimentos Jennifer/Marco/Lucía | 🟡 |
| 39 | **Opt-in e-mail** | Campo e-mail + "1,2 millones de mujeres" + 3 avatares | Build: opt-in **sem campo de e-mail** (lead se perde) | 🔴 falta captura |
| 40 | **Opt-in consentimento marketing** | "¿Recibir consejos…?" botão "¡SÍ, CUENTO CON ESO!" | Build: tela `optin` única (sem 2º passo de consentimento) | 🟡 |
| 41 | **Plan pronto (gráfico de barras)** | "María, ¡tu Plan… está listo!"; barras cinza→laranja→verde | Build: reusa `chart_plan.svg` (linha) | 🟡🖼️ |
| 42–43 | **Raspadinha 50%** | Card dourado que **você raspa** → revela "50%" + **confete** "¡Woo hoo!" | Build: canvas **clique-para-revelar** (não raspa) + sem confete | 🟡 |
| 44–51 | **Página de vendas** | Ver bloco §4 | Ver bloco §4 | 🔴🖼️ |

---

## 4. Página de vendas — detalhe (a maior diferença)

**Spirio (controle) tem, de cima a baixo:**
1. Timer de urgência (travado em 00:00 no controle) + botão fixo "OBTENER MI PLAN"
2. **Antes/Depois** com **fotos** (mulher preocupada → confiante) + barras Vibraciones/Abundancia/Oportunidades
3. Checklist "Lo que obtienes" (8 itens)
4. **3 planos de assinatura**: 1 mês **$39.99** ($1.33/día) · 3 meses **$89.99** ($0.99/día, "MÁS POPULAR") · 6 meses **$119.99** ($0.66/día)
5. Garantia 30 dias + selos de pagamento (PayPal/Apple Pay/Visa/Mastercard/Maestro/Discover/Amex) + letra miúda de auto-renovação (EBANX, support@spiriohub.com)
6. **Sin Spirio × Con Spirio** (comparativo ✗/✓)
7. Brasão **Harvard** + stat "**284.620 mujeres**" + ilustração pétalas de rosa
8. Stats **82% / 78% / 45%** + "Como se presentó en": logos **USA Today, Forbes, WSJ, Women's Health, Healthline, Mashable** + selo prêmio "Innovación en Bienestar 2023"
9. **Calendário semanal** (SEM.1-3, ícones + minutos) sobre foto de mulher em namaste
10. Depoimentos com data (Laura S. 5.0 · Ann R. 5.0 · Elena M. 4.8)
11. FAQ (3 perguntas) + garantia + rodapé de segurança/SSL + processador EBANX

**Seu build (`Offer.tsx`) tem:** preço único $10/$20, "ACCESO DE POR VIDA", checklist, garantia 30 dias, Harvard (texto), "+284.620", stats 82/78/45, selos de pagamento (decorativos), prêmio 2023, 3 depoimentos, FAQ (3), timer 10:00 funcional.

**Gaps da oferta:**
- 🖼️ Antes/Depois com **fotos reais** (build não tem)
- 🖼️ **Logos de mídia** (USA Today/Forbes/WSJ/Women's Health/Healthline/Mashable) — build não tem
- 🖼️ Brasão Harvard como **imagem** (build é texto)
- 🖼️ Calendário semanal sobre foto + ilustração pétalas
- ✅ **FEITO** — Modelo de preço convertido pra **3 planos de assinatura recorrente** ($39.99/$89.99/$119.99, "MÁS POPULAR", auto-renovação). ($10 vitalício vira variante depois.)
- 🟡 Sin×Con, depoimentos com data — conferir se existem no build

---

## 5. Buracos de fidelidade — PRIORIZADOS

### 🔴 P0 — Estrutura/conteúdo faltando (não é só visual)
1. ✅ **FEITO** — 1º loader "Analizando tus respuestas" antes do diagnóstico (variante `simple`, sem pop-ups).
2. ✅ **FEITO** — Captura de e-mail adicionada após o loader "Creando" (usa validação de e-mail existente).
3. ✅ **FEITO** — Tela de autoridade agora cita **Universidad de California + Harvard** (falta o brasão/imagem → P1).
4. ✅ **FEITO** — Tela "métodos" alinhada ao Spirio: single com 6 cards (ícone `techniques-*` + descrição). **Verificado ao vivo.**
5. ✅ **FEITO** — Tela 25 = "¿Estás familiarizado con las técnicas de manifestación?" (No/Sí). **Verificado ao vivo.**
6. ✅ **FEITO** — 4ª fase do loader ("Plan personal") + copy dos 3 pop-ups alinhada ao Spirio.

### 🔴 P1 — Assets visuais (o grosso do trabalho)

> ✅ **Renderizadores já preparados:** `Info` aceita `bg` (arte full-bleed), `SingleScreen` vira grade de fotos quando as opções têm `img`, seleção com destaque dourado. Falta só **apontar os arquivos** (checklist abaixo) quando o coletor entregar.

**Checklist de fiação (data → arquivo em `/spirio/`):**
- [x] ✅ Hero (gênero): 2 fotos reais com cobertura — **verificado ao vivo**  (falta selo "★4,6/5" + links legais)
- [x] ✅ Idade: grade 2×2 com as 4 fotos — **verificado ao vivo**
- [x] ✅ 3 telas `info` (afirmações): lótus cósmica full-bleed — **verificado ao vivo**
- [x] ✅ Transição "¿qué deseas?": lótus na floresta/lago (`bg`)
- [x] ✅ Prova social: mapa-múndi (`bg`)
- [x] ✅ Oferta: antes/depois com 2 fotos reais — **verificado ao vivo**
- [x] ✅ Autoridade (UC+Harvard): 2 brasões — **verificado ao vivo**
- [x] ✅ Diagnóstico: foto `diagnosis-nora2-woman` — **verificado ao vivo**
- [x] ✅ Pillars/Plan: foto `plan-field-woman` — **verificado ao vivo**
- [x] ✅ Oferta (decorativos): brasão Harvard + selo prêmio + calendário + painted-woman — **verificado ao vivo**
- [x] ✅ **Polish resolvido:** `.screenwrap` faz o frame preencher a altura → arte `info` full-screen + CTA no rodapé (todas as telas)
- [ ] Métodos (16): ícones `techniques-1..6` — **depende da decisão de conteúdo**

### ✅ Verificação end-to-end (funil percorrido ao vivo em localhost)
Gênero (fotos) → idade (grade) → info (lótus full-screen) → escalas → nome → deseo (floresta) → meta → consciencia → **loader "Analizando" SEM pop-ups** → diagnóstico (foto) → autoridade (2 brasões) → dejar atrás → métodos → pilares (foto campo) → tiempo → mapa-múndi → sentir → predição → **loader "Creando" 4 fases + 3 pop-ups Sí/No (copy do Spirio)** → captura e-mail → opt-in → plan (gráfico) → raspadinha → **oferta (3 planos assinatura + antes/depois fotos + Harvard + prêmio + calendário)**. Tudo renderizando fiel. 🎯

### 🟡 P2 — Interações e polish
11. **Raspadinha** de verdade (raspar o canvas) + **confete**.
12. **Diagnóstico**: adicionar a foto + refinar medidor.
13. **Gráficos** de predição (linha exponencial + barras) mais fiéis.
14. **Transição 2 tempos** "Antes de continuar… → ¿qué deseas?" com animação.

---

## 6. Bugs do PRÓPRIO Spirio — decidir: replicar ou corrigir?

O controle não é perfeito. Como o alvo é "igual ao Spirio", você escolhe se clona o defeito ou melhora:

| Bug no Spirio | Status |
|---|---|
| **Timer travado em 00:00** na página de vendas | ✅ Build usa timer funcional (10:00) |
| **Adjetivos no masculino** ("enojado", "seguro") mesmo com persona feminina | ✅ **CORRIGIDO** — reescritos em gênero-neutro |
| **Título trocado** na tela de métodos | ✅ **CORRIGIDO** — título coerente ("¿Cuál de estos métodos te llama más?") |
| `"_"` cru nas afirmações | Mantido (é o estilo "preencha a lacuna" do original) |
| **Contador some** depois de 18/21 | Indiferente — mantido simples |

### ✅ Rodada final — 4 itens resolvidos e verificados ao vivo
1. Métodos (icon-list) + familiaridade alinhados ao Spirio
2. Adjetivos gênero-neutro nas afirmações/sentimentos/oferta + depoimentos da oferta femininos
3. Abertura: selo **★ 4,6/5** (header + rodapé) + 3 links legais (Términos/Privacidad/Cookies)
4. Pool de toasts de prova social ampliado (14 variações, estilo Spirio)

---

## 7. Inventário de assets a produzir

> ✅ **DECIDIDO:** reusar as **imagens do Spirio** (baixadas para `public/spirio/`). Fidelidade máxima; risco de copyright aceito pelo dono.

- **Fotos de pessoas:** homem ~35 / mulher ~40 (gênero); 4 mulheres por faixa etária; mulher assustada (diagnóstico); mulher meditando em campo dourado; mulher em namaste; ~12 avatares p/ mapa-múndi; antes/depois (preocupada→confiante).
- **Artes de fundo:** lótus cósmica com mandala; lótus na floresta/lago; ilustração pétalas de rosa; mapa-múndi estilizado.
- **Brasões/logos:** Universidad de California, Harvard Medical School, USA Today, Forbes, WSJ, Women's Health, Healthline, Mashable, selo laurel "Prêmio 2023".
- **Elementos:** selo Trustpilot "4,6/5", ícones dos 6 métodos, calendário semanal.

---

## 8. Próximos passos sugeridos

1. **Confirmar decisão B** (oferta: $10 vitalício vs. clonar assinatura recorrente).
2. **Decidir origem dos assets** (stock / IA / reusar do Spirio) — trava o P1.
3. Atacar **P0** (estrutura) primeiro — é rápido e mexe só em código/copy.
4. Depois **P1** (assets) — o grosso, depende do passo 2.
5. **P2** (polish de interação) por último.
6. Decidir os **bugs herdados** (§6) — recomendo corrigir todos menos o contador.
