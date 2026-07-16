# Especificação de Geração — Funil/Quiz estilo "Spirio"

> **Objetivo deste documento:** servir de *briefing técnico completo* para que outro modelo/IA (ou dev) recrie o funil do zero, sem precisar ver o site original. Descreve **design system, componentes, comportamento de cada tela, lógica de estado, timing e assets**. É autocontido.
>
> **Nicho:** manifestação / "alta vibração" / lei da atração (público feminino, faixa 35–65).
> **Formato:** funil de quiz mobile-first (tela cheia, uma pergunta por vez) que termina numa **página de vendas com assinatura recorrente**.
> **Idioma:** português (BR). Alguns rótulos técnicos ficam em inglês (ver gráfico Hawkins).
> **Referência de conteúdo verbatim:** ver `referencia_quiz_spirio.md` (transcrição literal). Este arquivo foca no **como construir**.

---

## 0. Como ler este documento

- Cada tela tem um bloco padronizado:
  - **ID** · **Tipo** (componente) · **Progresso** (contador) · **Copy** (texto exato) · **Interação** (o que o clique faz) · **Dado capturado** · **Transição** (próxima tela).
- Marcadores de cor: 🟦 pergunta · 🟨 interstício de copy · 🟥 elemento de venda · ⏳ sistema (loading/transição).
- `{name}` e `{goal}` são variáveis preenchidas com as respostas do usuário (nome digitado e objetivo escolhido).

---

## 1. Sistema de design (design system)

### 1.0 Tokens REAIS (medidos do DOM/CSS — fonte de verdade)

> Estes valores foram extraídos com `getComputedStyle` do site real (não estimados). Onde houver conflito com as tabelas "aproximadas" mais abaixo, **valem estes**.

**Stack:** Next.js (`_next/static/...`) + **vanilla-extract** (classes hasheadas tipo `_15zh5lb0`; **não é Tailwind**). Página client-side.

**Fonte:** **Poppins** (Google Fonts), pesos carregados: 300, 400, 500, 600, 700. `font-family: "Poppins", sans-serif`.

**Cores (valores reais):**
| Token | rgb | hex |
|---|---|---|
| Fundo base (html/body) | `rgb(20,19,25)` | `#141319` |
| Fundo `main` (com glow) | gradiente | `linear-gradient(199deg, #141319 7.23%, #141319 65.21%, #2A0F3C~ )` (roxo no fim → glow inferior) |
| Texto primário | `rgb(255,255,255)` | `#FFFFFF` |
| Texto secundário/subtítulo | `rgb(195,177,200)` | `#C3B1C8` (lavanda acinzentado) |
| Âmbar de destaque (palavras no H1) | `rgb(255,205,76)` | `#FFCD4C` |
| Verde (CTA + estado selecionado) | `rgb(34,126,100)` | `#227E64` |
| Borda de opção (não selecionada) | `rgba(255,255,255,0.4)` | branco 40% |
| Fundo de opção | `rgba(20,19,25,0.2)` | base 20% |
| Barra de progresso (trilho) | `rgba(255,255,255,0.1)` | branco 10% |
| Barra de progresso (preenchida) | `rgb(255,255,255)` | `#FFFFFF` |

**Tipografia (valores reais):**
| Elemento | Fonte / tamanho / peso / line-height / tracking |
|---|---|
| H1 (títulos de tela) | Poppins **24px** / **500** / lh **36px** / letter-spacing **-0.72px** / centralizado / branco |
| Subtítulo | Poppins **14px** / 400 / lh **24px** / ls **-0.42px** / `#C3B1C8` / centralizado |
| Texto de opção | Poppins **16px** / **500** / branco |
| Texto do CTA | Poppins **16px** / **600** / lh 24px / branco |

**Dimensões e espaçamento (valores reais):**
| Elemento | Valor |
|---|---|
| Largura da coluna de conteúdo | **max-width 528px** (centralizada) |
| Padding do container `main` | **24px 16px 16px** (topo / laterais / base) |
| Header | altura **64px**, padding lateral **24px** |
| Barra de progresso | altura **~2px**, logo abaixo do header (top ≈ 62px), largura total |
| Card de opção | **border-radius 16px**, padding **20px 24px**, altura ~**66px**, borda **1px** |
| Gap entre opções | **8px** |
| Botão CTA | **border-radius 16px**, altura **56px**, **max-width 360px** (mais estreito que a coluna), sem sombra |
| Card de gênero/idade (label verde) | border-radius **16px** |
| Contador "X/21" | dentro do `<header>`, canto direito |

**Observações estruturais:**
- Telas de opção única (afirmações, gênero, idade) são `<button>` que **auto-avançam** ao clique (sem CTA).
- O estado selecionado usa o verde `#227E64` (mesmo do CTA e das barras verdes de gênero).
- Assets de imagem (fotos, nebulosa, gráficos) não vieram como `<img>` inline nas telas de texto (provavelmente `background-image`/`next/image` sob demanda); URLs exatas não capturadas — ver §6 para briefing de recriação.

---

