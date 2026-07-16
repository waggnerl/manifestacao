"use client";

import React, { useEffect, useRef, useState } from "react";
import { GOALS, GoalKey, SCALE, SCALE_SUB, Screen } from "@/lib/screens";
import { useFunnel } from "./FunnelContext";
import { FreqIcon } from "./icons";

const MONTHS_ES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

function Eyebrow({ n }: { n?: string }) {
  if (!n) return null;
  return <div className="eyebrow">Pregunta {n}</div>;
}

/* ---------- HERO (gênero) ---------- */
export function Hero({ s }: { s: Screen }) {
  const { next, setAnswer, sonido } = useFunnel();
  const heroTitle = (s.title || "").replace("{sonido}", sonido);
  const cards: [string, "m" | "f", string][] = [
    ["masculino", "m", "/spirio/gender-1-william-masculino.webp"],
    ["femenino", "f", "/spirio/gender-2-emma-femenino.webp"],
  ];
  return (
    <>
      {s.eyebrow ? <div className="eyebrow kick">{s.eyebrow}</div> : null}
      <h1 dangerouslySetInnerHTML={{ __html: heroTitle }} />
      <p className="sub">{s.sub}</p>
      <div className="gender">
        {cards.map(([t, c, img]) => (
          <div
            key={t}
            className={`gcard ${c}`}
            onClick={() => {
              setAnswer("gender", t);
              next();
            }}
          >
            <img className="gphoto" src={img} alt="" />
            <div className="glabel">
              <span>{t}</span>
              <span>›</span>
            </div>
          </div>
        ))}
      </div>
      <div className="spacer" />
      <div className="herotag">
        Cuestionario de 1 minuto · <span className="rate">★ 4,6/5</span>
      </div>
      <div className="fine">
        <span>
          Al hacer clic en “Masculino” o “Femenino”, aceptas los{" "}
          <span className="lgl">Términos de Uso y Servicio</span>, la{" "}
          <span className="lgl">Política de Privacidad</span> y la{" "}
          <span className="lgl">Política de Cookies</span>.
        </span>
      </div>
    </>
  );
}

/* ---------- INFO (interstício) ---------- */
export function Info({ s }: { s: Screen }) {
  const { next, fill } = useFunnel();
  return (
    <>
      {s.bg ? (
        <img className="info-art" src={s.bg} alt="" />
      ) : (
        <img className="info-bg" src="/person_m.svg" alt="" />
      )}
      <div className="info-ic">
        <FreqIcon />
      </div>
      <h1>{fill(s.title)}</h1>
      {s.sub ? <p className="sub">{fill(s.sub)}</p> : null}
      {s.gold ? <p className="goldline">{fill(s.gold)}</p> : null}
      {s.logos ? (
        <div className="info-logos">
          {s.logos.map((l) => (
            <img key={l} src={l} alt="" />
          ))}
        </div>
      ) : null}
      <div className="spacer" />
      <button className="cta" onClick={next}>
        {s.cta}
      </button>
    </>
  );
}

