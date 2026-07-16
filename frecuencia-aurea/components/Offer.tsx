"use client";

import React, { useEffect, useState } from "react";
import { useFunnel } from "./FunnelContext";
import { IC } from "./icons";
import { BRAND } from "@/lib/brand";

const gains = [
  "Entiende por qué tu energía se traba",
  "Un plan claro para cambiar cada día",
  "Libera bloqueos en el amor y el dinero",
  "Sal de la escasez hacia la abundancia",
  "Reprograma tu subconsciente",
  "Vive tu versión “con suerte”",
  "Las personas correctas llegan a tu vida",
  "Siéntete con más ligereza, seguridad y magnetismo",
];
const sinL = [
  "Atrapado/a en la escasez",
  "Positividad forzada",
  "Aferrarte, perseguir",
  "Piensas de un modo, actúas al revés",
  "“La suerte no es para mí”",
  "Los mismos ciclos de siempre",
];
const conL = [
  "La abundancia fluye",
  "Mente centrada",
  "Elegir desde tu valor",
  "Pensamientos y acciones alineados",
  "Más dinero, apoyo y oportunidades",
  "Tu vida entera cambia",
];
const testi: [string, string, string][] = [
  ["Laura S.", "Hace 1 día", "No me daba cuenta de cuánto bloqueo interno estaba frenando mis manifestaciones. Desde que empecé me siento más fuerte, enfocada y con los pies en la tierra, y las oportunidades fluyen con más facilidad."],
  ["Ann R.", "Hace 1 semana", "Antes me sentía atrapada en un ciclo de estrés y pensamientos excesivos. Dejé de perseguir y empecé a recibir: estoy más presente y siento una paz más profunda."],
  ["Elena M.", "Hace 2 meses", "No creía en la manifestación hasta que me sentí completamente estancada. Las técnicas me ayudaron a identificar bloqueos muy arraigados y a reprogramar mi mentalidad. Ahora estoy alineada con una vibración más alta."],
];
const faq: [string, string][] = [
  ["¿Y si ya probé otros métodos y no funcionaron?", "Esto no es un método más — es un cambio en tu energía. Une la sabiduría ancestral de Oriente con la ciencia moderna para alinear mente, cuerpo y espíritu. Está personalizado para tu tipo energético, para que manifiestes con alineación real y no con esfuerzo."],
  ["¿Y si no tengo suficiente fuerza de voluntad?", "El plan te ayuda a fortalecerte paso a paso, para que no dependas tanto de tu fuerza de voluntad al inicio. Estamos aquí para apoyarte y mantener tu motivación durante todo el proceso."],
  ["¿Y si siento inquietud al empezar?", "Empezar algo nuevo puede asustar, pero el plan es fácil de entender y seguir. Dividimos tu camino en pasos diarios de 5 a 10 minutos que sí puedes cumplir."],
];

const AVATARS = ["#e8c67a", "#7ddb9e", "#b48ad6"];

function fmt(t: number) {
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}

