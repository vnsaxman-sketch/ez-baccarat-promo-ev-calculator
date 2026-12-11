import React from "react";
import type { CommissionRule, Dragon7Rule, PromoInputs, TieRule } from "../types/promo";

interface ControlsCardProps {
  inputs: PromoInputs;
  onChange: (next: PromoInputs) => void;
}

export const ControlsCard: React.FC<ControlsCardProps> = ({ inputs, onChange }) => {
  const update = <K extends keyof PromoInputs>(key: K, value: PromoInputs[K]) => {
    onChange({ ...inputs, [key]: value });
  };

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 shadow-lg">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Coupon Face Value ($)
          </label>
          <input
            type="number"
            min={1}
            step={10}
            value={inputs.faceValue}
            onChange={(e) => update("faceValue", Math.max(1, Number(e.target.value) || 1))}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Coupon Quantity
          </label>
          <input
            type="number"
            min={1}
            max={500}
            step={1}
            value={inputs.quantity}
            onChange={(e) => update("quantity", Math.max(1, Math.floor(Number(e.target.value) || 1)))}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Tie Outcome Rule
          </label>
          <select
            value={inputs.tieRule}
            onChange={(e) => update("tieRule", e.target.value as TieRule)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
          >
            <option value="rebet">Re-Bet (Standard Push)</option>
            <option value="consumed">Consumed on Tie</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            Std Banker Commission
          </label>
          <select
            value={inputs.commissionRule}
            onChange={(e) => update("commissionRule", e.target.value as CommissionRule)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
          >
            <option value="full_2c">Full 5% on 2C Win (1.90x)</option>
            <option value="cash_only">Cash Half Only (1.95x)</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
            EZ Dragon 7 Push Rule
          </label>
          <select
            value={inputs.dragon7Rule}
            onChange={(e) => update("dragon7Rule", e.target.value as Dragon7Rule)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
          >
            <option value="rebet">Re-Bet Coupon on Dragon 7</option>
            <option value="consumed">Coupon Consumed on Dragon 7</option>
          </select>
        </div>
      </div>
    </section>
  );
};