### 1.1 Tema e fundo
- **Tema:** dark, imersivo. Fundo base **quase preto com leve tom azul/roxo** (`#0D0D12`–`#101018`).
- **Glow de fundo:** em telas de input/resultado (nome, e-mail, raspadinha, "plano pronto") há um **brilho gradiente magenta/roxo no canto inferior esquerdo**, às vezes com **amarelo/dourado no inferior direito**.
- **Interstícios de copy:** fundo **cósmico/nebulosa** (roxos, verdes, partículas douradas) com **silhueta de pessoa meditando ao centro** e **anéis concêntricos de luz** irradiando da cabeça. Um ícone de "onda sonora" (≈ `|ı|ı|`) aparece acima do título em vários deles.
- **Tela do nome (cinematográfica):** fundo de **floresta ao amanhecer** com raios de luz e silhueta ao centro.
- **"Seu plano pessoal ganhando forma":** **foto de mulher meditando em campo, luz dourada (golden hour)**.

### 1.2 Cores funcionais
| Uso | Cor aprox. |
|---|---|
| Fundo base | `#0D0D12` |
| Card/opção (padrão) | `#15151C` com borda `#2A2A35` |
| Card/opção (selecionado) | leve gradiente roxo + borda mais clara |
| **CTA primário** ("Continuar"/"OBTER MEU PLANO") | verde esmeralda `#1E8E5A`→`#17A06A`, texto branco bold, cantos ~12px |
| Texto de ênfase (headline highlight) | dourado/âmbar `#E0AE52` |
| Alerta negativo ("MODO DE ESCASSEZ") | card vermelho `#6E2A2A` / ícone `#E24C4C` |
| Barra de progresso (preenchida) | gradiente âmbar/dourado |
| Selo "MAIS POPULAR" | faixa âmbar `#E8B24E`, texto escuro |
| Radio marcado (multi-select / fases) | círculo preenchido âmbar/laranja com ✓ |
| Painel "Com a Spirio" | roxo `#3A2A4E` + checks âmbar |
| Painel "Sem a Spirio" | cinza escuro + ✕ cinza |
| Raspadinha (fechada) | gradiente dourado |
| Raspadinha (revelada) | texto vermelho/rosa sobre rosa claro |

### 1.3 Tipografia
- **Wordmark "Spirio":** serifada, elegante (topo esquerdo, sempre visível), com sufixo pequeno "| QUIZ".
- **Títulos (H1) das telas:** sans-serif limpa, peso médio, centralizada; **palavras-chave em âmbar**.
- **Subtítulos/apoio:** sans-serif, cinza claro, menor, centralizado.
- **Corpo/legendas:** sans-serif, cinza médio.

### 1.4 Layout base (mobile-first)
- Coluna de conteúdo **centralizada**, largura máx ~420–460px (mesmo no desktop fica centralizado com laterais vazias).
- **Header fixo no topo:** seta "voltar" (←) à esquerda, wordmark "Spirio | QUIZ" ao centro-esquerda; em algumas telas iniciais, **avaliação "⭐ 4,6 / 5"** no canto direito.
- **Barra de progresso** = linha fina no topo absoluto da tela (largura total), preenche conforme avança; **contador "X/21"** no canto superior direito nas telas contadas.
- **CTA** ancorado na parte inferior, largura da coluna, verde.

### 1.5 Animações/transições
- Transição entre telas: **fade** curto (~300–500ms).
- Telas de opção única: ao tocar, a opção **destaca** (~0.8–1.2s) e **auto-avança** (sem botão).
- Loading: **anel circular** girando ao redor da cabeça da silhueta (1ª tela) ou **barra linear por fase** (2ª tela), com número **%** contando.

---

## 2. Componentes reutilizáveis

> Defina estes componentes uma vez e reutilize. A maioria das telas é uma instância de um deles.

### C1 — `InterstitialCopy` (interstício persuasivo) 🟨
- Fundo cósmico + silhueta meditando + ícone de onda sonora acima do título.
- **Título** (com destaque âmbar em parte do texto) + **parágrafo de apoio** (cinza) + **frase de reforço em âmbar**.
- Opcional: **card/imagem** no centro (ex.: gráfico, cards de estudo).
- **CTA:** "Continuar". Sem barra de progresso avançando aqui (é copy, não pergunta).

### C2 — `SingleChoiceAutoAdvance` (escolha única, auto-avança) 🟦
- Título + subtítulo de apoio.
- Lista vertical de **2–4 opções** em cards arredondados (texto à esquerda; emoji opcional).
- **Sem botão**: tocar → destaca → auto-avança.
- Usado em: gênero, idade, todas as afirmações da escala, familiaridade, tempo diário.

### C3 — `MultiChoiceWithContinue` (múltipla escolha + botão) 🟦
- Título + subtítulo tipo "Selecione até N" ou "pode selecionar múltiplos".
- Opções com **emoji à esquerda + círculo (radio) à direita**; permite marcar N.
- **CTA "Continuar"** obrigatório.
- Usado em: objetivos, "deixar para trás" (máx 2), "como quer se sentir" (máx 2).

### C4 — `RichSingleChoice` (escolha única com descrição) 🟦
- Como C3 visualmente (emoji/ícone + título da opção **+ linha de descrição**), mas **escolha única**; usa **CTA "Continuar"**.
- Usado em: técnicas de manifestação.

### C5 — `TextInput` (campo de texto) 🟦
- Título + campo único (com ícone à esquerda) + **CTA "Continuar"** + **link "Pular"** abaixo.
- Usado em: nome, e-mail.

### C6 — `LoadingCircular` (loading com anel) ⏳
- Silhueta meditando + **anel circular %** ao redor da cabeça + label ("Analisando suas respostas…").
- Usado na 1ª análise. **Não** interrompe com pop-ups.

