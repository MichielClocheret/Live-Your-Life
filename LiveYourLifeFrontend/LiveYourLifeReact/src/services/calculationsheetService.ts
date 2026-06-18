const API_BASE = "http://localhost:5134";

export const SHEET_ID_KEY = "liveyourlife.sheetid";

export type SheetDto = {
  id: string;
  playerId?: string | null;

  f1MonthlyNetSalary?: number | null;
  f1Housingcost?: number | null;
  f1OtherLivingExpenses?: number | null;
  f1TsPurchaseamount?: number | null;
  f1TsMonthlyCost?: number | null;
  f1TsCarInsurance?: number | null;
  f1InsFire?: number | null;
  f1InsFamily?: number | null;
  f1InsHospitalisation?: number | null;
  f1InsAccident?: number | null;
  f1Totalmonthlybalance?: number | null;
  f1BudgetBalance1Month?: number | null;
  f1StudentJobSave?: number | null;
  f1FsParents?: number | null;
  f1OneTimePurchaseCost?: number | null;
  f1Subtotal?: number | null;
  f1Total?: number | null;

  f2PartnerMonthlySalary?: number | null;
  f2MonthlySalary?: number | null;
  f2Housingcost?: number | null;
  f2OtherLivingExpenses?: number | null;
  f2TsMonthlyCost?: number | null;
  f2TsCarinsurance?: number | null;
  f2TsPurchaseamount?: number | null;
  f2InsFire?: number | null;
  f2InsFamily?: number | null;
  f2InsHospitalisation?: number | null;
  f2InsAccident?: number | null;
  f2FsParents?: number | null;
  f2Startbudget?: number | null;
  f2OneTimePurchaseCost?: number | null;
  f2Subtotal?: number | null;
  f2CurrentAccount?: number | null;
  f2SavingsAccount?: number | null;
  f2InvestmentFund?: number | null;

  f3Subtotals?: number | null;
  f3BudgetBalanceF2?: number | null;
  f3ImpactEc1?: number | null;
  f3ImpactEc2?: number | null;
  f3ImpactEc3?: number | null;
  f3Total4?: number | null;
  f3Returnsaving?: number | null;
  f3ReturnInvesting?: number | null;
  f3ImpactInflation?: number | null;
  f3Total?: number | null;
};

export async function createSheet(playerId: string): Promise<SheetDto> {
  const res = await fetch(`${API_BASE}/api/calculationsheet`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ playerId }),
  });
  if (!res.ok) throw new Error(`Create sheet failed: ${res.status}`);
  return res.json();
}


export async function getSheet(id: string): Promise<SheetDto> {
  const res = await fetch(`${API_BASE}/api/calculationsheet/${id}`);
  if (!res.ok) throw new Error(`Get sheet failed: ${res.status}`);
  return res.json();
}

export async function getSheetByPlayerId(playerId: string): Promise<SheetDto | null> {
  const res = await fetch(`${API_BASE}/api/calculationsheet/by-player/${playerId}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Get sheet by player failed: ${res.status}`);
  return res.json();
}

export async function updateSheet(id: string, data: Partial<SheetDto>): Promise<void> {
  const res = await fetch(`${API_BASE}/api/calculationsheet/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data }),
  });
  if (!res.ok) throw new Error(`Update sheet failed: ${res.status}`);
}
