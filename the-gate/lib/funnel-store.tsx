"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { GateId } from "./gates";

export interface FunnelState {
  gateChoice: GateId | null;
  finalGate: GateId | null;
  calibrationValues: Record<string, number>;
  resilienceValues: Record<string, number>;
  archetypeId: string | null;
}

const EMPTY_STATE: FunnelState = {
  gateChoice: null,
  finalGate: null,
  calibrationValues: {},
  resilienceValues: {},
  archetypeId: null,
};

const STORAGE_KEY = "the-gate:funnel-session";

interface FunnelContextValue {
  state: FunnelState;
  ready: boolean;
  setGateChoice: (id: GateId) => void;
  setCalibrationValue: (itemId: string, value: number) => void;
  setResilienceValue: (itemId: string, value: number) => void;
  setFinalGate: (id: GateId) => void;
  setArchetypeId: (id: string) => void;
  reset: () => void;
}

const FunnelContext = createContext<FunnelContextValue | null>(null);

function loadState(): FunnelState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    return { ...EMPTY_STATE, ...JSON.parse(raw) };
  } catch {
    return EMPTY_STATE;
  }
}

export function FunnelProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FunnelState>(EMPTY_STATE);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(loadState());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, ready]);

  const value = useMemo<FunnelContextValue>(
    () => ({
      state,
      ready,
      setGateChoice: (id) => setState((s) => ({ ...s, gateChoice: id, finalGate: id })),
      setCalibrationValue: (itemId, val) =>
        setState((s) => ({ ...s, calibrationValues: { ...s.calibrationValues, [itemId]: val } })),
      setResilienceValue: (itemId, val) =>
        setState((s) => ({ ...s, resilienceValues: { ...s.resilienceValues, [itemId]: val } })),
      setFinalGate: (id) => setState((s) => ({ ...s, finalGate: id })),
      setArchetypeId: (id) => setState((s) => ({ ...s, archetypeId: id })),
      reset: () => setState(EMPTY_STATE),
    }),
    [state, ready]
  );

  return <FunnelContext.Provider value={value}>{children}</FunnelContext.Provider>;
}

export function useFunnel(): FunnelContextValue {
  const ctx = useContext(FunnelContext);
  if (!ctx) throw new Error("useFunnel must be used within FunnelProvider");
  return ctx;
}
