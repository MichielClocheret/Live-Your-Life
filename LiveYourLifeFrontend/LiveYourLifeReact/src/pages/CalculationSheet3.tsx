import { useEffect, useMemo, useState } from "react";
import Navigation from "../components/Navigation";
import CalculationSheetBox from "../components/CalculationSheetBox";
import InfoBox from "../components/InfoBox";
import salary from "../assets/Icon-salary.png";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import "../css/CalculationSheet3.css";
import { usePhase3 } from "../contexts/Phase3Context";
import { useCalculationSheet } from "../contexts/CalculationSheetContext";
import { useCalculationSheet2 } from "../contexts/CalculationSheet2Context";
import { usePlayer } from "../contexts/PlayerContext";
import { getPlayerById } from "../services/playerService";

const onlyDigits = (s: string) => s.replace(/[^\d]/g, "");

const onlySignedInt = (s: string) => {
  const cleaned = s.replace(/[^\d-]/g, "");
  if (cleaned.startsWith("-")) return "-" + cleaned.slice(1).replace(/-/g, "");
  return cleaned.replace(/-/g, "");
};

const toInt = (s: string) => {
  const n = Number(onlyDigits(s));
  return Number.isFinite(n) ? n : 0;
};


const toSigned = (s: string) => {
  if (!s) return 0;
  const cleaned = s.replace(/[^\d-]/g, "");
  const n = Number(cleaned.startsWith("-") ? "-" + cleaned.slice(1).replace(/-/g, "") : cleaned.replace(/-/g, ""));
  return Number.isFinite(n) ? n : 0;
};

const hasNonZeroInput = (...vals: string[]) =>
  vals.some((v) => {
    const t = (v ?? "").trim();
    return t !== "" && t !== "0" && t !== "-0";
  });

// Spaarrekening 0,5% rente (bron: MatrixBeleggersprofiel)
const SAVINGS_RETURNS: { [key: number]: number } = {
  1000: 105, 2000: 210, 3000: 315, 4000: 420, 5000: 524,
  10000: 1049, 15000: 1573, 20000: 2098, 25000: 2622, 30000: 3147,
  35000: 3671, 40000: 4196, 45000: 4720, 50000: 5245, 55000: 5769,
  60000: 6294, 65000: 6818, 70000: 7343, 75000: 7867, 80000: 8392,
  85000: 8916, 90000: 9441, 95000: 9965, 100000: 10490,
};

// Beleggingsfonds Conservatief 5%
const CONSERVATIVE_RETURNS: { [key: number]: number } = {
  1000: 1653, 2000: 3307, 3000: 4960, 4000: 6613, 5000: 8266,
  10000: 16533, 15000: 24799, 20000: 33066, 25000: 41332, 30000: 49599,
  35000: 57865, 40000: 66132, 45000: 74398, 50000: 82665, 55000: 90931,
  60000: 99198, 65000: 107464, 70000: 115731, 75000: 123997, 80000: 132264,
  85000: 140530, 90000: 148797, 95000: 157063, 100000: 165330,
};

// Beleggingsfonds Neutraal 6%
const NEUTRAL_RETURNS: { [key: number]: number } = {
  1000: 2207, 2000: 4414, 3000: 6621, 4000: 8829, 5000: 11036,
  10000: 22071, 15000: 33107, 20000: 44143, 25000: 55178, 30000: 66214,
  35000: 77250, 40000: 88285, 45000: 99321, 50000: 110357, 55000: 121392,
  60000: 132428, 65000: 143464, 70000: 154499, 75000: 165535, 80000: 176571,
  85000: 187607, 90000: 198642, 95000: 209678, 100000: 220714,
};

// Beleggingsfonds Dynamisch 7%
const DYNAMIC_RETURNS: { [key: number]: number } = {
  1000: 2870, 2000: 5739, 3000: 8609, 4000: 11479, 5000: 14348,
  10000: 28697, 15000: 43045, 20000: 57394, 25000: 71742, 30000: 86091,
  35000: 100439, 40000: 114787, 45000: 129136, 50000: 143484, 55000: 157833,
  60000: 172181, 65000: 186529, 70000: 200878, 75000: 215226, 80000: 229575,
  85000: 243923, 90000: 258272, 95000: 272620, 100000: 286968,
};

