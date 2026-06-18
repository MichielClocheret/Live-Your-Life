import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createSheet, getSheetByPlayerId, updateSheet } from "../services/calculationsheetService";
import { usePlayer } from "./PlayerContext";

type Calc2State = {
  netSalary: string;
  housingRentOrLoan: string;
  otherLivingExpenses: string;

  transportPurchaseAmount: string;
  transportMonthlyCost: string;
  transportCarInsurance: string;

  insFire: string;
  insFamily: string;
  insHospitalisation: string;
  insAccident: string;

  workExperienceMonths: string;
  studentJobSave: string;
  supportParents: string;
  oneTimePurchaseCosts: string;
};

type Calc2ContextValue = {
  state: Calc2State;
  setField: (key: keyof Calc2State, value: string) => void;
  reset: () => void;
};

const initial: Calc2State = {
  netSalary: "",
  housingRentOrLoan: "",
  otherLivingExpenses: "",
  transportPurchaseAmount: "",
  transportMonthlyCost: "",
  transportCarInsurance: "",
  insFire: "",
  insFamily: "",
  insHospitalisation: "",
  insAccident: "",
  workExperienceMonths: "",
  studentJobSave: "",
  supportParents: "",
  oneTimePurchaseCosts: "",
};

const toDecimal = (s: string): number | null => {
  const n = parseFloat(s.replace(/[^\d.,-]/g, "").replace(",", "."));
  return isNaN(n) ? null : n;
};

function stateToSheetFields(s: Calc2State) {
  return {
    f1MonthlyNetSalary: toDecimal(s.netSalary),
    f1Housingcost: toDecimal(s.housingRentOrLoan),
    f1OtherLivingExpenses: toDecimal(s.otherLivingExpenses),
    f1TsPurchaseamount: toDecimal(s.transportPurchaseAmount),
    f1TsMonthlyCost: toDecimal(s.transportMonthlyCost),
    f1TsCarInsurance: toDecimal(s.transportCarInsurance),
    f1InsFire: toDecimal(s.insFire),
    f1InsFamily: toDecimal(s.insFamily),
    f1InsHospitalisation: toDecimal(s.insHospitalisation),
    f1InsAccident: toDecimal(s.insAccident),
    f1StudentJobSave: toDecimal(s.studentJobSave),
    f1FsParents: toDecimal(s.supportParents),
    f1OneTimePurchaseCost: toDecimal(s.oneTimePurchaseCosts),
  };
}

const Ctx = createContext<Calc2ContextValue | null>(null);

export const CalculationSheet2Provider = ({ children }: { children: React.ReactNode }) => {
  const { playerId } = usePlayer();
  const [state, setState] = useState<Calc2State>(initial);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isInitialized = useRef(false);
  const sheetIdRef = useRef<string | null>(null);
  const stateRef = useRef<Calc2State>(initial);
  stateRef.current = state;

  // On mount (or when playerId becomes available): fetch the sheet for this player from DB.
  useEffect(() => {
    if (!playerId) return;

    getSheetByPlayerId(playerId)
      .then((sheet) => {
        if (sheet) {
          sheetIdRef.current = sheet.id;
          setState((prev) => ({
            ...prev,
            netSalary: sheet.f1MonthlyNetSalary != null ? String(sheet.f1MonthlyNetSalary) : prev.netSalary,
            housingRentOrLoan: sheet.f1Housingcost != null ? String(sheet.f1Housingcost) : prev.housingRentOrLoan,
            otherLivingExpenses: sheet.f1OtherLivingExpenses != null ? String(sheet.f1OtherLivingExpenses) : prev.otherLivingExpenses,
            transportPurchaseAmount: sheet.f1TsPurchaseamount != null ? String(sheet.f1TsPurchaseamount) : prev.transportPurchaseAmount,
            transportMonthlyCost: sheet.f1TsMonthlyCost != null ? String(sheet.f1TsMonthlyCost) : prev.transportMonthlyCost,
            transportCarInsurance: sheet.f1TsCarInsurance != null ? String(sheet.f1TsCarInsurance) : prev.transportCarInsurance,
            insFire: sheet.f1InsFire != null ? String(sheet.f1InsFire) : prev.insFire,
            insFamily: sheet.f1InsFamily != null ? String(sheet.f1InsFamily) : prev.insFamily,
            insHospitalisation: sheet.f1InsHospitalisation != null ? String(sheet.f1InsHospitalisation) : prev.insHospitalisation,
            insAccident: sheet.f1InsAccident != null ? String(sheet.f1InsAccident) : prev.insAccident,
            studentJobSave: sheet.f1StudentJobSave != null ? String(sheet.f1StudentJobSave) : prev.studentJobSave,
            supportParents: sheet.f1FsParents != null ? String(sheet.f1FsParents) : prev.supportParents,
            oneTimePurchaseCosts: sheet.f1OneTimePurchaseCost != null ? String(sheet.f1OneTimePurchaseCost) : prev.oneTimePurchaseCosts,
          }));
        }
        isInitialized.current = true;
      })
      .catch(() => {
        isInitialized.current = true;
      });
  }, [playerId]);

  // Auto-save to DB on state change (debounced 600ms)
  useEffect(() => {
    if (!isInitialized.current) return;

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      if (!sheetIdRef.current) {
        if (!playerId) return;
        try {
          const created = await createSheet(playerId); // backend is idempotent
          sheetIdRef.current = created.id;
        } catch (err) {
          console.error('[Sheet2] createSheet failed:', err);
          return;
        }
      }

      try {
        await updateSheet(sheetIdRef.current, stateToSheetFields(stateRef.current));
      } catch (err) {
        console.error('[Sheet2] updateSheet failed:', err);
      }
    }, 600);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [state, playerId]);

  const setField = useCallback((key: keyof Calc2State, value: string) => {
    setState((prev) => {
      if (prev[key] === value) return prev;
      if (!isInitialized.current) isInitialized.current = true;
      return { ...prev, [key]: value };
    });
  }, []);

  const reset = useCallback(() => {
    setState(initial);
    isInitialized.current = false;
    sheetIdRef.current = null;
  }, []);

  const value = useMemo<Calc2ContextValue>(() => {
    return { state, setField, reset };
  }, [state, setField, reset]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useCalculationSheet2 = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCalculationSheet2 must be used inside CalculationSheet2Provider");
  return ctx;
};