### C7 — `LoadingPhases` (loading multifásico) ⏳🟥
- **Título fixo** no topo + **lista de fases** (nome + barra + %); fase concluída vira **✓ âmbar**.
- Mostra **1 card de depoimento** por fase.
- Nas 3 primeiras fases, **pausa em ~45%** e abre `ModalYesNo`.
- Usado na criação do plano.

### C8 — `ModalYesNo` (micro-pergunta) 🟥
- Overlay central, card claro pequeno.
- **Eyebrow:** "Para seguir em frente, especifique"
- **Pergunta** (bold) + 2 botões: **Não** / **Sim** (pílulas claras).
- Ao responder, fecha e **retoma o loading**.

### C9 — `TestimonialCard` (depoimento) 🟥
- 5 estrelas (verdes, estilo Trustpilot) + **título em bold** + **nota (ex.: 5.0)** + **nome (ex.: "Susan K.")** à direita + **tempo ("Há 1 dia")** + **parágrafo**.

### C10 — `ResultCard` (card de diagnóstico/comparativo) 🟥
- Card escuro com título, medidor/gráfico e linhas de "chave: valor".

### C11 — `PlanCard` (card de plano/preço) 🟥
- Radio à esquerda + **nome do plano** + **preço riscado/cheio** + **pílula de preço/dia** à direita; variante com faixa "MAIS POPULAR".

### C12 — `Header` / `ProgressBar` / `CTAButton` / `Timer` (globais)
- Header (§1.4). ProgressBar (linha topo). CTAButton (verde). Timer (contagem regressiva no topo da página de vendas).

---

## 3. Máquina de estados / fluxo

### 3.1 Ordem completa das telas
1. `gender` (C2) 🟦
2. `age` (C2, 1/21) 🟦
3. `intro_declaracoes` (C1) 🟨
4. `stmt_energia` (C2, 2/21) 🟦
5. `stmt_sucesso` (C2, 3/21) 🟦
6. `stmt_culpa` (C2, 4/21) 🟦
7. `stmt_raiva` (C2, 5/21) 🟦
8. `stmt_relembrar` (C2, 6/21) 🟦
9. `stmt_intencoes` (C2, 7/21) 🟦
10. `stmt_pior` (C2, 8/21) 🟦
11. `intro_esperar_pior` (C1) 🟨
12. `stmt_critico` (C2, 9/21) 🟦
13. `stmt_emocoes` (C2, 10/21) 🟦
14. `stmt_duvido` (C2, 11/21) 🟦
15. `stmt_atencoes` (C2, 12/21) 🟦
16. `stmt_evito` (C2, 13/21) 🟦
17. `intro_autoconscientes` (C1) 🟨
18. `name` (C5) 🟦
19. `cinematic_pergunte` (C1, 2 telas) 🟨
20. `goals` (C3, 14/21) 🟦
21. `intro_mente_vibracoes` (C1 + gráfico) 🟨
22. `loading_analise` (C6) ⏳
23. `result_vibracao` (C10) 🟥
24. `familiaridade` (C2) 🟦
25. `intro_nao_e_magia` (C1 + 2 cards) 🟨
26. `deixar_para_tras` (C3, 15/21, máx 2) 🟦
27. `tecnicas` (C4, 16/21) 🟦
28. `intro_plano_forma` (C1 + imagem c/ rótulos) 🟨
29. `tempo_diario` (C2, 17/21) 🟦
30. `intro_nao_sozinho` (C1 + mapa) 🟨
31. `sentimento_futuro` (C3, 18/21, máx 2) 🟦
32. `intro_grafico_previsao` (C1 + gráfico) 🟨
33. `loading_plano` (C7 + C8 ×3 + C9 ×4) ⏳🟥
34. `email` (C5) 🟥
35. `optin_marketing` (C1 variante 2-botões) 🟥
36. `result_plano_pronto` (C10 + gráfico barras) 🟥
37. `scratch_desconto` (raspadinha + confetti) 🟥
38. `sales_page` (página longa) 🟥
39. `checkout` (fora do escopo — dados de pagamento)

> **Observação de numeração:** o contador "X/21" aparece só nas telas 🟦 "contadas"; interstícios e loadings não incrementam. Por isso vai de 1/21 (idade) a 18/21 (sentimento) com saltos.

### 3.2 Estado acumulado (querystring)
Cada resposta é anexada à URL como parâmetro (útil para tracking e retomada). Exemplo real de acúmulo:
```
?user_id=<uuid>&gen_type=female&age=35-49&energy=Often&name=Maria&attract=Abundance&email=<enc>
```
- `gen_type` = female | male
- `age` = 18-34 | 35-49 | 50-64 | 65+
- `energy` = resposta da 1ª afirmação (ex.: Often) — as demais afirmações também são salvas
- `name` = texto
- `attract` = objetivo (ex.: Abundance)
- `email` = urlencoded
- Cada tela também carrega `screen=<uuid>` (id da tela atual).

### 3.3 Regras de interação (resumo)
- **Auto-avança (C2):** gênero, idade, todas as afirmações, familiaridade, tempo diário.
- **Requer "Continuar" (C3/C4/C5):** objetivos, deixar para trás, técnicas, sentimento, nome, e-mail.
- **Interstícios (C1):** sempre "Continuar" (o `optin_marketing` é a exceção com 2 botões).

