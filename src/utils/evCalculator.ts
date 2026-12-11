import {
  P_B_EZ_REG,
  P_B_S6_REG,
  P_B_SIX,
  P_B_TOTAL,
  P_D7,
  P_P_TOTAL,
  P_T_TOTAL,
} from "../constants/probabilities";
import type { PromoInputs, PromoScenario } from "../types/promo";

export interface EvSdResult {
  ev: number;
  sd: number;
}

export function calcSingleUseEvSd(
  winProb: number,
  winMult: number,
  lossProb: number,
  lossMult: number,
  pushProb: number,
  rebetOnPush: boolean
): EvSdResult {
  let pw: number;
  let pl: number;
  let pp: number;

  if (rebetOnPush) {
    const denom = winProb + lossProb;
    pw = winProb / denom;
    pl = lossProb / denom;
    pp = 0;
  } else {
    pw = winProb;
    pl = lossProb;
    pp = pushProb;
  }

  const ev = pw * winMult + pl * lossMult + pp * 0;
  const eX2 = pw * winMult * winMult + pl * lossMult * lossMult;
  const variance = Math.max(0, eX2 - ev * ev);
  return { ev, sd: Math.sqrt(variance) };
}

export function calcPlayTillLoseEvSd(
  winProb: number,
  winMult: number,
  lossProb: number,
  rebetOnPush: boolean
): EvSdResult {
  const q = rebetOnPush ? winProb / (winProb + lossProb) : winProb;
  const oneMinusQ = Math.max(1e-9, 1 - q);
  const ev = winMult * (q / oneMinusQ);
  const sd = (winMult * Math.sqrt(q)) / oneMinusQ;
  return { ev, sd };
}

