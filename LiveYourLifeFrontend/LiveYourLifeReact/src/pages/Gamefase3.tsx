import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "../components/Navigation";
import Button from "../components/Button";
import Dice from "../components/Dice";
import AccordionSection from "../components/GAMEFASES/AccordionSection";
import OptionPickerTable from "../components/GAMEFASES/OptionPickerTable";
import "../css/GameFase3.css";
import { usePhase3 } from "../contexts/Phase3Context";
import { useCalculationSheet } from "../contexts/CalculationSheetContext";
import { usePlayer } from "../contexts/PlayerContext";
import { drawEventCardsForPlayer, type EventCardTurnResult } from "../services/eventCardService";
import { getPlayerById } from "../services/playerService";

// helpers
const formatMoney = (n: number) =>
  n.toLocaleString("nl-BE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type FamilySituation = "LIVE_AT_HOME" | "HOME5_RENT5" | "RENT_WITH_OTHERS" | "SINGLE" | "PARTNER";

const otherLivingTable: Record<FamilySituation, number[]> = {
  LIVE_AT_HOME: [500, 500, 500, 500],
  HOME5_RENT5: [650, 650, 650, 650],
  RENT_WITH_OTHERS: [750, 750, 750, 750],
  SINGLE: [900, 1400, 1900, 2500],
  PARTNER: [1300, 1800, 2400, 2900],
};

const clampKids = (n: number): 0 | 1 | 2 | 3 => {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  if (n === 2) return 2;
  return 3;
};

const getOtherLiving = (situation: FamilySituation, kids: 0 | 1 | 2 | 3) => otherLivingTable[situation][kids];

/** ---------- HOUSING (PHASE 3) ---------- */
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

const housingBuyChoices = [
  { key: "BUY_CITY_FLAT", header: "Buy city flat" },
  { key: "BUY_COUNTRY_HOUSE", header: "Buy country house" },
  { key: "BUY_ESTATE", header: "Buy estate" },
] as const;

const housingCapacity: Record<HousingRentKey | HousingBuyKey, number> = {
  LIVE_AT_HOME: 1,
  HOME5_RENT5: 1,
  RENT_WITH_OTHERS: 1,
  RENT_CITY: 3,
  SOCIAL_HOUSING: 4,
  RENT_COUNTRYSIDE: 5,
  BUY_CITY_FLAT: 3,
  BUY_COUNTRY_HOUSE: 5,
  BUY_ESTATE: 5,
};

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

/** ---------- TRANSPORT (PHASE 3) ---------- */
const transportChoices = [
  { key: "bike", header: "Electric bicycle or public transport" },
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

/** ---------- CAR INSURANCE (PHASE 3) ---------- */
const carInsuranceChoices = [
  { key: "CL", header: "Legally required CL" },
  { key: "COMP", header: "CL + comprehensive" },
  { key: "FULL", header: "CL + full coverage" },
] as const;

type CarInsKey = typeof carInsuranceChoices[number]["key"];

const carInsuranceRows = [
  { label: "Franchise", values: { CL: "€250.00", COMP: "€500.00", FULL: "€1,000.00" } },
  { label: "Cost / year", values: { CL: "€300.00", COMP: "€660.00", FULL: "€860.00" } },
  { label: "Cost / month", values: { CL: "€25.00", COMP: "€55.00", FULL: "€70.00" } },
] as const;

const carInsuranceCalc: Record<CarInsKey, { perMonth: number }> = {
  CL: { perMonth: 25 },
  COMP: { perMonth: 55 },
  FULL: { perMonth: 70 },
};

/** ---------- INSURANCE (buttons) ---------- */
type YesNoKey = "TAKE" | "NOT";

const eventCardInfo = [
  { title: "Second Car", description: "Married players buy a second car.", possibleResults: ["Single: EUR 0", "Married: -EUR 15.000"] },
  { title: "Divorce", description: "Married players lose their partner salary.", possibleResults: ["Single: EUR 0", "Married: partner salary loss"] },
  { title: "Inheritance", description: "Family-time circles give extra rolls. Best roll counts.", possibleResults: ["Roll 1-2: +EUR 10.000", "Roll 3-4: +EUR 25.000", "Roll 5-6: +EUR 40.000"] },
  { title: "House on Fire", description: "Fire insurance can limit the impact to a franchise.", possibleResults: ["With fire insurance: franchise", "Without fire insurance: -EUR 250.000"] },
  { title: "Car Accident (Parked Car)", description: "Car insurance determines the cost.", possibleResults: ["CL + full coverage: franchise", "Other car insurance: -EUR 5.000"] },
  { title: "Car Accident (Hailstorm)", description: "Car insurance determines the cost.", possibleResults: ["CL + full coverage: franchise", "CL + comprehensive: franchise", "Only CL: -EUR 3.500"] },
  { title: "Car Accident (Traffic Jam)", description: "Car insurance determines the cost.", possibleResults: ["CL + full coverage: franchise", "CL + comprehensive: -EUR 3.500", "Only CL or none: -EUR 7.500"] },
  { title: "Storm Damage (Pool House)", description: "Family insurance can limit the impact.", possibleResults: ["With family insurance: franchise", "Without family insurance: -EUR 5.000"] },
  { title: "Storm Damage (Roof Tiles)", description: "Fire insurance can limit the impact.", possibleResults: ["With fire insurance: franchise", "Without fire insurance: -EUR 5.000"] },
  { title: "Dismissal / Job Loss", description: "Education circles reduce the loss.", possibleResults: ["0 circles: -EUR 10.000", "1 circle: -EUR 7.500", "2 circles: -EUR 5.000", "3 circles: -EUR 2.500"] },
  { title: "Promotion", description: "Education circles increase the bonus.", possibleResults: ["0 circles: EUR 0", "1 circle: +EUR 5.000", "2 circles: +EUR 7.500", "3 circles: +EUR 10.000"] },
  { title: "New (Different) Job", description: "Education circles give extra rolls. Best roll counts.", possibleResults: ["Roll 1-2: +EUR 3.000", "Roll 3-4: +EUR 7.000", "Roll 5-6: +EUR 15.000"] },
  { title: "Illness (Salary)", description: "Employees keep salary; self-employed players lose money.", possibleResults: ["Employee: EUR 0", "Self-employed: -EUR 7.500"] },
  { title: "Illness (Dice)", description: "Healthy-living circles give extra rolls. Best roll counts.", possibleResults: ["Roll 1-2: -EUR 5.000", "Roll 3-4: -EUR 10.000", "Roll 5-6: -EUR 20.000"] },
  { title: "Hospital Treatment", description: "Hospitalisation insurance can limit the impact.", possibleResults: ["With hospitalisation insurance: franchise", "Without hospitalisation insurance: -EUR 2.000"] },
  { title: "Financial Support", description: "Family-time circles give extra rolls. Best roll counts.", possibleResults: ["Roll 1-2: +EUR 10.000", "Roll 3-4: +EUR 25.000", "Roll 5-6: +EUR 50.000"] },
  { title: "On Holiday", description: "Holiday cost depends on family size.", possibleResults: ["Own country: -EUR 500 per family member", "Neighbouring country: -EUR 1.500 per family member", "Further afield: -EUR 5.000 per family member"] },
  { title: "Leaking Roof", description: "Home owners pay for the repair.", possibleResults: ["Owner: -EUR 10.000", "Renter: EUR 0"] },
  { title: "Housing Costs (High)", description: "Social-life and volunteer circles give extra rolls.", possibleResults: ["Roll 1-2: -EUR 5.000", "Roll 3-4: -EUR 15.000", "Roll 5-6: -EUR 25.000"] },
  { title: "Housing Costs (Low)", description: "Social-life and volunteer circles give extra rolls.", possibleResults: ["Roll 1-2: -EUR 3.000", "Roll 3-4: -EUR 8.000", "Roll 5-6: -EUR 15.000"] },
  { title: "Depression / Burnout / Boreout", description: "Healthy-living and social-life circles give extra rolls.", possibleResults: ["Roll 1-2: EUR 0", "Roll 3-4: -EUR 2.500", "Roll 5-6: -EUR 5.000"] },
];

type HousingMode = "RENT" | "BUY";

export const GameFase3 = () => {
  const navigate = useNavigate();
  const { partnerRoll, kidsRoll, rollPartner, rollKids, partnerSalary, partnerSupportParents, kidsCount, hasPartner: hasPartnerContext } = usePhase3();
  const { state: calc, setField } = useCalculationSheet();
  const { playerId } = usePlayer();

  const [playerName, setPlayerName] = useState("Player");
  const [eventCards, setEventCards] = useState<EventCardTurnResult[]>([]);
  const [isDrawingEventCards, setIsDrawingEventCards] = useState(false);
  const [eventCardError, setEventCardError] = useState("");
  const [showEventCardInfo, setShowEventCardInfo] = useState(false);

  useEffect(() => {
    if (!playerId) return;
    getPlayerById(playerId).then((player) => {
      setPlayerName(player.name || "Player");
      const f2Net = player.characterPlayer?.f2NetMonthly;
      if (calc.netSalary === "" && f2Net != null && f2Net > 0) {
        setField("netSalary", String(f2Net));
      }
    }).catch(() => {
      setPlayerName("Player");
    });
  }, [playerId, calc.netSalary, setField]);

  const [partnerRolling, setPartnerRolling] = useState(false);
  const [kidsRolling, setKidsRolling] = useState(false);

  const alreadyDrawn = calc.impactEvent1 !== "";

  const onDrawEventCards = async () => {
    if (!playerId || isDrawingEventCards || eventCards.length > 0 || !allFilled || alreadyDrawn) return;

    setIsDrawingEventCards(true);
    setEventCardError("");
    try {
      const cards = await drawEventCardsForPlayer(playerId);
      setEventCards(cards);
      setField("impactEvent1", String(cards[0]?.balanceChange ?? 0));
      setField("impactEvent2", String(cards[1]?.balanceChange ?? 0));
      setField("impactEvent3", String(cards[2]?.balanceChange ?? 0));
      setShowEventCardInfo(true);
    } catch {
      setEventCardError("Event cards could not be loaded. Check if the backend is running.");
    } finally {
      setIsDrawingEventCards(false);
    }
  };

  const formatEventImpact = (card: EventCardTurnResult) => {
    if (card.isFranchise) return `Franchise – –EUR ${formatMoney(Math.abs(card.balanceChange))}`;
    return `${card.balanceChange >= 0 ? "+" : "-"}EUR ${formatMoney(Math.abs(card.balanceChange))}`;
  };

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

  const [pickFire, setPickFire] = useState<YesNoKey | null>(null);
  const [pickFamily, setPickFamily] = useState<YesNoKey | null>(null);
  const [pickHosp, setPickHosp] = useState<YesNoKey | null>(null);
  const [pickAcc, setPickAcc] = useState<YesNoKey | null>(null);

  // Herstel geselecteerde knoppen vanuit DB-waarden (reverse-lookup)
  useEffect(() => {
    const housing = Number(calc.housingRentOrLoan) || 0;
    const oneTime = Number(calc.oneTimePurchaseCosts) || 0;
    const transport = Number(calc.transportPurchaseAmount) || 0;
    const carIns = Number(calc.transportCarInsurance) || 0;

    if (!calc.housingRentOrLoan && !calc.transportPurchaseAmount &&
        !calc.insFire && !calc.insFamily && !calc.insHospitalisation && !calc.insAccident) return;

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
    setPickFire(toYesNo(calc.insFire));
    setPickFamily(toYesNo(calc.insFamily));
    setPickHosp(toYesNo(calc.insHospitalisation));
    setPickAcc(toYesNo(calc.insAccident));
  }, [calc.housingRentOrLoan, calc.oneTimePurchaseCosts, calc.transportPurchaseAmount,
      calc.transportCarInsurance, calc.insFire, calc.insFamily, calc.insHospitalisation, calc.insAccident]);

  const hasPartner = partnerRoll !== null && partnerRoll !== 0; // pas aan als jouw dice anders is
  const kids: 0 | 1 | 2 | 3 = clampKids(kidsCount ?? 0);
  const adults = hasPartner ? 2 : 1;

  const requiredCapacity = (hasPartnerContext ? 2 : 1) + kids;

  const disabledRentKeys = useMemo(
    () => housingRentChoices.filter(c => housingCapacity[c.key] < requiredCapacity).map(c => c.key),
    [requiredCapacity],
  );

  const disabledBuyKeys = useMemo(
    () => housingBuyChoices.filter(c => housingCapacity[c.key] < requiredCapacity).map(c => c.key),
    [requiredCapacity],
  );

  useEffect(() => {
    if (selectedHousingRent && housingCapacity[selectedHousingRent] < requiredCapacity) {
      setSelectedHousingRent(null);
      setField("housingRentOrLoan", "");
      setField("otherLivingExpenses", "");
    }
    if (selectedHousingBuy && housingCapacity[selectedHousingBuy] < requiredCapacity) {
      setSelectedHousingBuy(null);
      setField("housingRentOrLoan", "");
      setField("oneTimePurchaseCosts", "");
      setField("otherLivingExpenses", "");
    }
  }, [requiredCapacity]);

  const onRollPartner = () => {
    if (partnerRoll !== null) return;
    setPartnerRolling(true);
    setTimeout(() => {
      rollPartner();
      setPartnerRolling(false);
    }, 450);
  };

  const onRollKids = () => {
    if (partnerRoll === null) return;
    if (kidsRoll !== null) return;
    setKidsRolling(true);
    setTimeout(() => {
      rollKids();
      setKidsRolling(false);
    }, 450);
  };

  // push partner values into calc (handig)
 useEffect(() => {
  if (partnerRoll === null) return;

  const salaryStr = String(partnerSalary ?? 0);
  const supportStr = String(partnerSupportParents ?? 0);

  if (calc.netSalaryPartner !== salaryStr) {
    setField("netSalaryPartner", salaryStr);
  }
  if (calc.supportParentsPartner !== supportStr) {
    setField("supportParentsPartner", supportStr);
  }
}, [
  partnerRoll,
  partnerSalary,
  partnerSupportParents,
  calc.netSalaryPartner,
  calc.supportParentsPartner,
  setField,
]);

  // ---------- HOUSING selection -> calc sheet ----------
  const pushOtherLiving = (situation: FamilySituation) => {
    setField("otherLivingExpenses", String(getOtherLiving(situation, kids)));
  };

  const onSelectHousingRent = (key: HousingRentKey) => {
    setSelectedHousingRent(key);

    const rentValueMap: Record<HousingRentKey, number> = {
      LIVE_AT_HOME: 250,
      HOME5_RENT5: 325,
      RENT_WITH_OTHERS: 450,
      RENT_CITY: 900,
      SOCIAL_HOUSING: 350,
      RENT_COUNTRYSIDE: 1200,
    };

    setField("housingRentOrLoan", String(rentValueMap[key]));
    setField("oneTimePurchaseCosts", "");

    let situation: FamilySituation;
    if (key === "LIVE_AT_HOME") situation = "LIVE_AT_HOME";
    else if (key === "HOME5_RENT5") situation = "HOME5_RENT5";
    else if (key === "RENT_WITH_OTHERS") situation = "RENT_WITH_OTHERS";
    else situation = hasPartner ? "PARTNER" : "SINGLE";

    pushOtherLiving(situation);
  };

  const onSelectHousingBuy = (key: HousingBuyKey) => {
    setSelectedHousingBuy(key);

    const buyMap: Record<HousingBuyKey, { monthlyLoan: number; oneTimeCosts: number }> = {
      BUY_CITY_FLAT: { monthlyLoan: 1000, oneTimeCosts: 17000 },
      BUY_COUNTRY_HOUSE: { monthlyLoan: 1400, oneTimeCosts: 21000 },
      BUY_ESTATE: { monthlyLoan: 2000, oneTimeCosts: 28000 },
    };

    setField("housingRentOrLoan", String(buyMap[key].monthlyLoan));
    setField("oneTimePurchaseCosts", String(buyMap[key].oneTimeCosts));
    pushOtherLiving(hasPartner ? "PARTNER" : "SINGLE");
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

  // ---------- TRANSPORT selection -> calc sheet ----------
  const onSelectTransport = (key: TransportKey) => {
    setSelectedTransport(key);

    setField("transportPurchaseAmount", String(transportCalcValues[key].purchase));
    setField("transportMonthlyCost", String(transportCalcValues[key].monthly));

    if (key === "bike") {
      setSelectedCarInsurance(null);
      setField("transportCarInsurance", "0");
    }
  };

  // ---------- CAR INSURANCE selection -> calc sheet ----------
  const onSelectCarInsurance = (key: CarInsKey) => {
    setSelectedCarInsurance(key);
    setField("transportCarInsurance", String(carInsuranceCalc[key].perMonth));
  };

  // ---------- INSURANCE calculations ----------
  const isLivingWithOthers =
    selectedHousingRent === "RENT_WITH_OTHERS" || selectedHousingRent === "HOME5_RENT5";

  const fireMonthly = isLivingWithOthers ? 10 * adults : 40;
  const hospMonthly = adults * 10 + kids * 5;
  const accMonthly = 7;

  const onSelectFire = (k: YesNoKey) => {
    setPickFire(k);
    setField("insFire", k === "TAKE" ? String(fireMonthly) : "0");
  };
  const onSelectFamily = (k: YesNoKey) => {
    setPickFamily(k);
    setField("insFamily", k === "TAKE" ? "10" : "0");
  };
  const onSelectHosp = (k: YesNoKey) => {
    setPickHosp(k);
    setField("insHospitalisation", k === "TAKE" ? String(hospMonthly) : "0");
  };
  const onSelectAcc = (k: YesNoKey) => {
    setPickAcc(k);
    setField("insAccident", k === "TAKE" ? String(accMonthly) : "0");
  };

  useEffect(() => {
    if (pickFire === "TAKE") setField("insFire", String(fireMonthly));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fireMonthly, pickFire]);

  useEffect(() => {
    if (pickHosp === "TAKE") setField("insHospitalisation", String(hospMonthly));
    if (pickAcc === "TAKE") setField("insAccident", String(accMonthly));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hospMonthly, accMonthly, pickHosp, pickAcc]);


  const locked = alreadyDrawn || eventCards.length > 0;

  const housingPicked = selectedHousingRent !== null || selectedHousingBuy !== null;
  const carInsPicked = selectedTransport === "bike" || selectedCarInsurance !== null;
  const allFilled =
    partnerRoll !== null &&
    kidsRoll !== null &&
    housingMode !== null &&
    housingPicked &&
    selectedTransport !== null &&
    carInsPicked &&
    pickFire !== null &&
    pickFamily !== null &&
    pickHosp !== null &&
    pickAcc !== null;

  return (
    <>
      <Navigation />

      <div className="gf3Wrap">
        <div className="gf3Top">
          <h1 className="gf3Title">Phase 3</h1>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
            <Button text="Go To Calculation Sheet" onClick={() => navigate("/CalculationSheet3")} variant="big" />
            <button
              type="button"
              className="gf3InfoButton"
              onClick={() => setShowEventCardInfo(true)}
              aria-label="Show event card info"
            >
              i
            </button>
            <Button
              text="View My Persona"
              onClick={() => navigate("/PersonaPage", { state: { from: "/GameFase3" } })}
              variant="big"
              backgroundColor="#FEC700"
              textColor="#101828"
            />
          </div>
        </div>

        <p className="gf3Subtitle">
          Make choices for your character.<br />
          The decisions you make now can work in your favor or against you later.<br />
          Some choices have already been made for you, you can still make additional choices.
        </p>

        {showEventCardInfo && (
          <div className="gf3ModalBackdrop" role="presentation" onClick={() => setShowEventCardInfo(false)}>
            <section className="gf3Modal" role="dialog" aria-modal="true" aria-labelledby="event-card-info-title" onClick={(e) => e.stopPropagation()}>
              <div className="gf3ModalHeader">
                <h2 id="event-card-info-title">{eventCards.length > 0 ? "Your event card results" : "Event cards"}</h2>
                <button type="button" className="gf3ModalClose" onClick={() => setShowEventCardInfo(false)} aria-label="Close event card info">x</button>
              </div>
              {eventCards.length > 0 && (
                <div className="gf3OverlayResults">
                  {eventCards.map((card, index) => (
                    <article className="gf3OverlayResultCard" key={`${card.cardTitle}-overlay-${index}`}>
                      <div className="gf3EventCardTop">
                        <span className="gf3EventNumber">Card {index + 1}</span>
                        <span className="gf3EventImpact">{formatEventImpact(card)}</span>
                      </div>
                      <h3>{card.cardTitle}</h3>
                      <p>{card.cardDescription}</p>
                      <div className="gf3ResultRows">
                        <div>
                          <span>Result</span>
                          <strong>{card.outcomeDescription}</strong>
                        </div>
                        <div>
                          <span>Balance change</span>
                          <strong>{formatEventImpact(card)}</strong>
                        </div>
                        {card.rolls.length > 0 && (
                          <div>
                            <span>Rolls</span>
                            <strong>{card.rolls.join(", ")} | Best: {card.bestRoll}</strong>
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
              <h3 className="gf3PossibleTitle">Possible event cards</h3>
              <div className="gf3InfoList">
                {eventCardInfo.map((card) => (
                  <article className="gf3InfoCard" key={card.title}>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                    <ul>
                      {card.possibleResults.map((result) => (
                        <li key={result}>{result}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* PARTNER */}
        <div className="gf2Card">
          <div className="gf2CardRow">
            <div className="gf2CardText">Roll the dice to find out if you’ll have a partner.</div>
            <div className="gf2CardRight">
              <div className="gfCardItem">
                <div className="gfCardItemLabel">Wage partner</div>
                <div className="gfCardItemValue">{partnerRoll !== null ? formatMoney(partnerSalary) : "—"}</div>
              </div>
              <div className="gfCardItem">
                <div className="gfCardItemLabel">Support parents partner</div>
                <div className="gfCardItemValue">{partnerRoll !== null ? formatMoney(partnerSupportParents) : "—"}</div>
              </div>
            </div>
          </div>
          <div className="gf2Dice">
            <Dice value={partnerRoll} onRoll={onRollPartner} isRolling={partnerRolling} hasRolled={partnerRoll !== null} />
          </div>
        </div>

        {/* KIDS */}
        <div className="gf2Card">
          <div className="gf2CardRow">
            <div className="gf2CardText">Roll the dice to find out how many kids you’ll have.</div>
            <div className="gf2CardRight">
              <div className="gfCardItem">
                <div className="gfCardItemLabel">Number of kids</div>
                <div className="gfCardItemValue">{kidsRoll !== null ? kidsCount : "—"}</div>
              </div>
            </div>
          </div>
          <div className="gf2Dice">
            {partnerRoll === null ? (
              <p style={{ color: "#888", fontSize: "0.9rem" }}>Roll the partner dice first to unlock this dice.</p>
            ) : (
              <Dice value={kidsRoll} onRoll={onRollKids} isRolling={kidsRolling} hasRolled={kidsRoll !== null} />
            )}
          </div>
        </div>

        {/* HOUSING MODE PICKER */}
        <div className="gf2HousingPicker">
          <div className="gf2HousingTitleGroup">
            <p className="gf2HousingQuestion">Do you want to rent or buy a home?</p>
            <p className="gf2HousingSubtext">'Other living expenses' in the calculationsheet, is set automatically based on housing + partner + kids.</p>
          </div>
          <div className="gf2HousingBtns">
            <button
              type="button"
              className={`gf2InsBtn ${housingMode === "RENT" ? "isActive" : ""}`}
              onClick={() => switchHousingMode("RENT")}
              disabled={locked}
            >
              Rent
            </button>
            <button
              type="button"
              className={`gf2InsBtn ${housingMode === "BUY" ? "isActive" : ""}`}
              onClick={() => switchHousingMode("BUY")}
              disabled={locked}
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
              disabledKeys={disabledRentKeys}
              disabled={locked}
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
              disabledKeys={disabledBuyKeys}
              disabled={locked}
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
            disabled={locked}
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
            disabled={locked}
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
                  <td>Living together with 3 others: €10.00 p.p. / Other housing: €40.00</td>
                  <td>€450.00</td>
                  <td><div className="gf3InsBtns">
                    <button type="button" className={`gf3InsBtn ${pickFire === "TAKE" ? "isActive" : ""}`} onClick={() => onSelectFire("TAKE")} disabled={locked}>Take</button>
                    <button type="button" className={`gf3InsBtn ${pickFire === "NOT" ? "isActive" : ""}`} onClick={() => onSelectFire("NOT")} disabled={locked}>Don't take</button>
                  </div></td>
                </tr>
                <tr>
                  <td>Family insurance</td>
                  <td>€10.00</td>
                  <td>€250.00</td>
                  <td><div className="gf3InsBtns">
                    <button type="button" className={`gf3InsBtn ${pickFamily === "TAKE" ? "isActive" : ""}`} onClick={() => onSelectFamily("TAKE")} disabled={locked}>Take</button>
                    <button type="button" className={`gf3InsBtn ${pickFamily === "NOT" ? "isActive" : ""}`} onClick={() => onSelectFamily("NOT")} disabled={locked}>Don't take</button>
                  </div></td>
                </tr>
                <tr>
                  <td>Hospitalisation insurance</td>
                  <td>Adult: €10.00 / Child: €5.00</td>
                  <td>€75.00</td>
                  <td><div className="gf3InsBtns">
                    <button type="button" className={`gf3InsBtn ${pickHosp === "TAKE" ? "isActive" : ""}`} onClick={() => onSelectHosp("TAKE")} disabled={locked}>Take</button>
                    <button type="button" className={`gf3InsBtn ${pickHosp === "NOT" ? "isActive" : ""}`} onClick={() => onSelectHosp("NOT")} disabled={locked}>Don't take</button>
                  </div></td>
                </tr>
                <tr>
                  <td>Accident insurance</td>
                  <td>€7.00</td>
                  <td>€50.00</td>
                  <td><div className="gf3InsBtns">
                    <button type="button" className={`gf3InsBtn ${pickAcc === "TAKE" ? "isActive" : ""}`} onClick={() => onSelectAcc("TAKE")} disabled={locked}>Take</button>
                    <button type="button" className={`gf3InsBtn ${pickAcc === "NOT" ? "isActive" : ""}`} onClick={() => onSelectAcc("NOT")} disabled={locked}>Don't take</button>
                  </div></td>
                </tr>
              </tbody>
            </table>
          </div>
        </AccordionSection>

        {/* EVENT CARDS */}
        <div className="gf3EventPanel">
          <div>
            <p className="gf3EventEyebrow">Event cards</p>
            <h2 className="gf3EventTitle">Draw 3 event cards for {playerName}</h2>
          </div>
          <button
            type="button"
            className="gf3EventDrawBtn"
            onClick={onDrawEventCards}
            disabled={!playerId || isDrawingEventCards || eventCards.length > 0 || !allFilled || alreadyDrawn}
          >
            {isDrawingEventCards ? "Drawing..." : (eventCards.length > 0 || alreadyDrawn) ? "Cards drawn" : "Draw event cards"}
          </button>
        </div>

        {!allFilled && eventCards.length === 0 && !alreadyDrawn && (
          <p style={{ color: "#888", fontSize: "0.9rem", marginTop: "4px" }}>Fill in all choices above to unlock the event cards.</p>
        )}

        {alreadyDrawn && eventCards.length === 0 && (
          <p style={{ color: "#888", fontSize: "0.9rem", marginTop: "4px" }}>
            Event cards already drawn: {[calc.impactEvent1, calc.impactEvent2, calc.impactEvent3].map((v, i) => {
              const n = Number(v);
              return <span key={i} style={{ marginLeft: i > 0 ? "12px" : 0 }}>{n >= 0 ? "+" : ""}EUR {formatMoney(Math.abs(n))}</span>;
            })}
          </p>
        )}

        {eventCardError && <p className="gf3EventError">{eventCardError}</p>}

        {eventCards.length > 0 && (
          <div className="gf3EventResults" aria-live="polite">
            {eventCards.map((card, index) => (
              <article className="gf3EventCard" key={`${card.cardTitle}-${index}`}>
                <div className="gf3EventCardTop">
                  <span className="gf3EventNumber">Card {index + 1}</span>
                  <span className="gf3EventImpact">{formatEventImpact(card)}</span>
                </div>
                <h3>{card.cardTitle}</h3>
                <p className="gf3EventPlayer">Player: {card.playerName || playerName}</p>
                <p>{card.cardDescription}</p>
                <p className="gf3EventOutcome">Outcome: {card.outcomeDescription}</p>
                {card.rolls.length > 0 && (
                  <p className="gf3EventRolls">
                    Rolls: {card.rolls.join(", ")} | Best: {card.bestRoll}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default GameFase3;