### 3.4 Ramificação (branching)
- **Não confirmado.** O funil aparenta ser **linear** para todas as respostas; a personalização visível é por **substituição de variáveis** (`{name}`, `{goal}`) e possivelmente ajuste de imagens por `gen_type`/`age`. **Não foi testado** se respostas diferentes (ex.: "nunca" nas afirmações, gênero masculino) trocam blocos de copy. Assuma linear + variáveis, salvo teste posterior.

---

## 4. Especificação tela a tela

> Copy = texto **exato**. Onde houver `{var}`, é dinâmico.

### 🟦 `gender` — C2
- **Copy H1:** "Torne-se uma pessoa de alta vibração **& manifeste seus sonhos na realidade**" (destaque âmbar na 2ª parte)
- **Sub:** "Escolha uma opção para começar"
- **Opções (cards com foto + barra verde + chevron):** `masculino` · `feminino`
- **Selo abaixo:** "QUIZ DE 1 MINUTO"
- **Header direito:** ⭐ 4,6 / 5
- **Rodapé legal:** "Ao clicar em "Masculino" ou "Feminino", você concorda com os Termos de Uso e Serviço, a Política de Privacidade e a Política de Cookies" (links sublinhados)
- **Interação:** tocar card → auto-avança · **Dado:** `gen_type` · **Próxima:** `age`

### 🟦 `age` — C2 · 1/21
- **H1:** "Qual é a sua idade?" · **Sub:** "Nós usamos apenas para personalização"
- **Opções (cards com foto):** `18-34` · `35-49` · `50-64` · `65+`
- **Dado:** `age` · **Próxima:** `intro_declaracoes`

### 🟨 `intro_declaracoes` — C1
- **H1:** "O que atraímos é um reflexo dos sinais que enviamos com nossa mente e espírito"
- **Corpo:** "Gostaríamos que você completasse algumas declarações para entendermos a vibração do seu sinal. A seguir, vamos ajudá-lo a sintonizá-lo"
- **Reforço âmbar:** "Seja honesto para obter o resultado mais preciso"
- **CTA:** Continuar

### 🟦 `stmt_*` — C2 (afirmações 2/21 → 13/21)
- **Sub (todas):** "Selecione a palavra que melhor se encaixa em você" *(nas telas 12–13 muda para "…que melhor te representa")*
- **Opções (todas):** `sempre` · `frequentemente` · `raramente` · `nunca`
- **H1 por tela:**
  - 2/21 `stmt_energia`: "Eu _ tenho energia suficiente para fazer tudo"
  - 3/21 `stmt_sucesso`: "Eu _ espero ter sucesso quando começo a fazer algo"
  - 4/21 `stmt_culpa`: "Eu _ sinto culpa ou preocupação em excesso sobre situações passadas"
  - 5/21 `stmt_raiva`: "Eu _ me sinto com raiva e irritado por motivos pequenos às vezes"
  - 6/21 `stmt_relembrar`: "Eu _ me pego relembrando situações negativas na minha mente"
  - 7/21 `stmt_intencoes`: "Eu _ assumo que as intenções das pessoas em relação a mim são negativas"
  - 8/21 `stmt_pior`: "Eu _ espero o pior resultado antes de dar uma chance às coisas"
  - *(interstício `intro_esperar_pior` entra aqui)*
  - 9/21 `stmt_critico`: "Eu _ me critico mais do que me encorajo"
  - 10/21 `stmt_emocoes`: "Eu _ me sinto sobrecarregado por emoções que não consigo explicar"
  - 11/21 `stmt_duvido`: "Eu _ duvido das minhas habilidades, mesmo em situações nas quais sou muito competente"
  - 12/21 `stmt_atencoes`: "Eu _ me sinto desconfortável sendo o centro das atenções"
  - 13/21 `stmt_evito`: "Eu _ evito experimentar coisas novas porque temo o fracasso ou o julgamento"
- **Interação:** auto-avança · **Dado:** valor por afirmação

### 🟨 `intro_esperar_pior` — C1 (após 8/21)
- **H1:** "Esperar o pior é um mecanismo de enfrentamento"
- **Corpo:** "Nossa mente está tentando nos proteger. Ela imagina resultados negativos para mitigar o estresse de possíveis fracassos"
- **Reforço âmbar:** "O problema é que, quanto mais nos focamos em um fracasso, mais provável será que o atraímos ⚡"

### 🟨 `intro_autoconscientes` — C1 (após 13/21)
- **H1:** "Pessoas autoconscientes tendem a pensar demais em tudo"
- **Corpo:** "Pessoas inteligentes frequentemente enxergam imperfeições em suas próprias decisões, fazendo com que hesitem em vez de dar os passos que importam"
- **Reforço âmbar:** "Nós vamos ajudar você a se libertar das dúvidas e avançar em direção à vida dos seus sonhos"

### 🟦 `name` — C5
- **H1:** "Qual é o seu nome?" · **Campo:** placeholder "Seu nome" (ícone de pessoa)
- **CTA:** Continuar · **Link:** Pular · **Dado:** `name`

### 🟨 `cinematic_pergunte` — C1 (fundo floresta; 2 sub-telas em sequência)
- Tela A: "Antes de prosseguirmos, eu quero que você pergunte a si mesmo…"
- Tela B: "**{name}**, o que você realmente deseja neste momento?" (nome em âmbar)
- **CTA:** Continuar (em cada)

### 🟦 `goals` — C3 · 14/21 (múltipla)
- **H1:** "Em 2026, eu quero manifestar" · **Sub:** "Você pode selecionar múltiplos objetivos"
- **Opções:** ❤️ Amor · 🦋 Abundância · ⭐ Sucesso · 😊 Alegria · 💪 Confiança · 🤍 Vida dos sonhos
- **Dado:** `attract` (1ª/prioritária vira `{goal}`) · **CTA:** Continuar

