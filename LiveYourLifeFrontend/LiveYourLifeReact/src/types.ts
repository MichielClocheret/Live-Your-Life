export interface Player {
  id: string;
  name: string;
  investorsProfile: number | null;
  teamId: string;
  characterPlayer?: CharacterPlayer;
}
export interface Team {
  id: string;
  name: string;
  players: Player[];
}

export interface CharacterPlayer {
  id: number;
  playerId: string;
  name: string;
  degree: string;
  interest1: string;
  interest2: string;
  familyInfo: string;
  dreamInfo: string;
  phase1Factor: number;
  phase2Factor: number;
  workExperience: number;
  job: string | null;
  f1GrossMonthly: number | null;
  f1NetMonthly: number | null;
  f2GrossMonthly: number | null;
  f2NetMonthly: number | null;
  netPension: number | null;
  employeeBenefits: string;
  supportParents: string;
  numberChildren: number | null;
  supportPartnerParents: number | null;
  sfVolunteerwork: number;
  sfSocialLife: number;
  sfFamilyTime: number;
  sfEducationTraining: number;
  sfStudentjobSpend: number;
  sfStudentjobSave: number;
  sfHealthyLiving: number;
  calculationSheet?: CalculationSheet | null;
}

export interface CalculationSheet {
  id?: string;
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
  f1StudentJobSave?: number | null;
  f1FsParents?: number | null;
  f1OneTimePurchaseCost?: number | null;
  f1Total?: number | null;
  f2MonthlySalary?: number | null;
  f2PartnerMonthlySalary?: number | null;
  f2Housingcost?: number | null;
  f2OtherLivingExpenses?: number | null;
  f2TsPurchaseamount?: number | null;
  f2TsMonthlyCost?: number | null;
  f2TsCarinsurance?: number | null;
  f2InsFire?: number | null;
  f2InsFamily?: number | null;
  f2InsHospitalisation?: number | null;
  f2InsAccident?: number | null;
  f2CurrentAccount?: number | null;
  f2SavingsAccount?: number | null;
  f2InvestmentFund?: number | null;
  f3ImpactEc1?: number | null;
  f3ImpactEc2?: number | null;
  f3ImpactEc3?: number | null;
  f3Total?: number | null;
}

export type GamePhase =
  | "PreGame"
  | "Lobby"
  | "InvestersProfile"
  | "Personas"
  | "GamePhase1"
  | "GamePhase2"
  | "GamePhase3"
  | "Results";


  export interface LobbyResponse {
  id: string;
  hostId: string;
  currentPhase: GamePhase;
  ageGroup: number;
  schoolName: string;
  schoolCountry: string;
  startTime: string;
  endTime: string | null;
  closedEarly: boolean | null;
  code: string;
  teams: TeamResponseContract[];
}

export interface TeamResponseContract {
  id: string;
  name: string;
  players: Player[];
}

export interface PlayerResponseContract {
  id: string;
  name: string;
  investorsProfile: number | null;
  teamId: string;
  characterPlayer?: CharacterPlayer | null;
}

export interface PlayerRequestContract {
  Name: string; 
}
export interface UpdateTeamIdRequest {
  playerId: string;
  teamId: string;
}

export interface UpdateInvestorsprofileRequestContract {
  playerId: string;
  score: number;
}

export interface UpdatePlayerCharacterSFRequest {
  playerId: string; // Guid as string
  sfVolunteerwork?: number;
  sfSocialLife?: number;
  sfFamilyTime?: number;
  sfEducationTraining?: number;
  sfStudentjobSpend?: number;
  sfStudentjobSave?: number;
  sfHealthyLiving?: number;
}
