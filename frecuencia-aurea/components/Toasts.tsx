"use client";

import React, { useEffect, useState } from "react";

const TOASTS: [string, string, string][] = [
  ["M", "María · México", "acaba de empezar su plan"],
  ["C", "Carlos · Colombia", "elevó su vibración hoy"],
  ["+", "+127 personas", "se unieron hoy"],
  ["L", "Lucía · Argentina", "desbloqueó su abundancia"],
  ["J", "Jorge · Chile", "completó su primer ritual"],
  ["A", "Ana · Perú", "sintió el cambio en 1 semana"],
  ["S", "Sofía · España", "activó su plan personal"],
  ["V", "Valentina · Colombia", "atrajo una nueva oportunidad"],
  ["D", "Daniela · México", "empezó su ritual de 10 min"],
  ["R", "Rodrigo · Uruguay", "salió del modo escasez"],
  ["G", "Gabriela · Ecuador", "elevó su frecuencia hoy"],
  ["+", "+340 mujeres", "reprogramaron su vibración esta semana"],
  ["P", "Paula · España", "recibió su plan personalizado"],
  ["F", "Fernanda · Brasil", "sintió más calma en 3 días"],
];

export function Toasts() {
  const [toast, setToast] = useState<[string, string, string] | null>(null);
  const [out, setOut] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const pop = () => {
      if (cancelled) return;
      const t = TOASTS[Math.floor(Math.random() * TOASTS.length)];
      setOut(false);
      setToast(t);
      timers.push(setTimeout(() => setOut(true), 3500));
      timers.push(setTimeout(() => setToast(null), 4000));
    };

    const loop = () => {
      pop();
      timers.push(setTimeout(loop, 8500));
    };
    timers.push(setTimeout(loop, 3500));

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="toasts" id="toasts">
      {toast ? (
        <div className={`toast ${out ? "out" : ""}`}>
          <div className="toast-ic">{toast[0]}</div>
          <div className="toast-tx">
            <b>{toast[1]}</b>
            <span>{toast[2]}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