### 🟨 `intro_mente_vibracoes` — C1 + gráfico
- **H1:** "A mente cria vibrações" · **Sub:** "A diferença entre elas molda o que atraímos para nossas vidas"
- **GRÁFICO (Mapa da Consciência / escala Hawkins):** eixo **Expansive** (topo, verde ↑) → **Destructive** (base, vermelho ↓). Linhas horizontais (ondas) por nível, do topo (retas/calmas) à base (caóticas). Rótulos em inglês, com valor numérico à direita:
  ```
  Enlightenment  700+
  Peace          600
  Joy            540
  Love           500
  Reason         400
  Acceptance     350
  Willingness    310
  Neutrality     250
  Courage        200
  Pride          175
  Anger          150
  Desire         125
  Fear           100
  Grief          75
  Apathy         50
  Guilt          30
  Shame          20
  ```
- **Legenda abaixo do gráfico:** "**Altas vibrações** trazem energia, harmonia e alegria, enquanto **baixas vibrações** podem levar a sentimentos de fadiga, tristeza ou estresse." (termos em âmbar)

### ⏳ `loading_analise` — C6
- **Label:** "Analisando suas respostas…" · **Anel:** 0% → 100% (~30–35s) · **Sem pop-ups** · **Próxima:** `result_vibracao`

### 🟥 `result_vibracao` — C10
- **H1:** "Sua vibração está **baixa**" (baixa em vermelho)
- **Card "Vibrações"** (badge topo direito: "Normal – 325Hz"):
  - **Medidor horizontal** gradiente com marcador "**Você –20**" à esquerda; régua: **BAIXO · NORMAL · MÉDIO · ALTO** (marcador na zona BAIXO)
  - **Alerta vermelho — "MODO DE ESCASSEZ"** (ícone ⚠️): "Neste momento, sua energia está presa no medo, estresse e excesso de pensamento — bloqueando o amor, o dinheiro e o fluxo que você está tentando atrair."
  - Linhas (ícone + rótulo + valor), com foto de mulher aflita à direita:
    - **Padrão atual:** Medo, ciclos negativos
    - **Como isso se manifesta:** Mesmos ciclos em dinheiro, trabalho, relacionamentos
    - **O que você quer:** {goal} (ex.: Abundância)
    - **Seu caminho para fora:** Elevando a vibração
- **CTA:** Continuar

### 🟦 `familiaridade` — C2
- **H1:** "Você está familiarizado com técnicas de manifestação?" · **Sub:** "Selecione a mais relevante"
- **Opções:** ❌ Não, na verdade não · ✅ Sim, um pouco · **Interação:** auto-avança

### 🟨 `intro_nao_e_magia` — C1 + 2 cards
- **H1:** "**Manifestação** não é magia" · **Sub:** "É uma mudança de mentalidade alinhada com a ação."
- **Card 1:** "O estudo da **Universidade da Califórnia** sugere que a visualização melhora a conectividade neural e reduz a ansiedade"
- **Card 2:** "A pesquisa da **Harvard Medical School** mostra que hábitos espirituais podem aumentar a felicidade, reduzir problemas de saúde e trazer paz à vida"

### 🟦 `deixar_para_tras` — C3 · 15/21 (máx 2)
- **H1:** "O que você quer deixar para trás?" · **Sub:** "Selecione até 2"
- **Opções:** 💳 Ansiedade financeira · 😩 Correr sob estresse · 😢 Sentindo-se solitário · 😔 Vivendo no automático · Outro · **CTA:** Continuar

### 🟦 `tecnicas` — C4 · 16/21 (escolha única c/ descrição)
- **H1:** "Quantas horas por dia você pode dedicar a si mesmo?" ⚠️ *(rótulo bugado no original — o conteúdo é de técnicas; ao gerar, corrija para algo como "Quais técnicas mais te atraem?")*
- **Sub:** "Selecione a mais relevante"
- **Opções (ícone + título + descrição):**
  - 🌀 **Batidas binaurais** — "Sons para sintonizar você na sua frequência desejada"
  - 🪶 **Práticas de liberação** — "Deixe ir os bloqueios que estão impedindo seus desejos"
  - 🌼 **Meditações guiadas** — "Visualize seu desejo como já realizado"
  - 💬 **Afirmações** — "Reprograme sua mente com palavras de poder"
  - 🔄 **Redefinições somáticas** — "Acalme seu corpo para se alinhar com seu objetivo"
  - 🎵 **Cura sonora** — "Restaure sua energia com tons de cura"
- **CTA:** Continuar

### 🟨 `intro_plano_forma` — C1 + imagem c/ rótulos
- **H1:** "Seu plano pessoal está ganhando forma" · **Sub:** "Tudo o que você escolheu agora é **parte da sua jornada de manifestação.**"
- **Imagem:** mulher meditando (golden hour) com **4 rótulos flutuantes** (ícone + texto):
  - 🌙 ACALME SUA MENTE
  - 💗 INCORPORE SEU DESEJO
  - 🌿 LIBERE OS BLOQUEIOS
  - ⚡ ATIVE SEU PODER

### 🟦 `tempo_diario` — C2 · 17/21
- **H1:** "Quantas horas por dia você pode dedicar a si mesmo?" · **Sub:** "Selecione a mais relevante"
- **Opções:** `5-10 min` · `10-15 min` · `15-20 min` · `20+ Min` · **Interação:** auto-avança

