"use client";

import React from "react";
import { SCREENS } from "@/lib/screens";
import { FunnelProvider, useFunnel } from "./FunnelContext";
import {
  Hero,
  Info,
  SingleScreen,
  ScaleScreen,
  MultiScreen,
  InputScreen,
  GoalScreen,
  Consciousness,
  Diagnosis,
  Pillars,
  Prediction,
  Plan,
} from "./screens";
import { Loading } from "./Loading";
import { Discount } from "./Discount";
import { Offer } from "./Offer";
import { Toasts } from "./Toasts";

function CurrentScreen() {
  const { i } = useFunnel();
  const s = SCREENS[i];
  switch (s.type) {
    case "hero":
      return <Hero s={s} />;
    case "info":
      return <Info s={s} />;
    case "single":
      return <SingleScreen s={s} />;
    case "scale":
      return <ScaleScreen s={s} />;
    case "multi":
      return <MultiScreen s={s} />;
    case "input":
      return <InputScreen s={s} />;
    case "goal":
      return <GoalScreen />;
    case "consciousness":
      return <Consciousness />;
    case "diagnosis":
      return <Diagnosis />;
    case "pillars":
      return <Pillars />;
    case "prediction":
      return <Prediction />;
    case "loading":
      return <Loading s={s} />;
    case "plan":
      return <Plan />;
    case "discount":
      return <Discount />;
    case "offer":
      return <Offer />;
    default:
      return null;
  }
}

function FunnelInner() {
  const { i, total, back } = useFunnel();
  const progress = Math.round((i / (total - 1)) * 100);
  const count = SCREENS[i].n || (i === 0 ? "★ 4,6/5" : "");
  return (
    <div className="frame">
      <div className="hdr">
        <button
          className="back"
          onClick={back}
          style={{ visibility: i > 0 ? "visible" : "hidden" }}
          aria-label="Volver"
        >
          ←
        </button>
        <div className="count">{count}</div>
      </div>
      <div className="bar">
        <i style={{ width: `${progress}%` }} />
      </div>
      <div className="screenwrap">
        <div className="screen" key={i}>
          <CurrentScreen />
        </div>
      </div>
      <Toasts />
    </div>
  );
}

export function Funnel({
  sonido,
  checkoutHref,
}: {
  sonido: string;
  checkoutHref: string | null;
}) {
  return (
    <FunnelProvider sonido={sonido} checkoutHref={checkoutHref}>
      <FunnelInner />
    </FunnelProvider>
  );
}
