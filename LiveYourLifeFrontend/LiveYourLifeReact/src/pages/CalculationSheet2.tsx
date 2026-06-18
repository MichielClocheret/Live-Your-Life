// src/pages/CalculationSheet2.tsx
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "../components/Navigation";
import CalculationSheetBox from "../components/CalculationSheetBox";
import InfoBox from "../components/InfoBox";
import Button from "../components/Button";
import salary from "../assets/Icon-salary.png";
import "../css/CalculationSheet2.css";
import { useCalculationSheet2 } from "../contexts/CalculationSheet2Context";

// helpers
const onlyDigits = (s: string) => s.replace(/[^\d]/g, "");
const toInt = (s: string) => {
  const n = Number(onlyDigits(s));
  return Number.isFinite(n) ? n : 0;
};
const hasAnyInput = (...vals: string[]) => vals.some((v) => (v ?? "").trim() !== "");

export const CalculationSheet2 = () => {
  const navigate = useNavigate();
  const { state } = useCalculationSheet2();

  const computed = useMemo(() => {
    const income = toInt(state.netSalary);

    const costs =
      toInt(state.housingRentOrLoan) +
      toInt(state.otherLivingExpenses) +
      toInt(state.transportPurchaseAmount) +
      toInt(state.transportMonthlyCost) +
      toInt(state.transportCarInsurance) +
      toInt(state.insFire) +
      toInt(state.insFamily) +
      toInt(state.insHospitalisation) +
      toInt(state.insAccident);

    const shouldCalcBudget = hasAnyInput(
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
    );

    const budgetBalancePerMonthNum = income - costs;
    const budgetBalancePerMonth = shouldCalcBudget ? String(budgetBalancePerMonthNum) : "";

    const months = toInt(state.workExperienceMonths);
    const multiplied = budgetBalancePerMonth !== "" ? budgetBalancePerMonthNum * months : 0;

    const budgetBalanceAfterPeriod = budgetBalancePerMonth !== "" && months > 0 ? String(multiplied) : "";
    const subtotalFactorPhase1 = budgetBalancePerMonth !== "" && months > 0 ? String(Math.round(multiplied / 2)) : "";

    const totalCareerPhase1 =
      subtotalFactorPhase1 !== "" || hasAnyInput(state.studentJobSave, state.supportParents, state.oneTimePurchaseCosts)
        ? String(
            (subtotalFactorPhase1 !== "" ? Number(subtotalFactorPhase1) : 0) +
              toInt(state.studentJobSave) +
              toInt(state.supportParents) -
              toInt(state.oneTimePurchaseCosts)
          )
        : "";

    return {
      budgetBalancePerMonth,
      budgetBalanceAfterPeriod,
      subtotalFactorPhase1,
      totalCareerPhase1,
    };
  }, [
    state.netSalary,
    state.housingRentOrLoan,
    state.otherLivingExpenses,
    state.transportPurchaseAmount,
    state.transportMonthlyCost,
    state.transportCarInsurance,
    state.insFire,
    state.insFamily,
    state.insHospitalisation,
    state.insAccident,
    state.workExperienceMonths,
    state.studentJobSave,
    state.supportParents,
    state.oneTimePurchaseCosts,
  ]);

  return (
    <>
      <Navigation />

      <div className="CalcSheetTop">
        <h1 className="CalcSheet">Calculation Sheet</h1>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
          <Button text="Go Back To Gamefase 2" onClick={() => navigate("/GameFase2")} variant="big" />
          <Button
            text="View My Persona"
            onClick={() => navigate("/PersonaPage", { state: { from: "/CalculationSheet2" } })}
            variant="big"
            backgroundColor="#FEC700"
            textColor="#101828"
          />
        </div>
      </div>

      <div className="Budget">
        {/* ✅ LOCKED: netSalary */}
        <CalculationSheetBox
          img={salary}
          variant="yellowWide"
          option="SALARY"
          text="Monthly net salary"
          operator="+"
          input=""
          value={state.netSalary}
          readOnly={true}
        />

        {/* ✅ LOCKED: housingRentOrLoan */}
        <CalculationSheetBox
          img={salary}
          variant="yellowWide"
          option="HOUSING"
          text="Monthly rent or loan"
          operator="-"
          input=""
          value={state.housingRentOrLoan}
          readOnly={true}
        />

        {/* ✅ LOCKED: otherLivingExpenses */}
        <CalculationSheetBox
          img={salary}
          variant="yellowWide"
          option="OTHER LIVING EXPENSES"
          text="Monthly expenses"
          operator="-"
          input=""
          value={state.otherLivingExpenses}
          readOnly={true}
        />

        {/* ✅ LOCKED: TRANSPORT 3 fields */}
        <CalculationSheetBox
          img={salary}
          variant="yellowWide"
          option="TRANSPORT"
          text="Monthly purchase amount"
          operator="-"
          input=""
          value={state.transportPurchaseAmount}
          readOnly={true}
          text2="Monthly cost"
          operator2="-"
          input2="10"
          value2={state.transportMonthlyCost}
          readOnly2={true}
          text3="Car insurance"
          operator3="-"
          input3="10"
          value3={state.transportCarInsurance}
          readOnly3={true}
        />

        {/* ✅ LOCKED: INSURANCES 4 fields */}
        <CalculationSheetBox
          img={salary}
          variant="yellowWide"
          option="INSURANCES"
          text="Fire ins."
          operator="-"
          input=""
          value={state.insFire}
          readOnly={true}
          text2="Family ins."
          operator2="-"
          input2="10"
          value2={state.insFamily}
          readOnly2={true}
          text3="Hospitalisation ins."
          operator3="-"
          input3="10"
          value3={state.insHospitalisation}
          readOnly3={true}
          text4="Accident ins."
          operator4="-"
          input4="10"
          value4={state.insAccident}
          readOnly4={true}
        />

        {/* AUTO */}
        <div className="calculation-Balance-Month">
          <div className="balanceRow">
            <div className="balanceLabel">BUDGET BALANCE PER MONTH</div>
            <div className="balanceRight">
              <span className="balanceEq">=</span>
              <div className="balanceInputGroup">
                <input className="balanceInput" type="text" value={computed.budgetBalancePerMonth} readOnly />
              </div>
              <span className="bbAfterTriangle">▲</span>
            </div>
          </div>
        </div>
      </div>

      <div className="careerPhase">
        <div className="section">
          <InfoBox text="Budget/month x # months of work experience first career phase. (Character sheet)">
            <div className="bbAfterRow">
              <div className="bbAfterLabel">
                BUDGET BALANCE<br />
                AFTER 1 MONTH
              </div>
              <div className="bbAfterRight">
                <span className="bbAfterTriangle">▲</span>
                <div className="bbAfterInputGroup">
                  <input className="bbAfterInput" type="text" value={computed.budgetBalancePerMonth} readOnly />
                </div>
                <span className="bbAfterOp">x</span>
                <div className="bbAfterLabeledGroup">
                  <span className="bbAfterInputLabel">Work Exp. Months</span>
                  <div className="bbAfterInputGroup">
                    <input className="bbAfterInput bbAfterMonths" type="text" value={state.workExperienceMonths} readOnly />
                  </div>
                </div>
                <span className="bbAfterOp">=</span>
                <div className="bbAfterInputGroup">
                  <input className="bbAfterInput" type="text" value={computed.budgetBalanceAfterPeriod} readOnly />
                </div>
              </div>
            </div>
          </InfoBox>
        </div>

        <div className="section phase1Grid">
          <InfoBox text="Student phase, max €15.000,00">
            <CalculationSheetBox
              variant="g2Short"
              option="REVENUES STUDENT JOB (SAVE)"
              text=""
              operator="+"
              input=""
              value={state.studentJobSave}
              readOnly={true}
            />
          </InfoBox>

          <InfoBox text="(Character sheet)">
            <CalculationSheetBox
              variant="g2Short"
              option="FINANCIAL SUPPORT PARENTS"
              text=""
              operator="+"
              input=""
              value={state.supportParents}
              readOnly={true}
            />
          </InfoBox>

          <InfoBox text="Only complete this section if you’re able to buy a house in career phase 1">
            <CalculationSheetBox
              variant="g2Short"
              option="ONE-TIME PURCHASE COSTS"
              text=""
              operator="-"
              input=""
              value={state.oneTimePurchaseCosts}
              readOnly={true}
            />
          </InfoBox>
        </div>

        <div className="section">
          <InfoBox text="Only half your monthly surplus is counted as actual savings, to account for everyday spending not tracked in the game.">
            <div className="bbAfterRow">
              <div className="bbAfterLabel">
                SUBTOTAL /<br />FACTOR PHASE 1
              </div>
              <div className="bbAfterRight">
                <span className="bbAfterTriangle">▲</span>
                <div className="bbAfterInputGroup">
                  <input className="bbAfterInput" type="text" value={computed.budgetBalancePerMonth} readOnly />
                </div>
                <span className="bbAfterOp">/ 2 x</span>
                <div className="bbAfterLabeledGroup">
                  <span className="bbAfterInputLabel">Work Exp. Months</span>
                  <div className="bbAfterInputGroup">
                    <input className="bbAfterInput bbAfterMonths" type="text" value={state.workExperienceMonths} readOnly />
                  </div>
                </div>
                <span className="bbAfterOp">=</span>
                <div className="bbAfterInputGroup">
                  <input className="bbAfterInput" type="text" value={computed.subtotalFactorPhase1} readOnly />
                </div>
              </div>
            </div>
          </InfoBox>
        </div>

        <div className="section sectionEnd cs2TotalWrap">
          <div className="cs2TotalRow">
            <div className="cs2TotalLabel">TOTAL CAREER PHASE 1</div>
            <div className="cs2TotalRight">
              <div className="bbAfterLabeledGroup">
                <span className="bbAfterInputLabel">Subtotal Phase 1</span>
                <div className="bbAfterInputGroup">
                  <input className="bbAfterInput" type="text" value={computed.subtotalFactorPhase1 || "0"} readOnly />
                </div>
              </div>
              <span className="bbAfterOp">+</span>
              <div className="bbAfterLabeledGroup">
                <span className="bbAfterInputLabel">Student Job</span>
                <div className="bbAfterInputGroup">
                  <input className="bbAfterInput" type="text" value={state.studentJobSave || "0"} readOnly />
                </div>
              </div>
              <span className="bbAfterOp">+</span>
              <div className="bbAfterLabeledGroup">
                <span className="bbAfterInputLabel">Support Parents</span>
                <div className="bbAfterInputGroup">
                  <input className="bbAfterInput" type="text" value={state.supportParents || "0"} readOnly />
                </div>
              </div>
              <span className="bbAfterOp">-</span>
              <div className="bbAfterLabeledGroup">
                <span className="bbAfterInputLabel">One-time Costs</span>
                <div className="bbAfterInputGroup">
                  <input className="bbAfterInput" type="text" value={state.oneTimePurchaseCosts || "0"} readOnly />
                </div>
              </div>
              <span className="cs2TotalEq">=</span>
              <div className="cs2TotalValue">
                {computed.totalCareerPhase1 !== ""
                  ? Number(computed.totalCareerPhase1).toLocaleString("nl-BE", { style: "currency", currency: "EUR" })
                  : "—"}
              </div>
              <span className="cs2TotalDot" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CalculationSheet2;
