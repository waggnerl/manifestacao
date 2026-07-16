"use client";

import React, { useEffect, useRef, useState } from "react";
import { useFunnel } from "./FunnelContext";

export function Discount() {
  const { next } = useFunnel();
  const cvRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const cv = cvRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const g = ctx.createLinearGradient(0, 0, 300, 170);
    g.addColorStop(0, "#a8823f");
    g.addColorStop(0.5, "#e8c67a");
    g.addColorStop(1, "#a8823f");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 300, 170);
    ctx.fillStyle = "rgba(20,19,25,.5)";
    ctx.font = "bold 18px Poppins,sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✦ TOCA PARA REVELAR ✦", 150, 90);
  }, []);

  function reveal(e?: React.SyntheticEvent) {
    if (e && "preventDefault" in e) e.preventDefault();
    if (revealed) return;
    setRevealed(true);
  }

  return (
    <>
      <div className="glyph">🎁</div>
      <h1>Raspa tu regalo</h1>
      <p className="sub">
        La positividad es la clave del progreso. Debajo te espera un descuento especial en tu plan
        personal.
      </p>
      <div className="scratch-wrap">
        <div className="scratch-prize">
          <div className="sp-gift">🎉</div>
          <b>−50%</b>
          <span>de descuento aplicado</span>
        </div>
        <canvas
          ref={cvRef}
          className="scratch-cv"
          width={300}
          height={170}
          style={{
            transition: "opacity .55s ease",
            opacity: revealed ? 0 : 1,
            pointerEvents: revealed ? "none" : "auto",
          }}
          onClick={reveal}
          onTouchStart={reveal}
        />
      </div>
      <div className="spacer" />
      <button className="cta" disabled={!revealed} onClick={next}>
        {revealed ? "Obtener mi 50% de descuento" : "Sigue raspando…"}
      </button>
    </>
  );
}