### 🟨 `intro_nao_sozinho` — C1 + mapa
- **H1:** "Você não está manifestando sozinho." · **Sub:** "Junte-se a pessoas de todo o mundo criando suas vidas dos sonhos juntas."
- **Visual:** mapa-múndi com avatares espalhados (prova social visual)

### 🟦 `sentimento_futuro` — C3 · 18/21 (máx 2)
- **H1:** "Como você quer se sentir daqui a um ano?" · **Sub:** "Selecione até 2"
- **Opções:** 🤩 Vivo e empolgado · 🥹 Orgulhoso de mim mesmo · 😌 Realmente feliz por dentro · Outro · **CTA:** Continuar

### 🟨 `intro_grafico_previsao` — C1 + gráfico
- **H1:** "O último plano que você precisará para **atrair abundância para sua vida**"
- **Sub:** "Prevemos que você atrairá abundância até **{data ≈ hoje + 1 mês}**" (data dinâmica)
- **Gráfico:** curva ascendente (vermelho→verde) sobre eixo iniciando em "julho" (mês atual)
- **Rodapé:** "*Somente para fins ilustrativos. Os resultados individuais podem variar."

### ⏳🟥 `loading_plano` — C7 (+ C8 ×3, C9 ×4)
- **Título fixo:** "Criando seu **Plano de Alta Vibração** para Atrair Abundância à Sua Vida"
- **Fases (barra + %, cada uma 0→100%, conclui com ✓ âmbar):**
  1. **Metas** — depoimento C9 "Transformador" (Jennifer A.) — **pausa ~45% → `ModalYesNo`:** "Você costuma priorizar as necessidades dos outros em vez das suas?"
  2. **Perfil** — depoimento "Absolutamente brilhante" (Susan K.) — **pausa ~45% →** "Você costuma se preocupar com dinheiro e com o futuro?"
  3. **Qualidade das vibrações** — depoimento "Sensação de liberdade" (Alex M.) — **pausa ~45% →** "Você já se sentiu como se a vida estivesse apenas passando?"
  4. **Plano pessoal** — depoimento "2ª chance" (Oliver L.) — **sem pop-up** (vai direto a 100%)
- **Modais (C8):** eyebrow "Para seguir em frente, especifique" + botões **Não / Sim**
- **CTA final (após 4 ✓):** Continue
- **Textos completos dos 4 depoimentos:** ver §7.

### 🟥 `email` — C5
- **H1:** "Insira seu e-mail para obter seu **Plano Pessoal**" · **Campo:** "Seu e-mail" (ícone envelope)
- **Prova social:** avatares + "1.2 milhões de mulheres se **juntaram a nós!**"
- **Privacidade (🔒):** "Respeitamos sua privacidade e estamos comprometidos em proteger seus dados pessoais. Enviaremos por e-mail uma cópia dos seus resultados para acesso conveniente."
- **CTA:** Continuar · **Dado:** `email`

### 🟥 `optin_marketing` — C1 variante (2 botões)
- Fundo cósmico. **H1:** "Receber **dicas de crescimento de alta vibração** e atualizações de produtos?"
- **CTA primário:** "SIM, QUERO!" · **Link recusa (abaixo):** "Eu sei tudo sobre elevar vibrações"

### 🟥 `result_plano_pronto` — C10 + gráfico barras
- **H1:** "**{name}**, seu Plano de Crescimento de Alta Vibração está pronto!"
- **Gráfico de barras crescentes:** eixo Y (baixo→cima): `4 · 20 · 24,2 · 28,4 · 34,2 · 38`; eixo X: **Sem. 1** (barra baixa vermelha) → **Sem. 2** (laranja) → **Sem. 3** (amarelo/verde) → **Sem. 4** (verde/ciano, balão "**Objetivo**" no topo)
- **Rodapé:** "*Somente para fins ilustrativos. Os resultados individuais podem variar.*"
- **CTA:** Continuar

### 🟥 `scratch_desconto` — raspadinha
- **H1:** "**Toque e Salve** na Sua Elevação de Vibrações!" · **Sub:** "A positividade é a chave para fazer progressos! Receba seu presente nosso 🎁"
- **Card raspável (dourado):** "Toque no seu desconto" → revela "**50%** de desconto no seu plano pessoal"
- **Pop-up confetti (🥳):** "**Uhuu!** Você ganhou um desconto — **50% de desconto**" · "*Este desconto será aplicado automaticamente*" · **CTA:** Continue

### 🟥 `sales_page` — ver §5

---

## 5. Página de vendas (`sales_page`) — blocos em ordem

1. **Barra superior fixa:** **Timer** (contagem regressiva — valor por sessão; cria urgência) à esquerda + botão **OBTER MEU PLANO** à direita.
2. **Headline:** "**{name}**, seu **plano de alta vibração** pessoal para atrair abundância para sua vida" · **Sub:** "Torne-se uma pessoa de alta vibração"
3. **Card Antes/Depois** (2 colunas, foto da mesma mulher triste→radiante):
   | Agora | Objetivo |
   |---|---|
   | Vibrações: **Baixo** | Vibrações: **Alto** |
   | Abundância: Bloqueado (slider baixo, vermelho) | Abundância: Em fluxo (slider alto, verde) |
   | Oportunidades: Estagnado (barras vermelhas) | Oportunidades: Aparecendo (barras verdes) |
