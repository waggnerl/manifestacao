"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { GOALS, GoalKey, SCREENS } from "@/lib/screens";
import { resolveSonido } from "@/lib/brand";

interface Answers {
  [key: string]: string | string[];
}

interface FunnelCtx {
  i: number;
  answers: Answers;
  name: string;
  email: string;
  goals: GoalKey[];
  goal: GoalKey | null;
  total: number;
  sonido: string;
  checkoutHref: string | null;
  next: () => void;
  back: () => void;
  setAnswer: (key: string, value: string | string[]) => void;
  setName: (v: string) => void;
  setEmail: (v: string) => void;
  setGoals: (keys: GoalKey[]) => void;
  fill: (s?: string) => string;
  goalWord: string;
}

const Ctx = createContext<FunnelCtx | null>(null);

export function useFunnel() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useFunnel must be used within FunnelProvider");
  return c;
}

export function FunnelProvider({
  children,
  sonido,
  checkoutHref = null,
}: {
  children: React.ReactNode;
  sonido?: string;
  checkoutHref?: string | null;
}) {
  const sonidoVal = sonido ?? resolveSonido(null);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goals, setGoalsState] = useState<GoalKey[]>([]);

  const goal = goals[0] ?? null;
  const total = SCREENS.length;

  const next = useCallback(() => {
    setI((v) => (v < SCREENS.length - 1 ? v + 1 : v));
  }, []);
  const back = useCallback(() => {
    setI((v) => (v > 0 ? v - 1 : v));
  }, []);
  const setAnswer = useCallback((key: string, value: string | string[]) => {
    setAnswers((a) => ({ ...a, [key]: value }));
  }, []);
  const setGoals = useCallback((keys: GoalKey[]) => {
    setGoalsState(keys);
    setAnswers((a) => ({ ...a, goals: keys }));
  }, []);

  const goalWord = goal ? GOALS[goal].word : "lo que deseas";

  const fill = useCallback(
    (s?: string) =>
      (s || "").replaceAll("{goal}", goalWord).replaceAll("{name}", name || "tú"),
    [goalWord, name]
  );

  const value = useMemo<FunnelCtx>(
    () => ({
      i,
      answers,
      name,
      email,
      goals,
      goal,
      total,
      sonido: sonidoVal,
      checkoutHref,
      next,
      back,
      setAnswer,
      setName,
      setEmail,
      setGoals,
      fill,
      goalWord,
    }),
    [i, answers, name, email, goals, goal, total, sonidoVal, checkoutHref, next, back, setAnswer, setGoals, fill, goalWord]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
