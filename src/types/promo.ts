export type TieRule = "rebet" | "consumed";
export type CommissionRule = "full_2c" | "cash_only";
export type Dragon7Rule = "rebet" | "consumed";
export type ActiveTab = "comparison" | "equations" | "ez";

export interface PromoInputs {
  faceValue: number;
  quantity: number;
  tieRule: TieRule;
  commissionRule: CommissionRule;
  dragon7Rule: Dragon7Rule;
}

export interface PromoScenario {
  id: string;
  promoType: string;
  variant: string;
  playerEvRate: number;
  bankerEvRate: number;
  playerEvUsd: number;
  bankerEvUsd: number;
  optimalSideLabel: string;
  optimalSdUsd: number;
}
