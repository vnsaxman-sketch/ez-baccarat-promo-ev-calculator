import React from "react";
import type { PromoScenario } from "../types/promo";

interface ComparisonTableTabProps {
  scenarios: PromoScenario[];
}

export const ComparisonTableTab: React.FC<ComparisonTableTabProps> = ({ scenarios }) => {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
      <table className="w-full border-collapse text-left font-mono text-xs md:text-sm">
        <thead>
          <tr className="border-b border-slate-800 bg-slate-900 font-sans text-xs uppercase tracking-wider text-slate-300">
            <th className="px-4 py-3">Coupon / Promo Type</th>
            <th className="px-4 py-3">Baccarat Variant</th>
            <th className="px-4 py-3 text-right">Player EV (%)</th>
            <th className="px-4 py-3 text-right">Banker EV (%)</th>
            <th className="px-4 py-3 text-right">Player Net EV ($)</th>
            <th className="px-4 py-3 text-right">Banker Net EV ($)</th>
            <th className="px-4 py-3 text-right">1-Coupon SD ($)</th>
            <th className="px-4 py-3">Optimal Side</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/70">
          {scenarios.map((row) => {
            const bankerLeads = row.bankerEvRate > row.playerEvRate + 1e-6;
            const playerLeads = row.playerEvRate > row.bankerEvRate + 1e-6;

            return (
              <tr key={row.id} className="transition-colors hover:bg-slate-900/60">
                <td className="px-4 py-3 font-sans font-medium text-white">{row.promoType}</td>
                <td className="px-4 py-3 font-sans text-slate-300">{row.variant}</td>
                <td
                  className={`px-4 py-3 text-right ${
                    playerLeads ? "font-semibold text-emerald-400" : "text-slate-200"
                  }`}
                >
                  +{(row.playerEvRate * 100).toFixed(2)}%
                </td>
                <td
                  className={`px-4 py-3 text-right ${
                    bankerLeads ? "font-semibold text-emerald-400" : "text-slate-200"
                  }`}
                >
                  +{(row.bankerEvRate * 100).toFixed(2)}%
                </td>
                <td
                  className={`px-4 py-3 text-right ${
                    playerLeads ? "font-semibold text-emerald-400" : "text-slate-200"
                  }`}
                >
                  +${row.playerEvUsd.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td
                  className={`px-4 py-3 text-right ${
                    bankerLeads ? "font-semibold text-emerald-400" : "text-slate-200"
                  }`}
                >
                  +${row.bankerEvUsd.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-3 text-right text-slate-400">
                  ±${row.optimalSdUsd.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-3 font-sans">
                  <span className="inline-block rounded-md border border-emerald-500/30 bg-emerald-950/50 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                    {row.optimalSideLabel}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