export function computePromoScenarios(inputs: PromoInputs): PromoScenario[] {
  const face = Math.max(1, inputs.faceValue || 100);
  const qty = Math.max(1, Math.floor(inputs.quantity || 1));
  const totalFace = face * qty;

  const tieRebet = inputs.tieRule === "rebet";
  const fullComm = inputs.commissionRule === "full_2c";
  const d7Rebet = inputs.dragon7Rule === "rebet";

  const stdMpBankerWin = fullComm ? 1.9 : 1.95;

  const raw: Array<{
    id: string;
    promoType: string;
    variant: string;
    player: EvSdResult;
    banker: EvSdResult;
  }> = [];

  // 1. Match-Play — Standard 5% Commission
  raw.push({
    id: "mp-std",
    promoType: "Match-Play (1:1 Cash)",
    variant: "Standard (5% Comm.)",
    player: calcSingleUseEvSd(P_P_TOTAL, 2.0, P_B_TOTAL, -1.0, P_T_TOTAL, tieRebet),
    banker: calcSingleUseEvSd(P_B_TOTAL, stdMpBankerWin, P_P_TOTAL, -1.0, P_T_TOTAL, tieRebet),
  });

  // 2. Match-Play — EZ Baccarat (Dragon 7)
  let bEzMp: EvSdResult;
  if (tieRebet && d7Rebet) {
    bEzMp = calcSingleUseEvSd(P_B_EZ_REG, 2.0, P_P_TOTAL, -1.0, P_T_TOTAL + P_D7, true);
  } else if (tieRebet && !d7Rebet) {
    const denom = P_B_TOTAL + P_P_TOTAL;
    const pw = P_B_EZ_REG / denom;
    const pl = P_P_TOTAL / denom;
    const ev = 2.0 * pw - 1.0 * pl;
    const eX2 = 4.0 * pw + 1.0 * pl;
    bEzMp = { ev, sd: Math.sqrt(Math.max(0, eX2 - ev * ev)) };
  } else if (!tieRebet && d7Rebet) {
    const denom = 1.0 - P_D7;
    const pw = P_B_EZ_REG / denom;
    const pl = P_P_TOTAL / denom;
    const ev = 2.0 * pw - 1.0 * pl;
    const eX2 = 4.0 * pw + 1.0 * pl;
    bEzMp = { ev, sd: Math.sqrt(Math.max(0, eX2 - ev * ev)) };
  } else {
    bEzMp = calcSingleUseEvSd(P_B_EZ_REG, 2.0, P_P_TOTAL, -1.0, P_T_TOTAL + P_D7, false);
  }

  raw.push({
    id: "mp-ez",
    promoType: "Match-Play (1:1 Cash)",
    variant: "EZ Baccarat (Dragon 7)",
    player: calcSingleUseEvSd(P_P_TOTAL, 2.0, P_B_TOTAL, -1.0, P_T_TOTAL, tieRebet),
    banker: bEzMp,
  });

  // 3. Match-Play — Super 6 (Banker 6 pays 0.5:1)
  let bS6Mp: EvSdResult;
  if (tieRebet) {
    const denom = P_B_TOTAL + P_P_TOTAL;
    const pReg = P_B_S6_REG / denom;
    const pSix = P_B_SIX / denom;
    const pPl = P_P_TOTAL / denom;
    const ev = 2.0 * pReg + 1.0 * pSix - 1.0 * pPl;
    const eX2 = 4.0 * pReg + 1.0 * pSix + 1.0 * pPl;
    bS6Mp = { ev, sd: Math.sqrt(Math.max(0, eX2 - ev * ev)) };
  } else {
    const ev = 2.0 * P_B_S6_REG + 1.0 * P_B_SIX - 1.0 * P_P_TOTAL;
    const eX2 = 4.0 * P_B_S6_REG + 1.0 * P_B_SIX + 1.0 * P_P_TOTAL;
    bS6Mp = { ev, sd: Math.sqrt(Math.max(0, eX2 - ev * ev)) };
  }

  raw.push({
    id: "mp-s6",
    promoType: "Match-Play (1:1 Cash)",
    variant: "Super 6 (B6 = 0.5:1)",
    player: calcSingleUseEvSd(P_P_TOTAL, 2.0, P_B_TOTAL, -1.0, P_T_TOTAL, tieRebet),
    banker: bS6Mp,
  });

  // 4. One-Time Free-Play — Standard
  raw.push({
    id: "fp-std",
    promoType: "One-Time Free-Play",
    variant: "Standard (5% Comm.)",
    player: calcSingleUseEvSd(P_P_TOTAL, 1.0, P_B_TOTAL, 0.0, P_T_TOTAL, tieRebet),
    banker: calcSingleUseEvSd(P_B_TOTAL, 0.95, P_P_TOTAL, 0.0, P_T_TOTAL, tieRebet),
  });

  // 5. One-Time Free-Play — EZ Baccarat
  let bEzFp: EvSdResult;
  if (tieRebet && d7Rebet) {
    bEzFp = calcSingleUseEvSd(P_B_EZ_REG, 1.0, P_P_TOTAL, 0.0, P_T_TOTAL + P_D7, true);
  } else if (tieRebet && !d7Rebet) {
    const pw = P_B_EZ_REG / (P_B_TOTAL + P_P_TOTAL);
    bEzFp = { ev: pw, sd: Math.sqrt(Math.max(0, pw - pw * pw)) };
  } else if (!tieRebet && d7Rebet) {
    const pw = P_B_EZ_REG / (1.0 - P_D7);
    bEzFp = { ev: pw, sd: Math.sqrt(Math.max(0, pw - pw * pw)) };
  } else {
    bEzFp = calcSingleUseEvSd(P_B_EZ_REG, 1.0, P_P_TOTAL, 0.0, P_T_TOTAL + P_D7, false);
  }

  raw.push({
    id: "fp-ez",
    promoType: "One-Time Free-Play",
    variant: "EZ Baccarat (Dragon 7)",
    player: calcSingleUseEvSd(P_P_TOTAL, 1.0, P_B_TOTAL, 0.0, P_T_TOTAL, tieRebet),
    banker: bEzFp,
  });

  // 6. Play-Till-Lose Chip — Standard
  raw.push({
    id: "ptl-std",
    promoType: "Play-Till-Lose Chip",
    variant: "Standard (5% Comm.)",
    player: calcPlayTillLoseEvSd(P_P_TOTAL, 1.0, P_B_TOTAL, tieRebet),
    banker: calcPlayTillLoseEvSd(P_B_TOTAL, 0.95, P_P_TOTAL, tieRebet),
  });

  // 7. Play-Till-Lose Chip — EZ Baccarat
  const bEzPtl = tieRebet
    ? calcPlayTillLoseEvSd(P_B_EZ_REG, 1.0, P_P_TOTAL, true)
    : calcPlayTillLoseEvSd(P_B_EZ_REG, 1.0, P_P_TOTAL + P_T_TOTAL, d7Rebet);

  raw.push({
    id: "ptl-ez",
    promoType: "Play-Till-Lose Chip",
    variant: "EZ Baccarat (Dragon 7)",
    player: calcPlayTillLoseEvSd(P_P_TOTAL, 1.0, P_B_TOTAL, tieRebet),
    banker: bEzPtl,
  });

  return raw.map((item) => {
    const diff = item.banker.ev - item.player.ev;
    let optimalSideLabel = "TIE (Equal EV)";
    let sdRate = item.player.sd;

    if (diff > 1e-6) {
      optimalSideLabel = `BANKER (+${(diff * 100).toFixed(2)}%)`;
      sdRate = item.banker.sd;
    } else if (diff < -1e-6) {
      optimalSideLabel = `PLAYER (+${((-diff) * 100).toFixed(2)}%)`;
      sdRate = item.player.sd;
    }

    return {
      id: item.id,
      promoType: item.promoType,
      variant: item.variant,
      playerEvRate: item.player.ev,
      bankerEvRate: item.banker.ev,
      playerEvUsd: item.player.ev * totalFace,
      bankerEvUsd: item.banker.ev * totalFace,
      optimalSideLabel,
      optimalSdUsd: sdRate * face,
    };
  });
}