/* ---------- SINGLE (auto-avança) ---------- */
export function SingleScreen({ s }: { s: Screen }) {
  const { next, setAnswer, fill } = useFunnel();
  const [sel, setSel] = useState<string | null>(null);
  function choose(t: string) {
    if (sel) return;
    setSel(t);
    setAnswer(s.key || s.q || "single", t);
    setTimeout(next, 150);
  }
  const withImg = !!s.opts?.length && s.opts.every((o) => o.img);
  const iconList = withImg && s.opts!.every((o) => o.d);
  const photos = withImg && !iconList;
  return (
    <>
      <Eyebrow n={s.n} />
      <h1>{fill(s.q)}</h1>
      {s.sub ? <p className="sub">{s.sub}</p> : null}
      {iconList ? (
        <div className="opts">
          {s.opts?.map((o) => (
            <button
              key={o.t}
              className={`opt iconrow ${sel === o.t ? "sel" : ""}`}
              onClick={() => choose(o.t)}
            >
              <img className="opt-ic" src={o.img} alt="" />
              <span className="opt-tx">
                <b>{o.t}</b>
                <small>{o.d}</small>
              </span>
            </button>
          ))}
        </div>
      ) : photos ? (
        <div className="photogrid">
          {s.opts?.map((o) => (
            <div
              key={o.t}
              className={`gcard n ${sel === o.t ? "sel" : ""}`}
              onClick={() => choose(o.t)}
            >
              <img className="gphoto" src={o.img} alt="" />
              <div className="glabel">
                <span>{o.t}</span>
                <span>›</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="opts">
          {s.opts?.map((o) => (
            <button
              key={o.t}
              className={`opt ${o.em ? "left" : ""} ${sel === o.t ? "sel" : ""}`}
              onClick={() => choose(o.t)}
            >
              {o.em ? <span className="em">{o.em}</span> : null}
              <span>{o.t}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}

/* ---------- SCALE (escala fixa, auto-avança) ---------- */
export function ScaleScreen({ s }: { s: Screen }) {
  const { next, setAnswer } = useFunnel();
  const [sel, setSel] = useState<string | null>(null);
  function choose(t: string) {
    if (sel) return;
    setSel(t);
    setAnswer(s.q || "scale", t);
    setTimeout(next, 140);
  }
  return (
    <>
      <Eyebrow n={s.n} />
      <h1>{s.q}</h1>
      <p className="sub">{SCALE_SUB}</p>
      <div className="opts">
        {SCALE.map((t) => (
          <button key={t} className={`opt ${sel === t ? "sel" : ""}`} onClick={() => choose(t)}>
            <span>{t}</span>
          </button>
        ))}
      </div>
    </>
  );
}

/* ---------- MULTI (multi-select + CTA) ---------- */
export function MultiScreen({ s }: { s: Screen }) {
  const { next, setAnswer, fill } = useFunnel();
  const [chosen, setChosen] = useState<string[]>([]);
  const max = s.max || 9;
  function toggle(t: string) {
    setChosen((prev) => {
      if (prev.includes(t)) return prev.filter((x) => x !== t);
      if (prev.length >= max) return prev;
      return [...prev, t];
    });
  }
  return (
    <>
      <Eyebrow n={s.n} />
      <h1>{fill(s.q)}</h1>
      {s.sub ? <p className="sub">{s.sub}</p> : null}
      <div className="opts">
        {s.opts?.map((o) => (
          <button
            key={o.t}
            className={`opt left ${chosen.includes(o.t) ? "sel" : ""}`}
            onClick={() => toggle(o.t)}
          >
            {o.em ? <span className="em">{o.em}</span> : null}
            <span>
              {o.t}
              {o.d ? <small>{o.d}</small> : null}
            </span>
            <span className="chk">✓</span>
          </button>
        ))}
      </div>
      <button
        className="cta"
        disabled={chosen.length < 1}
        onClick={() => {
          setAnswer(s.q || "multi", chosen);
          next();
        }}
      >
        Continuar
      </button>
    </>
  );
}

/* ---------- INPUT (nome / email) ---------- */
export function InputScreen({ s }: { s: Screen }) {
  const { next, setAnswer, setName, setEmail, fill } = useFunnel();
  const [v, setV] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const t = setTimeout(() => ref.current?.focus(), 120);
    return () => clearTimeout(t);
  }, []);
  const valid = s.input === "email" ? /.+@.+\..+/.test(v.trim()) : v.trim().length > 0;
  function submit() {
    const val = v.trim();
    if (s.key === "name") setName(val);
    if (s.key === "email") setEmail(val);
    setAnswer(s.key || "input", val);
    next();
  }
  return (
    <>
      <h1>{fill(s.q)}</h1>
      {s.sub ? <p className="sub">{s.sub}</p> : null}
      <input
        ref={ref}
        className="field"
        type={s.input}
        placeholder={s.placeholder}
        inputMode={s.input === "email" ? "email" : "text"}
        value={v}
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && valid) submit();
        }}
      />
      {s.input === "email" ? (
        <div className="fine">
          🔒 <span>Tu correo está seguro. Lo usamos solo para enviarte tu plan.</span>
        </div>
      ) : null}
      <button className="cta" disabled={!valid} onClick={submit}>
        Continuar
      </button>
      {s.skip ? (
        <button className="ghost" onClick={next}>
          Saltar
        </button>
      ) : null}
    </>
  );
}

/* ---------- GOAL (objetivo — múltipla) ---------- */
export function GoalScreen() {
  const { next, setGoals } = useFunnel();
  const [chosen, setChosen] = useState<GoalKey[]>([]);
  function toggle(k: GoalKey) {
    setChosen((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));
  }
  return (
    <>
      <div className="eyebrow">Pregunta 14/21</div>
      <h1>En 2026, quiero manifestar…</h1>
      <p className="sub">Puedes elegir varios objetivos.</p>
      <div className="opts">
        {(Object.entries(GOALS) as [GoalKey, (typeof GOALS)[GoalKey]][]).map(([k, g]) => (
          <button
            key={k}
            className={`opt left ${chosen.includes(k) ? "sel" : ""}`}
            onClick={() => toggle(k)}
          >
            <span className="em">{g.em}</span>
            <span>{g.label}</span>
            <span className="chk">✓</span>
          </button>
        ))}
      </div>
      <button
        className="cta"
        disabled={chosen.length < 1}
        onClick={() => {
          setGoals(chosen);
          next();
        }}
      >
        Continuar
      </button>
    </>
  );
}

/* ---------- CONSCIOUSNESS (escala Hawkins) ---------- */
export function Consciousness() {
  const { next } = useFunnel();
  const L: [string, string][] = [
    ["Iluminación", "700+"], ["Paz", "600"], ["Alegría", "540"], ["Amor", "500"],
    ["Razón", "400"], ["Aceptación", "350"], ["Voluntad", "310"], ["Neutralidad", "250"],
    ["Coraje", "200"], ["Orgullo", "175"], ["Ira", "150"], ["Deseo", "125"],
    ["Miedo", "100"], ["Pena", "75"], ["Apatía", "50"], ["Culpa", "30"], ["Vergüenza", "20"],
  ];
  const N = L.length, W = 150, H = 16;
  const wavePath = (i: number) => {
    const cycles = Math.max(1.5, 17 - i * 1.05);
    const amp = Math.min(6.5, 0.6 + i * 0.42);
    let d = "M0 " + H / 2;
    for (let x = 2; x <= W; x += 2) {
      const y = H / 2 + amp * Math.sin((x / W) * cycles * 2 * Math.PI);
      d += ` L${x} ${y.toFixed(1)}`;
    }
    return d;
  };
  return (
    <>
      <h1>La mente crea vibraciones</h1>
      <p className="sub">La diferencia entre ellas moldea lo que atraemos a nuestra vida.</p>
      <div className="vibcard">
        <div className="vibtop">
          <span className="exp">▲ Expansiva</span>
        </div>
        {L.map((x, i) => {
          const hue = Math.round(145 * (1 - i / (N - 1)));
          return (
            <div className="crow" key={x[0]}>
              <span className="cl">{x[0]}</span>
              <span className="cv">{x[1]}</span>
              <span className="cwave">
                <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: "100%", height: 13, display: "block" }}>
                  <path d={wavePath(i)} fill="none" stroke={`hsl(${hue} 78% 62%)`} strokeWidth="1.3" />
                </svg>
              </span>
            </div>
          );
        })}
        <div className="vibbot">
          <span className="des">▼ Destructiva</span>
        </div>
        <div className="vibtext">
          Las <b>vibraciones altas</b> traen energía, armonía y alegría, mientras que las{" "}
          <b>vibraciones bajas</b> pueden llevar a fatiga, tristeza o estrés.
        </div>
      </div>
      <div className="spacer" />
      <button className="cta" onClick={next}>
        Continuar
      </button>
    </>
  );
}

/* ---------- DIAGNOSIS ---------- */
export function Diagnosis() {
  const { next, goalWord } = useFunnel();
  return (
    <>
      <h1>
        Tu vibración está <span className="hl">baja</span>
      </h1>
      <div className="gauge">
        <div className="track">
          <div className="mk" style={{ left: "16%" }} />
        </div>
        <div className="lbls">
          <span>Bajo</span>
          <span>Normal</span>
          <span>Medio</span>
          <span>Alto</span>
        </div>
      </div>
      <div className="hz">
        Vibración normal: <b>325 Hz</b> · Tú: <b style={{ color: "var(--red)" }}>−20</b>
      </div>
      <span className="escas">⚠️ MODO DE ESCASEZ</span>
      <img className="dgphoto" src="/spirio/diagnosis-nora2-woman.webp" alt="" />
      <p className="sub" style={{ marginTop: 16 }}>
        En este momento tu energía está atrapada en el miedo, el estrés y el exceso de pensamiento —
        bloqueando el amor, el dinero y el flujo que intentas atraer.
      </p>
      <div className="dgrid">
        <div className="dg-row">
          <span>Patrón actual</span>
          <b className="lo">Miedo, ciclos negativos</b>
        </div>
        <div className="dg-row">
          <span>Cómo se manifiesta</span>
          <b>Los mismos ciclos en dinero, trabajo y relaciones</b>
        </div>
        <div className="dg-row">
          <span>Lo que quieres</span>
          <b className="g" style={{ textTransform: "capitalize" }}>
            {goalWord}
          </b>
        </div>
        <div className="dg-row">
          <span>Tu camino de salida</span>
          <b className="g">Elevar tu vibración</b>
        </div>
      </div>
      <div className="spacer" />
      <button className="cta" onClick={next}>
        Quiero elevar mi vibración
      </button>
    </>
  );
}

/* ---------- PILLARS ---------- */
export function Pillars() {
  const { next } = useFunnel();
  const p: [string, string][] = [
    ["1", "Calma tu mente"],
    ["2", "Encarna tu deseo"],
    ["3", "Libera los bloqueos"],
    ["4", "Activa tu poder"],
  ];
  return (
    <>
      <h1>Tu plan personal está tomando forma</h1>
      <p className="sub">Todo lo que elegiste ya es parte de tu camino de manifestación.</p>
      <img className="planphoto" src="/spirio/plan-field-woman-image15.webp" alt="" />
      {p.map(([n, t]) => (
        <div className="pill" key={n}>
          <span className="n">{n}</span>
          <span>{t}</span>
        </div>
      ))}
      <div className="spacer" />
      <button className="cta" onClick={next}>
        Continuar
      </button>
    </>
  );
}

/* ---------- Chart helper (prediction / plan) ---------- */
function ChartSVG({ goalWord }: { goalWord: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let alive = true;
    fetch("/chart_plan.svg")
      .then((x) => x.text())
      .then((svg) => {
        if (!alive || !ref.current) return;
        ref.current.innerHTML = svg.split("__GOAL__").join(goalWord);
        const sv = ref.current.querySelector("svg");
        if (sv) {
          sv.setAttribute("preserveAspectRatio", "xMidYMid meet");
          sv.style.width = "100%";
          sv.style.height = "auto";
          sv.style.display = "block";
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [goalWord]);
  return <div ref={ref} style={{ width: "100%", maxWidth: 320, margin: "20px auto 6px" }} />;
}

/* ---------- PREDICTION ---------- */
export function Prediction() {
  const { next, goalWord } = useFunnel();
  const [fecha, setFecha] = useState("");
  useEffect(() => {
    const d = new Date(Date.now() + 28 * 864e5);
    setFecha(`${d.getDate()} de ${MONTHS_ES[d.getMonth()]}`);
  }, []);
  return (
    <>
      <h1>
        El último plan que necesitarás para atraer <span className="hl">{goalWord}</span> a tu vida
      </h1>
      <p className="sub">
        Prevemos que atraerás {goalWord} para el <b style={{ color: "var(--gold)" }}>{fecha}</b>
      </p>
      <ChartSVG goalWord={goalWord} />
      <div className="spacer" />
      <button className="cta" onClick={next}>
        Crear mi plan
      </button>
    </>
  );
}

/* ---------- PLAN (listo) ---------- */
export function Plan() {
  const { next, goalWord, name } = useFunnel();
  return (
    <>
      <div className="eyebrow">✨ Plan listo</div>
      <h1>
        {name || "Tú"}, tu <span className="hl">Plan de Alta Vibración</span> para atraer {goalWord}{" "}
        está listo
      </h1>
      <ChartSVG goalWord={goalWord} />
      <p className="sub">Proyección de tu nivel de vibración con el ritual diario.</p>
      <div className="spacer" />
      <button className="cta" onClick={next}>
        Ver mi plan
      </button>
    </>
  );
}