4. **"{name}, seu plano personalizado está pronto!"** + recap: *Padrão atual → Medo, ciclos nocivos* · *O que você quer → Desejos*
5. **Planos (C11):**
   | Plano | Preço | /dia | Selo |
   |---|---|---|---|
   | 1 mês | $39.99 | $1,33/dia | (pré-selecionado) |
   | 3 meses | $89.99 | $0,99/dia | **MAIS POPULAR** |
   | 6 meses | $119.99 | $0,66/dia | — |
   - 🛡️ "Garantia de devolução de 30 dias" · **CTA: OBTER MEU PLANO**
6. **"Pague de forma segura"** + **ícones (ordem):** PayPal · Apple Pay · Visa · Mastercard · Maestro · Discover · Amex
7. **Letras miúdas:** "Ao concluir a compra, você concorda com a renovação automática da assinatura. Primeiro mês por $39.99, depois $39.99 a cada mês. Cancele no aplicativo móvel ou enviando um e-mail para support@spiriohub.com. Consulte os Termos de Uso."
8. **"O que você ganha"** (lista com checks rosa):
   - Entenda por que sua energia trava
   - Plano claro para mudar todo dia
   - Libere bloqueios no amor e no dinheiro
   - Saia da escassez para a abundância
   - Reprograme o subconsciente
   - Viva sua versão "de sorte"
   - As pessoas certas chegam à sua vida
   - Sinta-se mais leve, confiante e magnético(a)
9. **Comparativo Sem/Com a Spirio:**
   | Sem a Spirio ❌ | Com a Spirio ✅ |
   |---|---|
   | Preso/a na escassez | A abundância flui |
   | Positividade forçada | Mente centrada |
   | Apegar-se, correr atrás | Escolher pelo seu valor |
   | Pensa de um jeito, age ao contrário | Pensamentos e ações alinhados |
   | "Não sou dos(as) sortudos(as)" | Mais dinheiro, suporte e chances |
   | Os mesmos ciclos de sempre | Sua vida inteira muda |
10. **Card ciência:** "A pesquisa da **Harvard Medical School** mostra que pessoas espirituais são mais felizes & mais saudáveis"
11. **Estatísticas** ("284.620 mulheres tiveram grandes resultados"):
    - **82%** dos usuários elevaram suas vibrações em apenas 4 semanas
    - **78%** dos usuários atingiram seu pico de abundância e qualidade de vida
    - **45%** dos usuários estavam com a energia Kundalini bloqueada no início
12. **"Conforme apresentado em"** (eyebrow "Nosso programa é baseado em metodologia"): logos **USA Today · Forbes · WSJ · Women's Health · Healthline · Mashable**
13. **Prêmio:** "Spirio foi nomeado com orgulho para: **Prêmio de Inovação — Produto em Bem-Estar 2023**"
14. **"Uma versão melhor de você. Todos os dias."** · Sub "Seu plano de crescimento vibracional" · **calendário** SEM.1–3 × Dia 1–7 (ícone + minutos por célula; colunas centrais cobertas por imagem de mulher meditando — decorativo). Células visíveis:
    - SEM.1: ❤️5min · 🎯3min · 💤(coberto) · 👣(coberto) · 🧘7min · ⚖️8min · 🩷5min
    - SEM.2: 3min · 5min · (cobertos) · 🙂6min · 🔄5min · 🟢8min
    - SEM.3: 🔗5min · 🪶6min · (cobertos) · 🔑5min · 🎵7min
15. **"As pessoas amam o Spirio"** — 3 depoimentos (C9): Laura S. (5.0, Há 1 dia), Ann R. (5.0, Há 1 semana), Elena M. (4.8, Há 2 meses). **Textos completos em §7.**
16. **FAQ** "As pessoas frequentemente perguntam:" — 3 acordeões. **Textos completos em §7.**
17. **Repetição de planos + CTA** (mesmo bloco 5).
18. **Garantia/segurança:**
    - 🛡️ "**Garantia de devolução do dinheiro em 30 dias** — Acreditamos no seu sucesso! Veja resultados em 4 semanas ou devolvemos seu dinheiro! Confira mais sobre as limitações aplicáveis em nossa política de devolução."
    - 🔒 "**Suas informações estão seguras** — Não venderemos ou alugaremos suas informações de contato pessoal para qualquer fim de marketing."
    - 💳 "**Pagamento seguro** — Todas as informações são criptografadas e transmitidas sem riscos usando o protocolo Secure Socket Layer."
    - Rodapé: cobrança processada por gateway terceiro, renovação automática.

---

## 6. Assets visuais a gerar (briefing de imagem)