// Impact inflatie 2% (negatief) — op basis van inleg (savings + investment)
const INFLATION_IMPACT: { [key: number]: number } = {
  1000: -673, 2000: -1346, 3000: -2019, 4000: -2692, 5000: -3365,
  10000: -6730, 15000: -10095, 20000: -13459, 25000: -16824, 30000: -20189,
  35000: -23554, 40000: -26919, 45000: -30284, 50000: -33649, 55000: -37013,
  60000: -40378, 65000: -43743, 70000: -47108, 75000: -50473, 80000: -53838,
  85000: -57203, 90000: -60568, 95000: -63932, 100000: -67297,
};

const getInvestmentTable = (score: number | null) => {
  if (score === null) return NEUTRAL_RETURNS;
  if (score <= 10) return CONSERVATIVE_RETURNS;
  if (score <= 30) return NEUTRAL_RETURNS;
  return DYNAMIC_RETURNS;
};


const calculateReturn = (amount: number, lookupTable: { [key: number]: number }): number => {
  if (amount === 0) return 0;
  if (lookupTable[amount]) return lookupTable[amount];

  const amounts = Object.keys(lookupTable).map(Number).sort((a, b) => a - b);
  let lower = 0;
  let upper = 0;

  for (let i = 0; i < amounts.length; i++) {
    if (amounts[i] <= amount) lower = amounts[i];
    if (amounts[i] >= amount && upper === 0) { upper = amounts[i]; break; }
  }

  if (lower === 0 && upper > 0) return Math.round(amount * (lookupTable[upper] / upper));
  if (upper === 0 && lower > 0) return Math.round(amount * (lookupTable[lower] / lower));
  if (lower === upper) return lookupTable[lower];

  const ratio = (amount - lower) / (upper - lower);
  return Math.round(lookupTable[lower] + ratio * (lookupTable[upper] - lookupTable[lower]));
};

