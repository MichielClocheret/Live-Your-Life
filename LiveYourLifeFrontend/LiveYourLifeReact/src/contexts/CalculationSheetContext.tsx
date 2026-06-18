import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createSheet, getSheetByPlayerId, updateSheet } from "../services/calculationsheetService";
import { usePlayer } from "./PlayerContext";

type CalcState = {
  netSalary: string;
  netSalaryPartner: string;
  housingRentOrLoan: string;
  otherLivingExpenses: string;

  transportPurchaseAmount: string;
  transportMonthlyCost: string;
  transportCarInsurance: string;

  insFire: string;
  insFamily: string;
  insHospitalisation: string;
  insAccident: string;

  budgetBalancePerMonth: string;

  totalCareerPhase1: string;

  supportParentsPartner: string;
  oneTimePurchaseCosts: string;
  total2StartBudget: string;

  subtotal3_left: string;
  subtotal3_div: string;
  subtotal3_right: string;

  currentAccount: string;
  savingsAccount: string;
  investmentFund: string;

  total3_50YearsOld: string;

  bbCareerPhase2_left: string;
  bbCareerPhase2_right: string;

  impactEvent1: string;
  impactEvent2: string;
  impactEvent3: string;

  total4: string;

  returnSaving: string;
  returnInvesting: string;
  impactInflation: string;

  total5: string;
};

type CalcContextValue = {
  state: CalcState;
  setField: (key: keyof CalcState, value: string) => void;
  reset: () => void;
};

const initial: CalcState = {
  netSalary: "",
  netSalaryPartner: "",
  housingRentOrLoan: "",
  otherLivingExpenses: "",
  transportPurchaseAmount: "",
  transportMonthlyCost: "",
  transportCarInsurance: "",
  insFire: "",
  insFamily: "",
  insHospitalisation: "",
  insAccident: "",
  budgetBalancePerMonth: "",
  totalCareerPhase1: "",
  supportParentsPartner: "",
  oneTimePurchaseCosts: "",
  total2StartBudget: "",
  subtotal3_left: "",
  subtotal3_div: "",
  subtotal3_right: "",
  currentAccount: "",
  savingsAccount: "",
  investmentFund: "",
  total3_50YearsOld: "",
  bbCareerPhase2_left: "",
  bbCareerPhase2_right: "",
  impactEvent1: "",
  impactEvent2: "",
  impactEvent3: "",
  total4: "",
  returnSaving: "",
  returnInvesting: "",
  impactInflation: "",
  total5: "",
};

const toDecimal = (s: string): number | null => {
  const n = parseFloat(s.replace(/[^\d.,-]/g, "").replace(",", "."));
  return isNaN(n) ? null : n;
};

function stateToSheetFields(s: CalcState) {
  return {
    f1Total: toDecimal(s.totalCareerPhase1),
    f2MonthlySalary: toDecimal(s.netSalary),
    f2PartnerMonthlySalary: toDecimal(s.netSalaryPartner),
    f2Housingcost: toDecimal(s.housingRentOrLoan),
    f2OtherLivingExpenses: toDecimal(s.otherLivingExpenses),
    f2TsPurchaseamount: toDecimal(s.transportPurchaseAmount),
    f2TsMonthlyCost: toDecimal(s.transportMonthlyCost),
    f2TsCarinsurance: toDecimal(s.transportCarInsurance),
    f2InsFire: toDecimal(s.insFire),
    f2InsFamily: toDecimal(s.insFamily),
    f2InsHospitalisation: toDecimal(s.insHospitalisation),
    f2InsAccident: toDecimal(s.insAccident),
    f2FsParents: toDecimal(s.supportParentsPartner),
    f2OneTimePurchaseCost: toDecimal(s.oneTimePurchaseCosts),
    f2Startbudget: toDecimal(s.total2StartBudget),
    f2Subtotal: toDecimal(s.subtotal3_left),
    f2CurrentAccount: toDecimal(s.currentAccount),
    f2SavingsAccount: toDecimal(s.savingsAccount),
    f2InvestmentFund: toDecimal(s.investmentFund),
    f3Subtotals: toDecimal(s.total3_50YearsOld),
    f3BudgetBalanceF2: toDecimal(s.bbCareerPhase2_left),
    f3ImpactEc1: toDecimal(s.impactEvent1),
    f3ImpactEc2: toDecimal(s.impactEvent2),
    f3ImpactEc3: toDecimal(s.impactEvent3),
    f3Total4: toDecimal(s.total4),
    f3Returnsaving: toDecimal(s.returnSaving),
    f3ReturnInvesting: toDecimal(s.returnInvesting),
    f3ImpactInflation: toDecimal(s.impactInflation),
    f3Total: toDecimal(s.total5),
  };
}

const Ctx = createContext<CalcContextValue | null>(null);

