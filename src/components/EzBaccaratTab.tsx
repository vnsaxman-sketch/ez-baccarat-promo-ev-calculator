import React from "react";
import {
  P_B_EZ_REG,
  P_B_TOTAL,
  P_D7,
  P_P_TOTAL,
  P_T_TOTAL,
} from "../constants/probabilities";

export const EzBaccaratTab: React.FC = () => {
  const nonTieDenom = P_B_TOTAL + P_P_TOTAL;

  const rows = [
    {
      outcome: "Banker Win (Non-Dragon 7)",
      rawProb: `${(P_B_EZ_REG * 100).toFixed(4)}%`,
      condNoTie: `${((P_B_EZ_REG / nonTieDenom) * 100).toFixed(4)}%`,
      stdBanker: "+0.95 : 1",
      ezBanker: "+1.00 : 1",
      player: "-1.00 : 1",
    },
    {
      outcome: "Banker Dragon 7 (3-Card 7)",
      rawProb: `${(P_D7 * 100).toFixed(4)}%`,
      condNoTie: `${((P_D7 / nonTieDenom) * 100).toFixed(4)}%`,
      stdBanker: "+0.95 : 1",
      ezBanker: "0.00 (Push)",
      player: "-1.00 : 1",
    },
    {
      outcome: "Player Win",
      rawProb: `${(P_P_TOTAL * 100).toFixed(4)}%`,
      condNoTie: `${((P_P_TOTAL / nonTieDenom) * 100).toFixed(4)}%`,
      stdBanker: "-1.00 : 1",
      ezBanker: "-1.00 : 1",
      player: "+1.00 : 1",
    },
    {
      outcome: "Tie",
      rawProb: `${(P_T_TOTAL * 100).toFixed(4)}%`,
      condNoTie: "Re-bet / Push",
      stdBanker: "0.00 (Push)",
      ezBanker: "0.00 (Push)",
      player: "0.00 (Push)",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
        <table className="w-full border-collapse text-left font-mono text-xs md:text-sm">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900 font-sans text-xs uppercase tracking-wider text-slate-300">
              <th className="px-4 py-3">Hand Outcome (8-Deck Shoe)</th>
              <th className="px-4 py-3 text-right">Raw Prob</th>
              <th className="px-4 py-3 text-right">Cond. (No Tie)</th>
              <th className="px-4 py-3 text-center">Std Banker</th>
              <th className="px-4 py-3 text-center">EZ Banker</th>
              <th className="px-4 py-3 text-center">Player</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {rows.map((r) => (
              <tr key={r.outcome} className="hover:bg-slate-900/60">
                <td className="px-4 py-3 font-sans font-medium text-white">{r.outcome}</td>
                <td className="px-4 py-3 text-right text-slate-200">{r.rawProb}</td>
                <td className="px-4 py-3 text-right text-slate-300">{r.condNoTie}</td>
                <td className="px-4 py-3 text-center text-slate-300">{r.stdBanker}</td>
                <td className="px-4 py-3 text-center text-emerald-300">{r.ezBanker}</td>
                <td className="px-4 py-3 text-center text-sky-300">{r.player}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-300">
        <h3 className="mb-2 font-semibold text-white">Why EZ Baccarat Changes Coupon Strategy</h3>
        <ul className="list-disc space-y-1.5 pl-5 text-slate-300">
          <li>
            Eliminating the 5% commission removes the commission tax on promotional face value, boosting EZ Banker coupon EV relative to Standard Banker.
          </li>
          <li>
            If <strong>Dragon 7 allows you to re-bet the coupon</strong>, EZ Banker (+48.34% Match-Play / +49.42% One-Time Free-Play) edges out Player (+47.95% / +49.32%).
          </li>
          <li>
            If <strong>Dragon 7 consumes the coupon as a push</strong>, EZ Banker drops to +47.07% (Match-Play) and +48.19% (One-Time Free-Play), making Player the stronger play.
          </li>
        </ul>
      </div>
    </div>
  );
};
