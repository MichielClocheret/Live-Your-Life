import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "../components/Navigation";
import Button from "../components/Button";
import Dice from "../components/Dice";
import AccordionSection from "../components/GAMEFASES/AccordionSection";
import OptionPickerTable from "../components/GAMEFASES/OptionPickerTable";
import "../css/GameFase2.css";
import { usePhase2 } from "../contexts/Phase2Context";
import { useCalculationSheet2 } from "../contexts/CalculationSheet2Context";
import { useCalculationSheet } from "../contexts/CalculationSheetContext";
import { usePlayer } from "../contexts/PlayerContext";
import { getPlayerById } from "../services/playerService";

const onlyDigits = (s: string) => s.replace(/[^\d]/g, "");
const toInt = (s: string) => {
  const n = Number(onlyDigits(s));
  return Number.isFinite(n) ? n : 0;
};

type FamilySituation = "LIVE_AT_HOME" | "HOME5_RENT5" | "RENT_WITH_OTHERS" | "SINGLE" | "PARTNER";

const otherLivingTable: Record<FamilySituation, number[]> = {
  LIVE_AT_HOME: [500, 500, 500, 500],
  HOME5_RENT5: [650, 650, 650, 650],
  RENT_WITH_OTHERS: [750, 750, 750, 750],
  SINGLE: [900, 1400, 1900, 2500],
  PARTNER: [1300, 1800, 2400, 2900],
};

const getOtherLiving = (situation: FamilySituation, kids: 0 | 1 | 2 | 3) => otherLivingTable[situation][kids];