export const CalculationSheet3 = () => {
  const navigate = useNavigate();
  const { partnerRoll, partnerSalary, partnerSupportParents } = usePhase3();
  const { state, setField } = useCalculationSheet();
  const { state: calc2 } = useCalculationSheet2();
  const { playerId } = usePlayer();
  const [investorProfile, setInvestorProfile] = useState<number | null>(null);

  // Sync partner values from dice roll
  useEffect(() => {
    if (partnerRoll === null) return;
    const salaryStr = String(partnerSalary ?? 0);
    const supportStr = String(partnerSupportParents ?? 0);
    if (state.netSalaryPartner !== salaryStr) setField("netSalaryPartner", salaryStr);
    if (state.supportParentsPartner !== supportStr) setField("supportParentsPartner", supportStr);
  }, [partnerRoll, partnerSalary, partnerSupportParents, state.netSalaryPartner, state.supportParentsPartner, setField]);

  // Auto-populate net salary + investor profile from character data
  useEffect(() => {
    if (!playerId) return;
    getPlayerById(playerId).then((player) => {
      const f2Net = player.characterPlayer?.f2NetMonthly;
      if (f2Net != null && f2Net > 0 && state.netSalary === "") {
        setField("netSalary", String(f2Net));
      }
      if (player.investorsProfile != null) {
        setInvestorProfile(player.investorsProfile);
      }
    });
  }, [playerId]);

  // All derived values — Phase 1 total is re-computed from Phase 2 context
  const computed = useMemo(() => {
    // ── 1. Total Career Phase 1 (re-computed from Phase 2 data) ──────────────
    const p2income = toInt(calc2.netSalary);
    const p2costs =
      toInt(calc2.housingRentOrLoan) +
      toInt(calc2.otherLivingExpenses) +
      toInt(calc2.transportPurchaseAmount) +
      toInt(calc2.transportMonthlyCost) +
      toInt(calc2.transportCarInsurance) +
      toInt(calc2.insFire) +
      toInt(calc2.insFamily) +
      toInt(calc2.insHospitalisation) +
      toInt(calc2.insAccident);
    const p2budget = p2income - p2costs;
    const p2months = toInt(calc2.workExperienceMonths);
    const p2hasData = hasNonZeroInput(calc2.netSalary) && p2months > 0;

    let totalCareerPhase1 = "";
    if (p2hasData) {
      const p2subtotal = Math.round(p2budget * p2months / 2);
      const p2total =
        p2subtotal +
        toInt(calc2.studentJobSave) +
        toInt(calc2.supportParents) -
        toInt(calc2.oneTimePurchaseCosts);
      totalCareerPhase1 = String(p2total);
    }

    // ── 2. Total 2 = Phase 1 total + support parents partner ────────────────
    const phase1Num = totalCareerPhase1 !== "" ? Number(totalCareerPhase1) : 0;
    const supportNum = toInt(state.supportParentsPartner);
    const hasTotal2 = totalCareerPhase1 !== "" || supportNum > 0;
    const total2StartBudget = hasTotal2 ? String(phase1Num + supportNum) : "";

    // ── 3. Total 3 = Total 2 − one-time purchase costs ──────────────────────
    const total2Num = total2StartBudget !== "" ? Number(total2StartBudget) : 0;
    const oneTimeCostsNum = toInt(state.oneTimePurchaseCosts);
    const subtotal3_left = total2StartBudget !== "" ? String(total2Num - oneTimeCostsNum) : "";
    const total3_50YearsOld = subtotal3_left;

    // ── 5. Budget balance per month ─────────────────────────────────────────
    const income = toInt(state.netSalary) + toInt(state.netSalaryPartner);
    const expenses =
      toInt(state.housingRentOrLoan) +
      toInt(state.otherLivingExpenses) +
      toInt(state.transportPurchaseAmount) +
      toInt(state.transportMonthlyCost) +
      toInt(state.transportCarInsurance) +
      toInt(state.insFire) +
      toInt(state.insFamily) +
      toInt(state.insHospitalisation) +
      toInt(state.insAccident);

    const shouldCalcBudget =
      hasNonZeroInput(
        state.netSalary,
        state.housingRentOrLoan,
        state.otherLivingExpenses,
        state.transportPurchaseAmount,
        state.transportMonthlyCost,
        state.transportCarInsurance,
        state.insFire,
        state.insFamily,
        state.insHospitalisation,
        state.insAccident
      ) || (state.netSalaryPartner?.trim() !== "" && state.netSalaryPartner?.trim() !== "0");

    const budgetBalanceNum = income - expenses;
    const budgetBalancePerMonth = shouldCalcBudget ? String(budgetBalanceNum) : "";

    // ── 6. Budget career phase 2 × 240 ──────────────────────────────────────
    const bbCareerPhase2_left = budgetBalancePerMonth;
    const bbCareerPhase2_right =
      budgetBalancePerMonth !== "" ? String(budgetBalanceNum * 240) : "";

    // ── 7. Impact event cards ────────────────────────────────────────────────
    const impactSum =
      toSigned(state.impactEvent1) +
      toSigned(state.impactEvent2) +
      toSigned(state.impactEvent3);

    // ── 8. Total 4 ───────────────────────────────────────────────────────────
    const total3Num = total3_50YearsOld !== "" ? Number(total3_50YearsOld) : 0;
    const bbRightNum = bbCareerPhase2_right !== "" ? Number(bbCareerPhase2_right) : 0;
    const shouldCalcTotal4 =
      total3_50YearsOld !== "" ||
      bbCareerPhase2_right !== "" ||
      hasNonZeroInput(state.impactEvent1, state.impactEvent2, state.impactEvent3);
    const total4 = shouldCalcTotal4 ? String(total3Num + bbRightNum + impactSum) : "";

    // ── 9. Returns ───────────────────────────────────────────────────────────
    const savingsAmount = toInt(state.savingsAccount);
    const returnSavingStr =
      savingsAmount > 0 ? String(calculateReturn(savingsAmount, SAVINGS_RETURNS)) : "";

    const investmentAmount = toInt(state.investmentFund);
    const investmentTable = getInvestmentTable(investorProfile);
    const returnInvestingStr =
      investmentAmount > 0 ? String(calculateReturn(investmentAmount, investmentTable)) : "";

    // ── currentAccount = Total 3 − Savings − Investment ──────────────────────
    const currentAccount = total3_50YearsOld !== ""
      ? String(total3Num - savingsAmount - investmentAmount)
      : "";

    // ── Impact inflatie op savings + investment (inleg) ───────────────────────
    const inleg = savingsAmount + investmentAmount;
    const impactInflationStr =
      inleg > 0 ? String(Math.abs(calculateReturn(inleg, INFLATION_IMPACT))) : "";

    // ── 10. Total 5 ──────────────────────────────────────────────────────────
    const shouldCalcTotal5 =
      total4 !== "" || returnSavingStr !== "" || returnInvestingStr !== "" || impactInflationStr !== "";
    const total4Num = total4 !== "" ? Number(total4) : 0;
    const returnSavingNum = returnSavingStr !== "" ? Number(returnSavingStr) : 0;
    const returnInvestingNum = returnInvestingStr !== "" ? Number(returnInvestingStr) : 0;
    const impactInflationNum = impactInflationStr !== "" ? Number(impactInflationStr) : 0;
    const total5 = shouldCalcTotal5
      ? String(total4Num + returnSavingNum + returnInvestingNum - impactInflationNum)
      : "";

    return {
      totalCareerPhase1,
      total2StartBudget,
      subtotal3_left,
      total3_50YearsOld,
      currentAccount,
      budgetBalancePerMonth,
      bbCareerPhase2_left,
      bbCareerPhase2_right,
      total4,
      returnSaving: returnSavingStr,
      returnInvesting: returnInvestingStr,
      impactInflation: impactInflationStr,
      total5,
    };
  }, [
    // Phase 2 data
    calc2.netSalary,
    calc2.housingRentOrLoan,
    calc2.otherLivingExpenses,
    calc2.transportPurchaseAmount,
    calc2.transportMonthlyCost,
    calc2.transportCarInsurance,
    calc2.insFire,
    calc2.insFamily,
    calc2.insHospitalisation,
    calc2.insAccident,
    calc2.workExperienceMonths,
    calc2.studentJobSave,
    calc2.supportParents,
    calc2.oneTimePurchaseCosts,
    // Phase 3 state
    state.supportParentsPartner,
    state.oneTimePurchaseCosts,
    state.netSalary,
    state.netSalaryPartner,
    state.housingRentOrLoan,
    state.otherLivingExpenses,
    state.transportPurchaseAmount,
    state.transportMonthlyCost,
    state.transportCarInsurance,
    state.insFire,
    state.insFamily,
    state.insHospitalisation,
    state.insAccident,
    state.impactEvent1,
    state.impactEvent2,
    state.impactEvent3,
    state.savingsAccount,
    state.investmentFund,
    investorProfile,
  ]);

  // Sync all computed values to state (for DB persistence)
  useEffect(() => {
    if (state.totalCareerPhase1 !== computed.totalCareerPhase1) setField("totalCareerPhase1", computed.totalCareerPhase1);
    if (state.total2StartBudget !== computed.total2StartBudget) setField("total2StartBudget", computed.total2StartBudget);
    if (state.subtotal3_left !== computed.subtotal3_left) setField("subtotal3_left", computed.subtotal3_left);
    if (state.total3_50YearsOld !== computed.total3_50YearsOld) setField("total3_50YearsOld", computed.total3_50YearsOld);
    if (state.currentAccount !== computed.currentAccount) setField("currentAccount", computed.currentAccount);
    if (state.budgetBalancePerMonth !== computed.budgetBalancePerMonth) setField("budgetBalancePerMonth", computed.budgetBalancePerMonth);
    if (state.bbCareerPhase2_left !== computed.bbCareerPhase2_left) setField("bbCareerPhase2_left", computed.bbCareerPhase2_left);
    if (state.bbCareerPhase2_right !== computed.bbCareerPhase2_right) setField("bbCareerPhase2_right", computed.bbCareerPhase2_right);
    if (state.total4 !== computed.total4) setField("total4", computed.total4);
    if (state.returnSaving !== computed.returnSaving) setField("returnSaving", computed.returnSaving);
    if (state.returnInvesting !== computed.returnInvesting) setField("returnInvesting", computed.returnInvesting);
    if (state.impactInflation !== computed.impactInflation) setField("impactInflation", computed.impactInflation);
    if (state.total5 !== computed.total5) setField("total5", computed.total5);
  }, [
    computed.totalCareerPhase1,
    computed.total2StartBudget,
    computed.subtotal3_left,
    computed.total3_50YearsOld,
    computed.budgetBalancePerMonth,
    computed.bbCareerPhase2_left,
    computed.bbCareerPhase2_right,
    computed.total4,
    computed.returnSaving,
    computed.returnInvesting,
    computed.impactInflation,
    computed.total5,
    state.totalCareerPhase1,
    state.total2StartBudget,
    state.subtotal3_left,
    state.total3_50YearsOld,
    state.budgetBalancePerMonth,
    state.bbCareerPhase2_left,
    state.bbCareerPhase2_right,
    state.total4,
    state.returnSaving,
    state.returnInvesting,
    state.impactInflation,
    state.total5,
    setField,
  ]);

  const partnerSalaryValue =
    partnerRoll === null ? state.netSalaryPartner : String(partnerSalary ?? 0);
  const supportParentsValue =
    partnerRoll === null ? state.supportParentsPartner : String(partnerSupportParents ?? 0);

  const fmt = (n: number) =>
    n.toLocaleString("nl-BE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const total3Val = computed.total3_50YearsOld !== "" ? Number(computed.total3_50YearsOld) : 0;

  const addSavings = () => {
    const newVal = toInt(state.savingsAccount) + 5000;
    if (newVal + toInt(state.investmentFund) <= total3Val)
      setField("savingsAccount", String(newVal));
  };
  const removeSavings = () => {
    const cur = toInt(state.savingsAccount);
    if (cur >= 5000) setField("savingsAccount", String(cur - 5000));
  };
  const addInvestment = () => {
    const newVal = toInt(state.investmentFund) + 5000;
    if (toInt(state.savingsAccount) + newVal <= total3Val)
      setField("investmentFund", String(newVal));
  };
  const removeInvestment = () => {
    const cur = toInt(state.investmentFund);
    if (cur >= 5000) setField("investmentFund", String(cur - 5000));
  };

  return (
    <>
      <Navigation />

      <div className="CalcSheetTop">
        <h1 className="CalcSheet">Calculation Sheet</h1>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
          <Button text="Go Back To Gamefase 3" onClick={() => navigate("/GameFase3")} variant="big" />
          <Button
            text="View My Persona"
            onClick={() => navigate("/PersonaPage", { state: { from: "/CalculationSheet3" } })}
            variant="big"
            backgroundColor="#FEC700"
            textColor="#101828"
          />
        </div>
      </div>

      <div className="Budget">
        {/* SALARY — read-only */}
        <CalculationSheetBox
          img={salary}
          variant="yellowWide"
          option="SALARY"
          text="Monthly net salary"
          operator="+"
          value={state.netSalary}
          readOnly={true}
          text2="Monthly net salary partner"
          operator2="+"
          value2={partnerSalaryValue}
          readOnly2={true}
        />

        {/* HOUSING — read-only */}
        <CalculationSheetBox
          img={salary}
          variant="yellowWide"
          option="HOUSING"
          text="Monthly rent or loan"
          operator="-"
          value={state.housingRentOrLoan}
          readOnly={true}
        />

        {/* OTHER LIVING EXPENSES — read-only */}
        <CalculationSheetBox
          img={salary}
          variant="yellowWide"
          option="OTHER LIVING EXPENSES"
          text="Monthly expenses"
          operator="-"
          value={state.otherLivingExpenses}
          readOnly={true}
        />

        {/* TRANSPORT — read-only */}
        <CalculationSheetBox
          img={salary}
          variant="yellowWide"
          option="TRANSPORT"
          text="Monthly purchase amount"
          operator="-"
          value={state.transportPurchaseAmount}
          readOnly={true}
          text2="Monthly cost"
          operator2="-"
          value2={state.transportMonthlyCost}
          readOnly2={true}
          text3="Car insurance"
          operator3="-"
          value3={state.transportCarInsurance}
          readOnly3={true}
        />

        {/* INSURANCES — read-only */}
        <CalculationSheetBox
          img={salary}
          variant="yellowWide"
          option="INSURANCES"
          text="Fire ins."
          operator="-"
          value={state.insFire}
          readOnly={true}
          text2="Family ins."
          operator2="-"
          value2={state.insFamily}
          readOnly2={true}
          text3="Hospitalisation ins."
          operator3="-"
          value3={state.insHospitalisation}
          readOnly3={true}
          text4="Accident ins."
          operator4="-"
          value4={state.insAccident}
          readOnly4={true}
        />

        {/* BUDGET BALANCE PER MONTH — auto */}
        <div className="calculation-Balance-Month">
          <div className="balanceRow">
            <div className="balanceLabel">BUDGET BALANCE PER MONTH</div>
            <div className="balanceRight">
              <span className="balanceEq">=</span>
              <div className="balanceInputGroup">
                <input
                  className="balanceInput"
                  type="text"
                  inputMode="numeric"
                  value={computed.budgetBalancePerMonth || "0"}
                  readOnly
                />
              </div>
              <span className="balanceIndicator" />
            </div>
          </div>
        </div>
      </div>

      <div className="careerPhase">
        {/* TOTAL 2 — inline calculation */}
        <div className="section">
          <InfoBox text="This budget can be used to buy a house or appartment.">
            <div className="budgetBalanceCalc subtotal3Calc">
              <div className="bbOption">TOTAL 2: STARTBUDGET CAREER PHASE 2</div>
              <div className="bbText">
                <span className="bbRedDot" />
                <div className="bbLabeledGroup">
                  <span className="bbLabel">Total Career Phase 1</span>
                  <div className="bbInputGroup">
                    <input className="bbInput" type="text" value={computed.totalCareerPhase1 || "0"} readOnly />
                  </div>
                </div>
                <span className="bbMul">+</span>
                <div className="bbLabeledGroup">
                  <span className="bbLabel">Support Parents Partner</span>
                  <div className="bbInputGroup">
                    <input className="bbInput" type="text" value={supportParentsValue || "0"} readOnly />
                  </div>
                </div>
                <span className="bbMul">=</span>
                <div className="bbInputGroup">
                  <input className="bbInput" type="text" value={computed.total2StartBudget || "0"} readOnly />
                </div>
              </div>
            </div>
          </InfoBox>
        </div>

        {/* ONE-TIME PURCHASE COSTS — read-only (from housing choice) */}
        <div className="section">
          <InfoBox text="Only complete this section if you're able to buy a house in career phase 2">
            <CalculationSheetBox
              variant="g3Wide"
              option="ONE-TIME PURCHASE COSTS"
              text=""
              operator="-"
              value={state.oneTimePurchaseCosts}
              readOnly={true}
            />
          </InfoBox>
        </div>

        {/* TOTAL 3 = TOTAL 2 − ONE-TIME PURCHASE COSTS */}
        <div className="section">
          <InfoBox text="This amount must be fully allocated across a bank account, savings account, and investment funds. It's recommended to maintain a safety buffer in the savings account. Ideally, equivalent to 3 months of net salary.">
            <div className="budgetBalanceCalc subtotal3Calc">
              <div className="bbOption">TOTAL 3</div>
              <div className="bbText">
                <div className="bbLabeledGroup">
                  <span className="bbLabel">Total 2</span>
                  <div className="bbInputGroup">
                    <input className="bbInput" type="text" value={computed.total2StartBudget || "0"} readOnly />
                  </div>
                </div>
                <span className="bbMul">-</span>
                <div className="bbLabeledGroup">
                  <span className="bbLabel">One-time costs</span>
                  <div className="bbInputGroup">
                    <input className="bbInput" type="text" value={state.oneTimePurchaseCosts || "0"} readOnly />
                  </div>
                </div>
                <span className="bbMul">=</span>
                <div className="bbInputGroup">
                  <input className="bbInput" type="text" value={computed.total3_50YearsOld || "0"} readOnly />
                </div>
              </div>
            </div>
          </InfoBox>
        </div>

        {/* 3 lijntjes van Total 3 naar de 3 kolommen */}
        <div className="total3BranchLines">
          <div className="total3BranchLine" />
          <div className="total3BranchLine" />
          <div className="total3BranchLine" />
        </div>

        {/* CURRENT / SAVINGS / INVESTMENT */}
        <div className="section sectionNoTop">
          <div className="accountsRow">
            {/* Current Account — auto: Total 3 − Savings − Investment */}
            <div className="accountBox accountBoxCurrent">
              <div className="accountTitle">CURRENT ACCOUNT</div>
              <div className="accountValue">{fmt(Number(computed.currentAccount || "0"))}</div>
              <div className="accountSubtitle">Remaining from Total 3</div>
            </div>

            {/* Savings Account — stepper per €5.000 */}
            <div className="accountBox">
              <div className="accountTitle">SAVINGS ACCOUNT (Per €5.000)</div>
              <div className="accountStepper">
                <button className="stepperBtn" onClick={removeSavings} disabled={toInt(state.savingsAccount) < 5000}>−</button>
                <div className="accountValue">{fmt(toInt(state.savingsAccount))}</div>
                <button className="stepperBtn" onClick={addSavings} disabled={toInt(state.savingsAccount) + toInt(state.investmentFund) + 5000 > total3Val}>+</button>
              </div>
            </div>

            {/* Investment Fund — stepper per €5.000 */}
            <div className="accountBox">
              <div className="accountTitle">INVESTMENT FUND (Per €5.000)</div>
              <div className="accountStepper">
                <button className="stepperBtn" onClick={removeInvestment} disabled={toInt(state.investmentFund) < 5000}>−</button>
                <div className="accountValue">{fmt(toInt(state.investmentFund))}</div>
                <button className="stepperBtn" onClick={addInvestment} disabled={toInt(state.savingsAccount) + toInt(state.investmentFund) + 5000 > total3Val}>+</button>
              </div>
            </div>
          </div>
        </div>

        <span className="underline"></span>

        {/* BUDGET BALANCE CAREER PHASE 2 */}
        <div className="section">
          <InfoBox text="Budget / month x 12 months x 20 years">
            <div className="budgetBalanceCalc">
              <div className="bbOption">BUDGET BALANCE CAREER PHASE 2</div>
              <div className="bbText">
                <span className="bbSquare" />
                <div className="bbInputGroup">
                  <input
                    className="bbInput"
                    type="text"
                    inputMode="numeric"
                    placeholder="10"
                    value={computed.bbCareerPhase2_left || "0"}
                    readOnly
                  />
                </div>
                <span className="bbMul">x 240 =</span>
                <div className="bbInputGroup">
                  <input
                    className="bbInput"
                    type="text"
                    inputMode="numeric"
                    value={computed.bbCareerPhase2_right || "0"}
                    readOnly
                  />
                </div>
              </div>
            </div>
          </InfoBox>
        </div>

        {/* IMPACT EVENT CARDS — 3 naast elkaar */}
        <div className="section">
          <div className="eventCardsRow">
            <CalculationSheetBox
              variant="g3Short"
              option="IMPACT EVENT CARDS 1"
              text="+ or -"
              input="0"
              value={state.impactEvent1}
              onChange={(v) => setField("impactEvent1", onlySignedInt(v))}
            />
            <CalculationSheetBox
              variant="g3Short"
              option="IMPACT EVENT CARDS 2"
              text="+ or -"
              input="0"
              value={state.impactEvent2}
              onChange={(v) => setField("impactEvent2", onlySignedInt(v))}
            />
            <CalculationSheetBox
              variant="g3Short"
              option="IMPACT EVENT CARDS 3"
              text="+ or -"
              input="0"
              value={state.impactEvent3}
              onChange={(v) => setField("impactEvent3", onlySignedInt(v))}
            />
          </div>
        </div>

        {/* TOTAL 4 — inline calculation */}
        <div className="section sectionTotal">
          <div className="budgetBalanceCalc subtotal3Calc">
            <div className="bbOption">TOTAL 4</div>
            <div className="bbText">
              <div className="bbLabeledGroup">
                <span className="bbLabel">Total 3</span>
                <div className="bbInputGroup">
                  <input className="bbInput" type="text" value={computed.total3_50YearsOld || "0"} readOnly />
                </div>
              </div>
              <span className="bbMul">+</span>
              <div className="bbLabeledGroup">
                <span className="bbLabel">Budget Balance Phase 2</span>
                <div className="bbInputGroup">
                  <input className="bbInput" type="text" value={computed.bbCareerPhase2_right || "0"} readOnly />
                </div>
              </div>
              <span className="bbMul">+</span>
              <div className="bbLabeledGroup">
                <span className="bbLabel">Event Card 1</span>
                <div className="bbInputGroup">
                  <input className="bbInput" type="text" value={state.impactEvent1 || "0"} readOnly />
                </div>
              </div>
              <span className="bbMul">+</span>
              <div className="bbLabeledGroup">
                <span className="bbLabel">Event Card 2</span>
                <div className="bbInputGroup">
                  <input className="bbInput" type="text" value={state.impactEvent2 || "0"} readOnly />
                </div>
              </div>
              <span className="bbMul">+</span>
              <div className="bbLabeledGroup">
                <span className="bbLabel">Event Card 3</span>
                <div className="bbInputGroup">
                  <input className="bbInput" type="text" value={state.impactEvent3 || "0"} readOnly />
                </div>
              </div>
              <span className="bbMul">=</span>
              <div className="bbInputGroup">
                <input className="bbInput" type="text" value={computed.total4 || "0"} readOnly />
              </div>
            </div>
          </div>
        </div>

        <span className="underline"></span>

        {/* RETURNS */}
        <div className="section">
          <div className="returnsGrid">
            <CalculationSheetBox
              variant="g3Short"
              option="RETURN SAVING"
              text=""
              operator="+"
              value={computed.returnSaving}
              readOnly={true}
            />
            <CalculationSheetBox
              variant="g3Short"
              option="RETURN INVESTING"
              text=""
              operator="+"
              value={computed.returnInvesting}
              readOnly={true}
            />
            <CalculationSheetBox
              variant="g3Short"
              option="IMPACT INFLATION (ON TOTAL 3)"
              text=""
              operator="-"
              value={computed.impactInflation}
              readOnly={true}
            />
          </div>
        </div>

        {/* TOTAL 5 — formula block + result block (same style as other totals) */}
        <div className="section sectionEnd">
          <div className="budgetBalanceCalc">
            <div className="bbText">
              <div className="bbLabeledGroup">
                <span className="bbLabel">Total 4</span>
                <div className="bbInputGroup">
                  <input className="bbInput" type="text" value={computed.total4 || "0"} readOnly />
                </div>
              </div>
              <span className="bbMul">+</span>
              <div className="bbLabeledGroup">
                <span className="bbLabel">Return Saving</span>
                <div className="bbInputGroup">
                  <input className="bbInput" type="text" value={computed.returnSaving || "0"} readOnly />
                </div>
              </div>
              <span className="bbMul">+</span>
              <div className="bbLabeledGroup">
                <span className="bbLabel">Return Investing</span>
                <div className="bbInputGroup">
                  <input className="bbInput" type="text" value={computed.returnInvesting || "0"} readOnly />
                </div>
              </div>
              <span className="bbMul">-</span>
              <div className="bbLabeledGroup">
                <span className="bbLabel">Impact Inflation</span>
                <div className="bbInputGroup">
                  <input className="bbInput" type="text" value={computed.impactInflation || "0"} readOnly />
                </div>
              </div>
            </div>
          </div>
          <div className="budgetBalanceCalc subtotal3Calc total5Result">
            <div className="bbOption">TOTAL 5: TOTAL CAREER PHASE 2</div>
            <div className="bbText">
              <span className="bbMul">=</span>
              <div className="bbInputGroup">
                <input className="bbInput" type="text" value={computed.total5 || "0"} readOnly />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CalculationSheet3;