- **Fotos de rosto (gênero/idade):** retratos em fundo escuro, luz suave, expressão serena/confiante — 1 por gênero × faixa etária.
- **Silhueta meditando + anéis de luz:** para todos os interstícios (fundo nebulosa roxo/verde com partículas douradas).
- **Foto floresta amanhecer** (tela do nome).
- **Foto mulher meditando golden hour** (para `intro_plano_forma` e como overlay do calendário).
- **Mulher aflita (Agora) × radiante (Objetivo):** mesma pessoa, 2 estados (result_vibracao e card antes/depois).
- **Gráficos:** (a) escala Hawkins (§4); (b) curva de previsão ascendente; (c) barras Sem.1–4; (d) medidor de vibração (régua BAIXO→ALTO).
- **Mapa-múndi com avatares.**
- **Logos de mídia** (USA Today, Forbes, WSJ, Women's Health, Healthline, Mashable) e **selo de prêmio 2023**.
- **Ícones de pagamento** (7, ver §5.6).
- **Raspadinha dourada** + **confetti**.

---

## 7. Textos longos (verbatim) para reutilizar

### Depoimentos do loading (C9)
- **"Transformador" — Jennifer A. (5★):** "Eu pedi ao Spirio para ajudar a esclarecer minhas metas de vida, e ele realmente atendeu. Agora, tenho uma noção mais clara de direção e me sinto mais focado e confiante sobre o caminho de alta vibração à frente."
- **"Absolutamente brilhante" — Susan K. (5★):** "Eu frequentemente me sentia invisível e subestimado, como se minha presença não importasse. Mas o Spirio me ajudou a recuperar a confiança e me reconectar com minha força interior. Agora, me sinto verdadeiramente seguro de mim."
- **"Sensação de liberdade" — Alex M. (5★):** "Eu costumava me sentir preso em um ciclo de preocupação constante, achar difícil fazer as contas e não saber como seguir em frente. Mas após apenas algumas sessões, sinto uma sensação de liberdade e estabilidade na minha vida que não havia experimentado antes."
- **"2ª chance" — Oliver L. (5★):** "O último ano foi difícil para minha esposa e para mim. Estávamos pensando em nos divorciar. Mas graças ao Spirio, harmonizamos nosso relacionamento e nos tornamos um casal de alta vibração."

### Depoimentos da página de vendas (C9)
- **Laura S. (5.0, Há 1 dia):** "Eu não fazia ideia de quanto trauma interno estava bloqueando minhas manifestações. Com a Spirio, finalmente curei a energia que vinha carregando por anos. Assim que soltei isso, tudo começou a fluir — clareza, confiança e as coisas que eu tentava atrair apareceram com facilidade."
- **Ann R. (5.0, Há 1 semana):** "Desde que comecei a usar a Spirio, toda a minha energia em relação à abundância mudou. Parei de correr atrás e comecei a receber. As oportunidades, o dinheiro e o apoio começaram a fluir assim que me alinhei com a frequência do ter — e não da falta."
- **Elena M. (4.8, Há 2 meses):** "Eu não acreditava em manifestação até me sentir completamente travado. A Spirio me deu as ferramentas para limpar energias antigas e reprogramar minha mente. Agora me sinto alinhado, magnético e finalmente atraindo amor — em todos os sentidos."

### FAQ (acordeão)
1. **P:** "E se eu já tentei outros métodos antes e não funcionaram?"
   **R:** "Isso não é só mais um método — é uma mudança na sua energia. Nossa abordagem une a sabedoria ancestral do Oriente com a ciência moderna para alinhar mente, corpo e espírito. Foi criada para te ajudar a liberar bloqueios internos, definir intenções poderosas e ativar o teu poder pessoal de atração. Diferente de ferramentas genéricas, esse caminho é personalizado para o seu tipo energético único — para que você manifeste com alinhamento verdadeiro, e não com esforço."
2. **P:** "E se eu não tiver força de vontade suficiente para seguir meu plano?"
   **R:** "Nosso plano ajuda a se tornar mais forte, passo a passo, para que você não precise depender tanto da sua própria força de vontade no início. Estamos aqui para apoiá-lo e guiá-lo, mantendo sua motivação ao longo do processo."
3. **P:** "E se eu sentir preocupação em começar este plano?"
   **R:** "Começar algo novo pode ser assustador, mas nosso plano foi feito para ser fácil de entender e seguir. Vamos dividir sua jornada de cura em pequenos passos diários que você pode realmente fazer, e vamos apoiá-lo e incentivá-lo a continuar, mesmo quando as coisas ficarem difíceis. Além disso, você só precisa de 5 a 10 minutos por dia!"

---

## 8. Mecânica de persuasão (por que cada peça existe)

- **Micro-compromissos:** ~21 respostas rápidas de baixo atrito antes de qualquer pedido (efeito de consistência).
- **Diagnóstico negativo primeiro** ("vibração baixa / modo de escassez") → cria tensão/dor antes de oferecer solução.
- **Autoridade emprestada:** UC, Harvard, mídia, prêmio.
- **Prova social em camadas:** contadores ("1.2 milhões", "284.620"), mapa-múndi, depoimentos com estrelas/datas recentes.
- **Loading "trabalhado"** com pop-ups e depoimentos = sensação de personalização + mais micro-compromissos + tempo percebido de "processamento sério".
- **Gamificação:** raspadinha de 50% = efeito "ganhei um presente" (reciprocidade + endowment).
- **Escassez:** timer regressivo na página de preços.
- **Ancoragem de preço:** total + "por dia" (US$0,66–1,33/dia) dilui a percepção de custo; plano do meio marcado "MAIS POPULAR" (efeito chamariz).
- **Redução de risco:** garantia de 30 dias + selos de segurança.

---

## 9. Lacunas conhecidas / a validar

- **Ramificação por resposta:** não testada (ver §3.4). Assumir linear + variáveis.
- **Colunas centrais do calendário (Dia 3–5):** cobertas por imagem no original → ícones/minutos não capturados (decorativos).
- **Valor inicial do timer** e **data exata da previsão:** dinâmicos por sessão.
- **Checkout/pagamento:** fora do escopo (não percorrido).
- **Variações por `gen_type`/`age`:** imagens provavelmente trocam; textos não confirmados.