const formatMoney = (n: number) =>
  n.toLocaleString("nl-BE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** ---------- HOUSING ---------- */
type HousingRentKey =
  | "LIVE_AT_HOME"
  | "HOME5_RENT5"
  | "RENT_WITH_OTHERS"
  | "RENT_CITY"
  | "SOCIAL_HOUSING"
  | "RENT_COUNTRYSIDE";

type HousingBuyKey = "BUY_CITY_FLAT" | "BUY_COUNTRY_HOUSE" | "BUY_ESTATE";

const housingRentChoices = [
  { key: "LIVE_AT_HOME", header: "Live at home" },
  { key: "HOME5_RENT5", header: "5y home + 5y rent" },
  { key: "RENT_WITH_OTHERS", header: "Rent w/ others" },
  { key: "RENT_CITY", header: "Rent city" },
  { key: "SOCIAL_HOUSING", header: "Social housing" },
  { key: "RENT_COUNTRYSIDE", header: "Rent countryside" },
] as const;

const housingRentRows = [
  {
    label: "Monthly rent",
    values: {
      LIVE_AT_HOME: "€250.00",
      HOME5_RENT5: "€325.00",
      RENT_WITH_OTHERS: "€450.00",
      RENT_CITY: "€900.00",
      SOCIAL_HOUSING: "€350.00",
      RENT_COUNTRYSIDE: "€1,200.00",
    },
  },
  {
    label: "Maximum space",
    values: {
      LIVE_AT_HOME: "No room for partner or children",
      HOME5_RENT5: "No room for partner or children",
      RENT_WITH_OTHERS: "No room for partner or children",
      RENT_CITY: "3 people",
      SOCIAL_HOUSING: "4 people",
      RENT_COUNTRYSIDE: "5 people",
    },
  },
  {
    label: "Impact on transport",
    values: {
      LIVE_AT_HOME: "Your choice",
      HOME5_RENT5: "Your choice",
      RENT_WITH_OTHERS: "Your choice",
      RENT_CITY: "No car required",
      SOCIAL_HOUSING: "No car required",
      RENT_COUNTRYSIDE: "Car needed",
    },
  },
] as const;

const housingRentCalc: Record<HousingRentKey, { rentValue: number; situation: FamilySituation }> = {
  LIVE_AT_HOME: { rentValue: 250, situation: "LIVE_AT_HOME" },
  HOME5_RENT5: { rentValue: 325, situation: "HOME5_RENT5" },
  RENT_WITH_OTHERS: { rentValue: 450, situation: "RENT_WITH_OTHERS" },
  RENT_CITY: { rentValue: 900, situation: "SINGLE" },
  SOCIAL_HOUSING: { rentValue: 350, situation: "SINGLE" },
  RENT_COUNTRYSIDE: { rentValue: 1200, situation: "SINGLE" },
};

const housingBuyChoices = [
  { key: "BUY_CITY_FLAT", header: "Buy city flat" },
  { key: "BUY_COUNTRY_HOUSE", header: "Buy country house" },
  { key: "BUY_ESTATE", header: "Buy estate" },
] as const;

const housingBuyRows = [
  {
    label: "Purchase price",
    values: {
      BUY_CITY_FLAT: "€250,000.00",
      BUY_COUNTRY_HOUSE: "€350,000.00",
      BUY_ESTATE: "€500,000.00",
    },
  },
  {
    label: "Maximum loan (=80%)",
    values: {
      BUY_CITY_FLAT: "€200,000.00",
      BUY_COUNTRY_HOUSE: "€280,000.00",
      BUY_ESTATE: "€400,000.00",
    },
  },
  {
    label: "One-time purchase costs",
    values: {
      BUY_CITY_FLAT: "€17,000.00",
      BUY_COUNTRY_HOUSE: "€21,000.00",
      BUY_ESTATE: "€28,000.00",
    },
  },
  {
    label: "Initial budget to buy real estate",
    values: {
      BUY_CITY_FLAT: "€67,000.00",
      BUY_COUNTRY_HOUSE: "€91,000.00",
      BUY_ESTATE: "€128,000.00",
    },
  },
  {
    label: "Monthly loan amount (20y / 2%)",
    values: {
      BUY_CITY_FLAT: "€1,000.00",
      BUY_COUNTRY_HOUSE: "€1,400.00",
      BUY_ESTATE: "€2,000.00",
    },
  },
  {
    label: "Maximum space",
    values: {
      BUY_CITY_FLAT: "3 people",
      BUY_COUNTRY_HOUSE: "5 people",
      BUY_ESTATE: "5 people",
    },
  },
  {
    label: "Impact on transport",
    values: {
      BUY_CITY_FLAT: "No car required",
      BUY_COUNTRY_HOUSE: "Car needed",
      BUY_ESTATE: "Car needed",
    },
  },
] as const;

const housingBuyCalc: Record<HousingBuyKey, { monthlyLoan: number; oneTimeCosts: number; situation: FamilySituation }> = {
  BUY_CITY_FLAT: { monthlyLoan: 1000, oneTimeCosts: 17000, situation: "SINGLE" },
  BUY_COUNTRY_HOUSE: { monthlyLoan: 1400, oneTimeCosts: 21000, situation: "SINGLE" },
  BUY_ESTATE: { monthlyLoan: 2000, oneTimeCosts: 28000, situation: "SINGLE" },
};

/** ---------- TRANSPORT ---------- */
const transportChoices = [
  { key: "bike", header: "Electric bicycle / public transport" },
  { key: "small", header: "Small car" },
  { key: "family", header: "Family car" },
  { key: "sports", header: "Sports car" },
] as const;

type TransportKey = typeof transportChoices[number]["key"];

const transportRows = [
  {
    label: "Purchase price of means of transport",
    values: { bike: "€3,000.00", small: "€18,000.00", family: "€25,000.00", sports: "€50,000.00" },
  },
  {
    label: "Additional info / conditions",
    values: { bike: "Per person", small: "2 adults and 2 small seats", family: "5 full seats", sports: "2 seats" },
  },
  {
    label: "Monthly purchase amount",
    values: { bike: "€25.00", small: "€150.00", family: "€210.00", sports: "€420.00" },
  },
  {
    label: "Monthly cost (fuel, traffic tax, maintenance...)",
    values: { bike: "€20.00", small: "€150.00", family: "€175.00", sports: "€200.00" },
  },
] as const;

const transportCalcValues: Record<TransportKey, { purchase: number; monthly: number }> = {
  bike: { purchase: 25, monthly: 20 },
  small: { purchase: 150, monthly: 150 },
  family: { purchase: 210, monthly: 175 },
  sports: { purchase: 420, monthly: 200 },
};

/** ---------- CAR INSURANCE (new accordion row) ---------- */
const carInsuranceChoices = [
  { key: "CL", header: "Legally required CL" },
  { key: "COMP", header: "CL + comprehensive" },
  { key: "FULL", header: "CL + full coverage" },
] as const;

type CarInsKey = typeof carInsuranceChoices[number]["key"];

const carInsuranceRows = [
  {
    label: "Franchise",
    values: { CL: "€250.00", COMP: "€500.00", FULL: "€1,000.00" },
  },
  {
    label: "Cost / year",
    values: { CL: "€300.00", COMP: "€660.00", FULL: "€860.00" },
  },
  {
    label: "Cost / month",
    values: { CL: "€25.00", COMP: "€55.00", FULL: "€70.00" },
  },
] as const;

const carInsuranceCalc: Record<CarInsKey, { perMonth: number }> = {
  CL: { perMonth: 25 },
  COMP: { perMonth: 55 },
  FULL: { perMonth: 70 },
};

/** ---------- INSURANCE ---------- */
type YesNoKey = "TAKE" | "NOT";

type HousingMode = "RENT" | "BUY";

export const GameFase2 = () => {
  const navigate = useNavigate();
  const { jobRoll, rollJob, jobName, grossSalary, netSalary, error: jobError, isLoading: jobLoading } = usePhase2();
  const { state: calc2, setField } = useCalculationSheet2();
  const { setField: setCalcField } = useCalculationSheet();
  const { playerId } = usePlayer();

  const [jobRolling, setJobRolling] = useState(false);

  useEffect(() => {
    if (!playerId || (calc2.workExperienceMonths !== "" && calc2.supportParents !== "")) return;
    getPlayerById(playerId).then((player) => {
      const cp = player.characterPlayer;
      if (!cp) return;

      if (calc2.workExperienceMonths === "" && cp.workExperience > 0) {
        setField("workExperienceMonths", String(cp.workExperience * 12));
      }

      if (calc2.supportParents === "") {
        const fase1Raw = (cp.supportParents ?? "").split(";")[0].trim();
        if (fase1Raw !== "") {
          const normalized = fase1Raw.replace(/\./g, "").replace(",", ".");
          const num = parseFloat(normalized);
          setField("supportParents", isNaN(num) ? fase1Raw : String(Math.round(num)));
        }
      }
    });
  }, [playerId]);

  const [housingMode, setHousingMode] = useState<HousingMode | null>(null);
  const [selectedHousingRent, setSelectedHousingRent] = useState<HousingRentKey | null>(null);
  const [selectedHousingBuy, setSelectedHousingBuy] = useState<HousingBuyKey | null>(null);

  const switchHousingMode = (mode: HousingMode) => {
    setHousingMode(mode);
    if (mode === "RENT") {
      setField("oneTimePurchaseCosts", "");
      setField("housingRentOrLoan", "");
      setField("otherLivingExpenses", "");
    } else {
      setField("housingRentOrLoan", "");
      setField("otherLivingExpenses", "");
    }
  };

  const [selectedTransport, setSelectedTransport] = useState<TransportKey | null>(null);
  const [selectedCarInsurance, setSelectedCarInsurance] = useState<CarInsKey | null>(null);

  // Insurance: multiple can be TAKE (4 independent picks)
  const [pickFire, setPickFire] = useState<YesNoKey | null>(null);
  const [pickFamily, setPickFamily] = useState<YesNoKey | null>(null);
  const [pickHosp, setPickHosp] = useState<YesNoKey | null>(null);
  const [pickAcc, setPickAcc] = useState<YesNoKey | null>(null);

  // Herstel geselecteerde knoppen vanuit DB-waarden (reverse-lookup)
  useEffect(() => {
    const housing = Number(calc2.housingRentOrLoan) || 0;
    const oneTime = Number(calc2.oneTimePurchaseCosts) || 0;
    const transport = Number(calc2.transportPurchaseAmount) || 0;
    const carIns = Number(calc2.transportCarInsurance) || 0;

    if (!calc2.housingRentOrLoan && !calc2.transportPurchaseAmount &&
        !calc2.insFire && !calc2.insFamily && !calc2.insHospitalisation && !calc2.insAccident) return;

    const rentLookup: Partial<Record<number, HousingRentKey>> = {
      250: "LIVE_AT_HOME", 325: "HOME5_RENT5", 450: "RENT_WITH_OTHERS",
      900: "RENT_CITY", 350: "SOCIAL_HOUSING", 1200: "RENT_COUNTRYSIDE",
    };
    const buyLookup: Partial<Record<number, HousingBuyKey>> = {
      1000: "BUY_CITY_FLAT", 1400: "BUY_COUNTRY_HOUSE", 2000: "BUY_ESTATE",
    };

    if (rentLookup[housing]) {
      setHousingMode("RENT");
      setSelectedHousingRent(rentLookup[housing]!);
    } else if (buyLookup[housing] || oneTime > 0) {
      setHousingMode("BUY");
      setSelectedHousingBuy(buyLookup[housing] ?? null);
    }

    const transportLookup: Partial<Record<number, TransportKey>> = {
      25: "bike", 150: "small", 210: "family", 420: "sports",
    };
    if (transportLookup[transport]) setSelectedTransport(transportLookup[transport]!);

    const carInsLookup: Partial<Record<number, CarInsKey>> = { 25: "CL", 55: "COMP", 70: "FULL" };
    if (carIns > 0 && carInsLookup[carIns]) setSelectedCarInsurance(carInsLookup[carIns]!);

    const toYesNo = (v: string): YesNoKey | null => v === "" ? null : Number(v) > 0 ? "TAKE" : "NOT";
    setPickFire(toYesNo(calc2.insFire));
    setPickFamily(toYesNo(calc2.insFamily));
    setPickHosp(toYesNo(calc2.insHospitalisation));
    setPickAcc(toYesNo(calc2.insAccident));
  }, [calc2.housingRentOrLoan, calc2.oneTimePurchaseCosts, calc2.transportPurchaseAmount,
      calc2.transportCarInsurance, calc2.insFire, calc2.insFamily, calc2.insHospitalisation, calc2.insAccident]);

  const onRollJob = () => {
    if (jobRoll !== null) return;
    setJobRolling(true);
    setTimeout(() => {
      rollJob();
      setJobRolling(false);
    }, 450);
  };

  // Push dice net salary into calc sheet (like you did in fase 3 partner salary)
  useEffect(() => {
    if (jobRoll === null) return;
    const salaryStr = String(netSalary ?? 0);
    if (calc2.netSalary !== salaryStr) setField("netSalary", salaryStr);
  }, [jobRoll, netSalary, calc2.netSalary, setField]);

  const kids: 0 | 1 | 2 | 3 = 0;

  // HOUSING mutual exclusive
  const onSelectHousingRent = (key: HousingRentKey) => {
    setSelectedHousingRent(key);

    const x = housingRentCalc[key];
    setField("housingRentOrLoan", String(x.rentValue));
    setField("oneTimePurchaseCosts", "");
    setField("otherLivingExpenses", String(getOtherLiving(x.situation, kids)));
  };

  const onSelectHousingBuy = (key: HousingBuyKey) => {
    setSelectedHousingBuy(key);

    const x = housingBuyCalc[key];
    setField("housingRentOrLoan", String(x.monthlyLoan));
    setField("oneTimePurchaseCosts", String(x.oneTimeCosts));
    setField("otherLivingExpenses", String(getOtherLiving(x.situation, kids)));
  };

  // Derive transport constraint from housing selection
  const transportConstraint = useMemo((): "any" | "no_car" | "car_needed" => {
    const noCar = ["RENT_CITY", "SOCIAL_HOUSING", "BUY_CITY_FLAT"];
    const carNeeded = ["RENT_COUNTRYSIDE", "BUY_COUNTRY_HOUSE", "BUY_ESTATE"];
    const active = housingMode === "RENT" ? selectedHousingRent : selectedHousingBuy;
    if (!active) return "any";
    if (noCar.includes(active)) return "no_car";
    if (carNeeded.includes(active)) return "car_needed";
    return "any";
  }, [housingMode, selectedHousingRent, selectedHousingBuy]);

  const disabledTransportKeys = useMemo(
    () => transportConstraint === "car_needed" ? (["bike"] as TransportKey[]) : [],
    [transportConstraint],
  );

  // Clear bike selection if housing requires a car
  useEffect(() => {
    if (transportConstraint === "car_needed" && selectedTransport === "bike") {
      setSelectedTransport(null);
      setField("transportPurchaseAmount", "");
      setField("transportMonthlyCost", "");
    }
  }, [transportConstraint]);

  // TRANSPORT select
  const onSelectTransport = (key: TransportKey) => {
    setSelectedTransport(key);
    setField("transportPurchaseAmount", String(transportCalcValues[key].purchase));
    setField("transportMonthlyCost", String(transportCalcValues[key].monthly));

    // if bike: no car insurance
    if (key === "bike") {
      setSelectedCarInsurance(null);
      setField("transportCarInsurance", "0");
    }
  };

  // CAR INSURANCE select
  const onSelectCarInsurance = (key: CarInsKey) => {
    setSelectedCarInsurance(key);
    setField("transportCarInsurance", String(carInsuranceCalc[key].perMonth));
  };

  // INSURANCE (multi)
  const onSelectFire = (k: YesNoKey) => {
    setPickFire(k);
    setField("insFire", k === "TAKE" ? "40" : "0");
  };
  const onSelectFamily = (k: YesNoKey) => {
    setPickFamily(k);
    setField("insFamily", k === "TAKE" ? "10" : "0");
  };
  const onSelectHosp = (k: YesNoKey) => {
    setPickHosp(k);
    setField("insHospitalisation", k === "TAKE" ? "10" : "0");
  };
  const onSelectAcc = (k: YesNoKey) => {
    setPickAcc(k);
    setField("insAccident", k === "TAKE" ? "7" : "0");
  };

  // TOTAL
  const { totalCareerPhase1, budgetBalancePerMonth } = useMemo(() => {
    const income = toInt(calc2.netSalary);

    const costs =
      toInt(calc2.housingRentOrLoan) +
      toInt(calc2.otherLivingExpenses) +
      toInt(calc2.transportPurchaseAmount) +
      toInt(calc2.transportMonthlyCost) +
      toInt(calc2.transportCarInsurance) +
      toInt(calc2.insFire) +
      toInt(calc2.insFamily) +
      toInt(calc2.insHospitalisation) +
      toInt(calc2.insAccident);

    const budgetBalancePerMonth = income - costs;

    const months = toInt(calc2.workExperienceMonths);
    if (months <= 0) return { totalCareerPhase1: 0, budgetBalancePerMonth };

    const afterPeriod = budgetBalancePerMonth * months;
    const subtotalFactorPhase1 = Math.round(afterPeriod / 2);

    const total =
      subtotalFactorPhase1 +
      toInt(calc2.studentJobSave) +
      toInt(calc2.supportParents) -
      toInt(calc2.oneTimePurchaseCosts);

    return { totalCareerPhase1: total, budgetBalancePerMonth };
  }, [calc2]);

  const hasEnteredValues = calc2.netSalary !== "" || calc2.housingRentOrLoan !== "";
  const budgetIsNegative = hasEnteredValues && budgetBalancePerMonth < 0;

  // Push totaal naar CalculationSheetContext zodat het beschikbaar is in CalculationSheet3
  useEffect(() => {
    if (totalCareerPhase1 === 0) return;
    setCalcField("totalCareerPhase1", String(totalCareerPhase1));
  }, [totalCareerPhase1, setCalcField]);


  return (
    <>
      <Navigation />

      <div className="gf2Wrap">
        <div className="gf2Top">
          <h1 className="gf2Title">Phase 2</h1>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
            <Button
              text="Go To Calculation Sheet"
              onClick={() => navigate("/CalculationSheet2")}
              variant="big"
              disabled={budgetIsNegative}
            />
            <Button
              text="View My Persona"
              onClick={() => navigate("/PersonaPage", { state: { from: "/GameFase2" } })}
              variant="big"
              backgroundColor="#FEC700"
              textColor="#101828"
            />
            {budgetIsNegative && (
              <span style={{ color: "red", fontSize: "13px" }}>
                Your monthly budget is negative. Adjust your choices before continuing.
              </span>
            )}
          </div>
        </div>

        <p className="gf2Subtitle">
          Make choices for your character.<br />
          The decisions you make now can work in your favor or against you later.<br />
          Some choices have already been made for you, you can still make additional choices.
        </p>

        {/* JOB */}
        <div className="gf2Card">
          <div className="gf2CardRow">
            <div className="gf2CardText">ROLL YOUR DICE TO DECIDE YOUR JOB (AND SALARY)</div>

            <div className="gf2CardRight">
              <div className="gfCardItem">
                <div className="gfCardItemLabel">Job name</div>
                <div className="gfCardItemValue">{jobRoll ? jobName : "—"}</div>
              </div>
              <div className="gfCardItem">
                <div className="gfCardItemLabel">Average gross salary</div>
                <div className="gfCardItemValue">{jobRoll ? formatMoney(grossSalary) : "—"}</div>
              </div>
              <div className="gfCardItem">
                <div className="gfCardItemLabel">Average net monthly salary</div>
                <div className="gfCardItemValue">{jobRoll ? formatMoney(netSalary) : "—"}</div>
              </div>
            </div>
          </div>

          <div className="gf2Dice">
            <Dice value={jobRoll} onRoll={onRollJob} isRolling={jobRolling || jobLoading} hasRolled={jobRoll !== null} />
            {jobError && <div style={{ color: "red", marginTop: 8, fontSize: 14 }}>{jobError}</div>}
          </div>
        </div>

        {/* HOUSING MODE PICKER */}
        <div className="gf2HousingPicker">
          <div className="gf2HousingTitleGroup">
            <p className="gf2HousingQuestion">Do you want to rent or buy a home?</p>
            <p className="gf2HousingSubtext">'Other living expenses' in the calculationsheet, is set automatically when you pick housing.</p>
          </div>
          <div className="gf2HousingBtns">
            <button
              type="button"
              className={`gf2InsBtn ${housingMode === "RENT" ? "isActive" : ""}`}
              onClick={() => switchHousingMode("RENT")}
            >
              Rent
            </button>
            <button
              type="button"
              className={`gf2InsBtn ${housingMode === "BUY" ? "isActive" : ""}`}
              onClick={() => switchHousingMode("BUY")}
            >
              Buy
            </button>
          </div>
        </div>

        {housingMode === "RENT" && (
          <AccordionSection title="Choose your housing - rent" defaultOpen>
            <OptionPickerTable
              titleLeft="OPTIONS"
              choices={housingRentChoices}
              rows={housingRentRows}
              selectedKey={selectedHousingRent}
              onSelect={onSelectHousingRent}
            />
          </AccordionSection>
        )}

        {housingMode === "BUY" && (
          <AccordionSection title="Choose your housing - buy" defaultOpen>
            <OptionPickerTable
              titleLeft="OPTIONS"
              choices={housingBuyChoices}
              rows={housingBuyRows}
              selectedKey={selectedHousingBuy}
              onSelect={onSelectHousingBuy}
            />
          </AccordionSection>
        )}

        {/* TRANSPORT */}
        <AccordionSection title="Choose your transport" defaultOpen>
          <OptionPickerTable
            titleLeft="OPTIONS"
            choices={transportChoices}
            rows={transportRows}
            selectedKey={selectedTransport}
            onSelect={onSelectTransport}
            disabledKeys={disabledTransportKeys}
          />
        </AccordionSection>

        {/* CAR INSURANCE — enkel zichtbaar als een auto gekozen is */}
        {selectedTransport !== null && selectedTransport !== "bike" && <AccordionSection title="Choose your car insurance" defaultOpen>
          <OptionPickerTable
            titleLeft="CAR INSURANCE"
            choices={carInsuranceChoices}
            rows={carInsuranceRows}
            selectedKey={selectedCarInsurance}
            onSelect={onSelectCarInsurance}
          />
        </AccordionSection>}

        {/* INSURANCE */}
        <AccordionSection title="Choose your insurance" defaultOpen>
          <div className="dtWrap">
            <table className="dt">
              <thead>
                <tr>
                  <th>Options</th>
                  <th>Cost per month</th>
                  <th>Franchise</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Fire insurance</td>
                  <td>€40.00</td>
                  <td>€450.00</td>
                  <td><div className="gf2InsBtns">
                    <button type="button" className={`gf2InsBtn ${pickFire === "TAKE" ? "isActive" : ""}`} onClick={() => onSelectFire("TAKE")}>Take</button>
                    <button type="button" className={`gf2InsBtn ${pickFire === "NOT" ? "isActive" : ""}`} onClick={() => onSelectFire("NOT")}>Don't take</button>
                  </div></td>
                </tr>
                <tr>
                  <td>Family insurance</td>
                  <td>€10.00</td>
                  <td>€250.00</td>
                  <td><div className="gf2InsBtns">
                    <button type="button" className={`gf2InsBtn ${pickFamily === "TAKE" ? "isActive" : ""}`} onClick={() => onSelectFamily("TAKE")}>Take</button>
                    <button type="button" className={`gf2InsBtn ${pickFamily === "NOT" ? "isActive" : ""}`} onClick={() => onSelectFamily("NOT")}>Don't take</button>
                  </div></td>
                </tr>
                <tr>
                  <td>Hospitalisation insurance</td>
                  <td>€10.00</td>
                  <td>€75.00</td>
                  <td><div className="gf2InsBtns">
                    <button type="button" className={`gf2InsBtn ${pickHosp === "TAKE" ? "isActive" : ""}`} onClick={() => onSelectHosp("TAKE")}>Take</button>
                    <button type="button" className={`gf2InsBtn ${pickHosp === "NOT" ? "isActive" : ""}`} onClick={() => onSelectHosp("NOT")}>Don't take</button>
                  </div></td>
                </tr>
                <tr>
                  <td>Accident insurance</td>
                  <td>€7.00</td>
                  <td>€50.00</td>
                  <td><div className="gf2InsBtns">
                    <button type="button" className={`gf2InsBtn ${pickAcc === "TAKE" ? "isActive" : ""}`} onClick={() => onSelectAcc("TAKE")}>Take</button>
                    <button type="button" className={`gf2InsBtn ${pickAcc === "NOT" ? "isActive" : ""}`} onClick={() => onSelectAcc("NOT")}>Don't take</button>
                  </div></td>
                </tr>
              </tbody>
            </table>
          </div>
        </AccordionSection>

      </div>
    </>
  );
};

export default GameFase2;