// Timer isolado num componente leaf: só ELE re-renderiza a cada segundo, então
// os botões de compra não remontam e a ligação do checkout Hotmart não se perde.
function Countdown({ className }: { className?: string }) {
  const [t, setT] = useState(600);
  useEffect(() => {
    const iv = setInterval(() => setT((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(iv);
  }, []);
  return <span className={className}>{fmt(t)}</span>;
}

export function Offer() {
  const { name, goalWord, sonido, checkoutHref } = useFunnel();
  const gw = goalWord;
  const Cap = gw.charAt(0).toUpperCase() + gw.slice(1);

  // Botão de compra. Com checkout configurado (link resolvido no servidor pelo
  // ?s=) → <a> que redireciona pra página hospedada da Hotmart (botão "Comprar
  // agora" fixo lá deles). A UTMify anexa as UTMs no href. Som sem produto →
  // botão inerte, não quebra o teste de nome chiclete.
  const BuyBtn = ({
    className,
    style,
    label,
  }: {
    className: string;
    style?: React.CSSProperties;
    label: string;
  }) =>
    checkoutHref ? (
      <a className={className} style={style} href={checkoutHref}>
        {label}
      </a>
    ) : (
      <button className={className} style={style} disabled>
        {label}
      </button>
    );

  const PriceCard = () => (
    <div className="ocard">
      <div className="obadge">ACCESO DE POR VIDA</div>
      <div className="oprice">
        <span className="ood">$20</span>
        <span className="onew">$10</span>
      </div>
      <div className="oper">pago único · sin suscripción, sin cobros recurrentes</div>
      <div className="feat">
        <span className="t">{IC.check}</span>
        <span>Frecuencias guiadas + ritual de 10 min al día</span>
      </div>
      <div className="feat">
        <span className="t">{IC.check}</span>
        <span>Plan personalizado para atraer {gw}</span>
      </div>
      <div className="feat">
        <span className="t">{IC.check}</span>
        <span>Acceso de por vida — pagas una vez, es tuyo para siempre</span>
      </div>
      <BuyBtn className="cta" style={{ marginTop: 14 }} label="Obtener mi plan por $10" />
    </div>
  );

  return (
    <>
      <div className="cobar">
        <Countdown className="cotimer" />
        <BuyBtn className="cobar-btn" label="Obtener mi plan" />
      </div>

      <div className="codisc">
        <span className="ic" style={{ verticalAlign: "-.16em" }}>
          {IC.gift}
        </span>{" "}
        Descuento especial: −50%
      </div>

      <div className="okick">🎧 Escucha {sonido}</div>
      <h1 style={{ textAlign: "left", fontSize: 20 }}>
        {name || "Tú"}, tu plan de alta vibración para atraer <span className="hl">{gw}</span>
      </h1>

      <div className="oba">
        <div className="oba-col">
          <div className="oba-h now">Ahora</div>
          <div className="oba-fig dim">
            <img src="/spirio/offer-beforeafter-nora3-now.webp" alt="" />
          </div>
          <div className="oba-m">
            <div className="oba-lb">
              <span>Vibración</span>
              <b className="lo">Baja</b>
            </div>
            <div className="obar lo">
              <i style={{ width: "16%" }} />
              <span className="knob" style={{ left: "16%" }} />
            </div>
          </div>
          <div className="oba-m">
            <div className="oba-lb">
              <span>{Cap}</span>
              <b className="lo">Bloqueada</b>
            </div>
            <div className="obar lo">
              <i style={{ width: "12%" }} />
              <span className="knob" style={{ left: "12%" }} />
            </div>
          </div>
          <div className="oba-m">
            <div className="oba-lb">
              <span>Oportunidades</span>
              <b className="lo">Estancadas</b>
            </div>
            <div className="obar lo">
              <i style={{ width: "20%" }} />
              <span className="knob" style={{ left: "20%" }} />
            </div>
          </div>
        </div>
        <div className="oba-col">
          <div className="oba-h goal">Objetivo</div>
          <div className="oba-fig">
            <img src="/spirio/offer-beforeafter-nora1-goal.webp" alt="" />
          </div>
          <div className="oba-m">
            <div className="oba-lb">
              <span>Vibración</span>
              <b className="hi">Alta</b>
            </div>
            <div className="obar hi">
              <i style={{ width: "92%" }} />
              <span className="knob" style={{ left: "92%" }} />
            </div>
          </div>
          <div className="oba-m">
            <div className="oba-lb">
              <span>{Cap}</span>
              <b className="hi">En flujo</b>
            </div>
            <div className="obar hi">
              <i style={{ width: "88%" }} />
              <span className="knob" style={{ left: "88%" }} />
            </div>
          </div>
          <div className="oba-m">
            <div className="oba-lb">
              <span>Oportunidades</span>
              <b className="hi">Apareciendo</b>
            </div>
            <div className="obar hi">
              <i style={{ width: "90%" }} />
              <span className="knob" style={{ left: "90%" }} />
            </div>
          </div>
        </div>
      </div>

      <div className="ochips">
        <div className="ochip bad">
          <span>Patrón actual</span>
          <b>Miedo, ciclos nocivos</b>
        </div>
        <div className="ochip good">
          <span>Lo que quieres</span>
          <b style={{ textTransform: "capitalize" }}>{gw}</b>
        </div>
      </div>

      <div className="opromo">
        <span>
          🎟️ Tu descuento del <b>50%</b> se aplicó
        </span>
        <Countdown className="opromo-t" />
      </div>

      <PriceCard />

      <div className="osec">
        <h3 className="oh3">Lo que obtienes</h3>
        <div className="olist">
          {gains.map((g) => (
            <div className="oli" key={g}>
              <span className="ok">{IC.check}</span>
              {g}
            </div>
          ))}
        </div>
      </div>

      <div className="osec">
        <div className="ocmp">
          <div className="ocmp-c sin">
            <div className="ocmp-h">Sin {BRAND}</div>
            {sinL.map((x) => (
              <div className="ocmp-r" key={x}>
                <span className="xi">{IC.x}</span>
                {x}
              </div>
            ))}
          </div>
          <div className="ocmp-c con">
            <div className="ocmp-h">Con {BRAND}</div>
            {conL.map((x) => (
              <div className="ocmp-r" key={x}>
                <span className="ci">{IC.check}</span>
                {x}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="oquote">
        <img className="oquote-logo" src="/spirio/offer-harvard-logo.webp" alt="Harvard" />
        <div>
          Una investigación de <b>Harvard Medical School</b> muestra que las personas espirituales
          son más felices y saludables.
        </div>
      </div>

      <div className="osec center">
        <img className="oresults-img" src="/spirio/offer-results-painted-woman.webp" alt="" />
        <div className="obig">+284.620 personas</div>
        <p className="sub">obtuvieron grandes resultados</p>
        <div className="ostats">
          <div>
            <b>82%</b>
            <span>elevaron su vibración en 4 semanas</span>
          </div>
          <div>
            <b>78%</b>
            <span>alcanzaron su pico de abundancia</span>
          </div>
          <div>
            <b>45%</b>
            <span>tenían su energía bloqueada al inicio</span>
          </div>
        </div>
      </div>

      <div className="osec center">
        <p className="oeye">Como visto en</p>
        <div className="oaward">
          <img className="oaward-logo" src="/spirio/offer-award-logo.webp" alt="" />
          <span>Nominado · Premio de Innovación · Producto de Bienestar 2023</span>
        </div>
      </div>

      <div className="osec">
        <h3 className="oh3">Tu plan de 7 días</h3>
        <img className="ocal-img" src="/spirio/offer-calendar-woman.webp" alt="" />
      </div>

      <div className="osec">
        <h3 className="oh3">Lo que dice la gente</h3>
        {testi.map((tt, i) => {
          const av = AVATARS[i % 3];
          const ini = tt[0]
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2);
          return (
            <div className="otesti" key={tt[0]}>
              <div className="otesti-top">
                <div className="ava" style={{ background: `linear-gradient(135deg,${av},#2c1c5c)` }}>
                  {ini}
                </div>
                <div className="otesti-id">
                  <b>{tt[0]}</b>
                  <div className="otesti-meta">5,0 · {tt[1]}</div>
                </div>
                <span className="stars">★★★★★</span>
              </div>
              <p>{tt[2]}</p>
            </div>
          );
        })}
      </div>

      <div className="osec">
        <h3 className="oh3">Preguntas frecuentes</h3>
        {faq.map((f) => (
          <details className="ofaq" key={f[0]}>
            <summary>{f[0]}</summary>
            <p>{f[1]}</p>
          </details>
        ))}
      </div>

      <PriceCard />

      <div className="oguar2">
        <div className="oguar-badge">
          90<small>días</small>
        </div>
        <div>
          <b>Garantía de devolución de 90 días</b>
          <p>¡Creemos en tu éxito! Mira resultados en 4 semanas o te devolvemos tu dinero.</p>
        </div>
      </div>

      <div className="otrust">
        <div className="otrust-i">
          <b>
            <span className="ti">{IC.lock}</span> Tus datos están seguros
          </b>
          <span>No vendemos ni alquilamos tu información personal.</span>
        </div>
        <div className="otrust-i">
          <b>
            <span className="ti">{IC.shield}</span> Pago seguro
          </b>
          <span>Todo cifrado y transmitido con protocolo SSL.</span>
        </div>
      </div>

      <div className="opay">
        <span className="ti">{IC.lock}</span> Pago seguro <span>VISA</span>
        <span>Mastercard</span>
        <span>PayPal</span>
        <span>Amex</span>
      </div>

      <div className="spacer" />
    </>
  );
}