export const CalculationSheetProvider = ({ children }: { children: React.ReactNode }) => {
  const { playerId } = usePlayer();
  const [state, setState] = useState<CalcState>(initial);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isInitialized = useRef(false);
  const sheetIdRef = useRef<string | null>(null);
  const stateRef = useRef<CalcState>(initial);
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
            totalCareerPhase1: sheet.f1Total != null ? String(sheet.f1Total) : prev.totalCareerPhase1,
            netSalary: sheet.f2MonthlySalary != null ? String(sheet.f2MonthlySalary) : prev.netSalary,
            netSalaryPartner: sheet.f2PartnerMonthlySalary != null ? String(sheet.f2PartnerMonthlySalary) : prev.netSalaryPartner,
            housingRentOrLoan: sheet.f2Housingcost != null ? String(sheet.f2Housingcost) : prev.housingRentOrLoan,
            otherLivingExpenses: sheet.f2OtherLivingExpenses != null ? String(sheet.f2OtherLivingExpenses) : prev.otherLivingExpenses,
            transportPurchaseAmount: sheet.f2TsPurchaseamount != null ? String(sheet.f2TsPurchaseamount) : prev.transportPurchaseAmount,
            transportMonthlyCost: sheet.f2TsMonthlyCost != null ? String(sheet.f2TsMonthlyCost) : prev.transportMonthlyCost,
            transportCarInsurance: sheet.f2TsCarinsurance != null ? String(sheet.f2TsCarinsurance) : prev.transportCarInsurance,
            insFire: sheet.f2InsFire != null ? String(sheet.f2InsFire) : prev.insFire,
            insFamily: sheet.f2InsFamily != null ? String(sheet.f2InsFamily) : prev.insFamily,
            insHospitalisation: sheet.f2InsHospitalisation != null ? String(sheet.f2InsHospitalisation) : prev.insHospitalisation,
            insAccident: sheet.f2InsAccident != null ? String(sheet.f2InsAccident) : prev.insAccident,
            supportParentsPartner: sheet.f2FsParents != null ? String(sheet.f2FsParents) : prev.supportParentsPartner,
            oneTimePurchaseCosts: sheet.f2OneTimePurchaseCost != null ? String(sheet.f2OneTimePurchaseCost) : prev.oneTimePurchaseCosts,
            total2StartBudget: sheet.f2Startbudget != null ? String(sheet.f2Startbudget) : prev.total2StartBudget,
            subtotal3_left: sheet.f2Subtotal != null ? String(sheet.f2Subtotal) : prev.subtotal3_left,
            currentAccount: sheet.f2CurrentAccount != null ? String(sheet.f2CurrentAccount) : prev.currentAccount,
            savingsAccount: sheet.f2SavingsAccount != null ? String(sheet.f2SavingsAccount) : prev.savingsAccount,
            investmentFund: sheet.f2InvestmentFund != null ? String(sheet.f2InvestmentFund) : prev.investmentFund,
            total3_50YearsOld: sheet.f3Subtotals != null ? String(sheet.f3Subtotals) : prev.total3_50YearsOld,
            bbCareerPhase2_left: sheet.f3BudgetBalanceF2 != null ? String(sheet.f3BudgetBalanceF2) : prev.bbCareerPhase2_left,
            impactEvent1: sheet.f3ImpactEc1 != null ? String(sheet.f3ImpactEc1) : prev.impactEvent1,
            impactEvent2: sheet.f3ImpactEc2 != null ? String(sheet.f3ImpactEc2) : prev.impactEvent2,
            impactEvent3: sheet.f3ImpactEc3 != null ? String(sheet.f3ImpactEc3) : prev.impactEvent3,
            total4: sheet.f3Total4 != null ? String(sheet.f3Total4) : prev.total4,
            returnSaving: sheet.f3Returnsaving != null ? String(sheet.f3Returnsaving) : prev.returnSaving,
            returnInvesting: sheet.f3ReturnInvesting != null ? String(sheet.f3ReturnInvesting) : prev.returnInvesting,
            impactInflation: sheet.f3ImpactInflation != null ? String(sheet.f3ImpactInflation) : prev.impactInflation,
            total5: sheet.f3Total != null ? String(sheet.f3Total) : prev.total5,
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
        } catch {
          return;
        }
      }

      try {
        await updateSheet(sheetIdRef.current, stateToSheetFields(stateRef.current));
      } catch {
        // silently ignore
      }
    }, 600);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [state]);

  const setField = useCallback((key: keyof CalcState, value: string) => {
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

  const value = useMemo<CalcContextValue>(() => {
    return { state, setField, reset };
  }, [state, setField, reset]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useCalculationSheet = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCalculationSheet must be used inside CalculationSheetProvider");
  return ctx;
};