export function buildEquationsSheet(inputs: PromoInputs): string {
  const face = Math.max(1, inputs.faceValue || 100);
  const qty = Math.max(1, Math.floor(inputs.quantity || 1));
  const totalFace = face * qty;

  const pBNt = P_B_TOTAL / (P_B_TOTAL + P_P_TOTAL);
  const pPNt = P_P_TOTAL / (P_B_TOTAL + P_P_TOTAL);
  const pBEzNt = P_B_EZ_REG / (P_B_TOTAL + P_P_TOTAL);
  const pD7Nt = P_D7 / (P_B_TOTAL + P_P_TOTAL);

  const mpPlayerUsd = (2.0 * pPNt - 1.0 * pBNt) * totalFace;
  const mpStdFullUsd = (1.9 * pBNt - 1.0 * pPNt) * totalFace;
  const mpStdCashUsd = (1.95 * pBNt - 1.0 * pPNt) * totalFace;
  const mpEzRebetUsd = ((2.0 * P_B_EZ_REG - P_P_TOTAL) / (P_B_EZ_REG + P_P_TOTAL)) * totalFace;
  const mpEzConsumedUsd = (2.0 * pBEzNt - 1.0 * pPNt) * totalFace;

  const fpPlayerUsd = pPNt * totalFace;
  const fpStdBankerUsd = 0.95 * pBNt * totalFace;
  const fpEzRebetUsd = (P_B_EZ_REG / (P_B_EZ_REG + P_P_TOTAL)) * totalFace;
  const fpEzConsumedUsd = pBEzNt * totalFace;

  const ptlPlayerUsd = (pPNt / (1.0 - pPNt)) * totalFace;
  const ptlStdBankerUsd = ((0.95 * pBNt) / (1.0 - pBNt)) * totalFace;
  const ptlEzBankerUsd = (P_B_EZ_REG / P_P_TOTAL) * totalFace;

  return [
    `EXACT EXPECTED PROFIT EQUATIONS (Face C = $${face.toFixed(2)}, Qty = ${qty}, Total Face = $${totalFace.toFixed(2)})`,
    "=".repeat(98),
    "",
    "1. CONDITIONAL NON-TIE PROBABILITIES (8-Deck Shoe, 416 Cards)",
    `   • p_B (all Banker)      = ${P_B_TOTAL.toFixed(6)}   |   p_B | no tie     = ${pBNt.toFixed(6)}`,
    `   • p_B,reg (EZ 1:1 win)  = ${P_B_EZ_REG.toFixed(6)}   |   p_B,reg | no tie = ${pBEzNt.toFixed(6)}`,
    `   • p_D7 (EZ Dragon 7)    = ${P_D7.toFixed(6)}   |   p_D7 | no tie    = ${pD7Nt.toFixed(6)}`,
    `   • p_P (Player win)      = ${P_P_TOTAL.toFixed(6)}   |   p_P | no tie     = ${pPNt.toFixed(6)}`,
    `   • p_T (Tie)             = ${P_T_TOTAL.toFixed(6)}`,
    "",
    "2. MATCH-PLAY COUPON EQUATIONS (Requires $C Cash Match alongside $C Coupon)",
    "   • Player Bet (1:1 payout, Tie re-bets):",
    `     E[Profit]_Player = C * (2 * p_P|no_tie - p_B|no_tie) = +0.4795 * C  -->  +$${mpPlayerUsd.toFixed(2)}`,
    "",
    "   • Standard Banker Bet (5% Commission):",
    `     - Full 5% comm on 2C (1.90x): E[Profit] = C * (1.90 * p_B|no_tie - p_P|no_tie) = +0.4698 * C  -->  +$${mpStdFullUsd.toFixed(2)}`,
    `     - Cash-only 5% comm  (1.95x): E[Profit] = C * (1.95 * p_B|no_tie - p_P|no_tie) = +0.4951 * C  -->  +$${mpStdCashUsd.toFixed(2)}`,
    "",
    "   • EZ Baccarat Banker Bet (No Commission; Dragon 7 Pushes):",
    `     - Dragon 7 Re-Bets Coupon:   E[Profit] = C * (2*p_B,reg - p_P) / (p_B,reg + p_P) = +0.4834 * C  -->  +$${mpEzRebetUsd.toFixed(2)}`,
    `     - Dragon 7 Consumes Coupon:  E[Profit] = C * (2*p_B,reg|no_tie - p_P|no_tie)      = +0.4707 * C  -->  +$${mpEzConsumedUsd.toFixed(2)}`,
    "",
    "3. ONE-TIME NON-NEGOTIABLE FREE-PLAY EQUATIONS ($F Promo Voucher, $0 Cash Risked)",
    "   • Player Bet (1:1 payout, Tie re-bets):",
    `     E[Profit]_Player = F * p_P|no_tie = +0.4932 * F  -->  +$${fpPlayerUsd.toFixed(2)}`,
    "",
    "   • Standard Banker Bet (0.95:1 payout after 5% commission):",
    `     E[Profit]_Banker = F * (0.95 * p_B|no_tie) = +0.4815 * F  -->  +$${fpStdBankerUsd.toFixed(2)}`,
    "",
    "   • EZ Baccarat Banker Bet (1.00:1 payout; Dragon 7 Pushes):",
    `     - Dragon 7 Re-Bets Free-Play:  E[Profit] = F * p_B,reg / (p_B,reg + p_P) = +0.4942 * F  -->  +$${fpEzRebetUsd.toFixed(2)}`,
    `     - Dragon 7 Consumes Free-Play: E[Profit] = F * p_B,reg|no_tie          = +0.4819 * F  -->  +$${fpEzConsumedUsd.toFixed(2)}`,
    "",
    "4. PLAY-TILL-LOSE PROMO CHIP EQUATIONS (Geometric Series Until First Loss)",
    "   • E[Profit] = F * (Payout_Multiplier * q) / (1 - q),  where q = P(Win | Non-Push)",
    `     - Player (1:1):           +0.9731 * F  -->  +$${ptlPlayerUsd.toFixed(2)}`,
    `     - Standard Banker (0.95): +0.9762 * F  -->  +$${ptlStdBankerUsd.toFixed(2)}`,
    `     - EZ Banker (1:1):        +0.9773 * F  -->  +$${ptlEzBankerUsd.toFixed(2)}`,
  ].join("\n");
}
