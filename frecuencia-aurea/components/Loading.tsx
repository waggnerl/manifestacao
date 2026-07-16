"use client";

import React, { useEffect, useRef, useState } from "react";
import { Screen } from "@/lib/screens";
import { useFunnel } from "./FunnelContext";
import { FreqIcon } from "./icons";

const TABS = ["Metas", "Perfil", "Calidad de vibración", "Plan personal"];
const T: [string, string, string][] = [
  ["Transformador", "Jennifer A.", '"En pocas semanas noté un cambio real en mi energía."'],
  ["Claridad", "Marco R.", '"Diez minutos al día hicieron toda la diferencia."'],
  ["Enfoque", "Lucía M.", '"Por fin siento que atraigo en lugar de perseguir."'],
];
const POP: [string, string][] = [
  ["¿A menudo priorizas las necesidades de los demás sobre las tuyas?", "Ajustamos tu plan según tu respuesta"],
  ["¿A menudo te preocupa el dinero y el futuro?", "La constancia es lo que reajusta tu frecuencia"],
  ["¿Sientes que a veces la vida simplemente pasa?", "Lo creamos a partir de tus respuestas"],
];
const THRESHOLDS: [number, number][] = [
  [30, 0],
  [62, 1],
  [88, 2],
];

export function Loading({ s }: { s: Screen }) {
  const { next, fill } = useFunnel();
  const simple = !!s.simple;
  const [p, setP] = useState(0);
  const [tiIndex, setTiIndex] = useState(0);
  const [popup, setPopup] = useState<number | null>(null);

  const pRef = useRef(0);
  const pausedRef = useRef(false);
  const shownRef = useRef<Record<number, boolean>>({});
  const doneRef = useRef(false);

  // testemunhos rotativos
  useEffect(() => {
    const t = setInterval(() => setTiIndex((v) => v + 1), 1900);
    return () => clearInterval(t);
  }, []);

  // progresso + pop-ups
  useEffect(() => {
    const iv = setInterval(() => {
      if (pausedRef.current || doneRef.current) return;
      let np = pRef.current + 1.6 + Math.random() * 2.4;
      if (np >= 100) np = 100;
      pRef.current = np;
      setP(np);

      if (!simple) {
        for (const [thr, ix] of THRESHOLDS) {
          if (np >= thr && !shownRef.current[ix]) {
            shownRef.current[ix] = true;
            pausedRef.current = true;
            setPopup(ix);
            return;
          }
        }
      }
      if (np >= 100) {
        doneRef.current = true;
        clearInterval(iv);
        setTimeout(next, 600);
      }
    }, 90);
    return () => clearInterval(iv);
  }, [next, simple]);

  function answer() {
    setPopup(null);
    pausedRef.current = false;
  }

  const ai = p < 28 ? 0 : p < 52 ? 1 : p < 78 ? 2 : 3;
  const t = T[tiIndex % T.length];

  return (
    <>
      <h1 style={{ fontSize: 20, marginTop: 14 }}>{fill(s.title)}</h1>
      {!simple ? (
        <div className="ltabs">
          {TABS.map((tab, i) => (
            <span key={tab} className={`ltab ${i <= ai ? "on" : ""}`}>
              {tab}
            </span>
          ))}
        </div>
      ) : null}
      <div className="lbar">
        <i style={{ width: `${p}%` }} />
      </div>
      <div className="lpct">{Math.round(p)}%</div>
      {!simple ? (
        <div className="tpcard">
          <div className="tp-stars">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <span className="tp-s" key={i}>
                  ★
                </span>
              ))}
            <b className="tp-lb">Trustpilot</b>
          </div>
          <div className="tp-h">
            <b>{t[0]}</b>
            <span>{t[1]}</span>
          </div>
          <p>{t[2]}</p>
        </div>
      ) : null}
      <div className="spacer" />

      {popup !== null ? (
        <div className="modal-bg">
          <div className="modal">
            <div className="modal-ic">
              <FreqIcon />
            </div>
            <h2 className="modal-q">{POP[popup][0]}</h2>
            {POP[popup][1] ? <p className="sub">{POP[popup][1]}</p> : null}
            <div className="modal-btns">
              <button className="mbtn no" onClick={answer}>
                No
              </button>
              <button className="mbtn yes" onClick={answer}>
                Sí
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
