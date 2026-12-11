// Exact 8-Deck (416-Card) Baccarat Combinatorial Probabilities
export const P_B_TOTAL = 0.458597; // All Banker wins
export const P_P_TOTAL = 0.446247; // All Player wins
export const P_T_TOTAL = 0.095156; // All Ties

// EZ Baccarat Split (Dragon 7 = 3-card Banker 7 win)
export const P_D7 = 0.02253; // Dragon 7 probability (~1 in 44.39 hands)
export const P_B_EZ_REG = P_B_TOTAL - P_D7; // 0.436067 (1:1 Banker wins in EZ Baccarat)

// Super 6 / No-Commission Split (Banker wins on 6 = 0.5:1)
export const P_B_SIX = 0.053874; // Banker wins with total of 6
export const P_B_S6_REG = P_B_TOTAL - P_B_SIX; // 0.404723 (1:1 Banker wins in Super 6)
