import { useMemo, useState } from "react";
import { ComparisonTableTab } from "./components/ComparisonTableTab";
import { ControlsCard } from "./components/ControlsCard";
import { EquationsTab } from "./components/EquationsTab";
import { EzBaccaratTab } from "./components/EzBaccaratTab";
import { RecommendationBanner } from "./components/RecommendationBanner";
import type { ActiveTab, PromoInputs } from "./types/promo";
import { computePromoScenarios } from "./utils/evCalculator";

export function App() {
  const [inputs, setInputs] = useState<PromoInputs>({
    faceValue: 100,
    quantity: 1,
    tieRule: "rebet",
    commissionRule: "full_2c",
    dragon7Rule: "rebet",
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>("comparison");

  const scenarios = useMemo(() => computePromoScenarios(inputs), [inputs]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl space-y-4 px-4 py-6 sm:px-6">
        <header className="flex flex-col justify-between gap-2 border-b border-slate-800 pb-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              Baccarat &amp; EZ Baccarat Coupon / Free-Play EV Calculator
            </h1>
	    <br />
	    <p>
              Developed by: Long Nguyen
            </p>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Exact 8-deck combinatorial EV, standard deviation, and optimal side solver for Match-Play, One-Time Free-Play &amp; Play-Till-Lose chips
            </p>
          </div>
          <div className="font-mono text-xs text-slate-400">
            8-Deck Shoe (416 Cards) • Dragon 7 = 2.253%
          </div>
        </header>

        <ControlsCard inputs={inputs} onChange={setInputs} />

        <RecommendationBanner inputs={inputs} scenarios={scenarios} />

        <main className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 shadow-lg">
          <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-800 pb-3">
            <button
              type="button"
              onClick={() => setActiveTab("comparison")}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                activeTab === "comparison"
                  ? "bg-emerald-500 text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              1. Banker vs. Player EV Comparison
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("equations")}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                activeTab === "equations"
                  ? "bg-emerald-500 text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              2. Exact Expected Profit Equations
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("ez")}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                activeTab === "ez"
                  ? "bg-emerald-500 text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              3. EZ Baccarat (Dragon 7) Mechanics
            </button>
          </div>

          {activeTab === "comparison" && <ComparisonTableTab scenarios={scenarios} />}
          {activeTab === "equations" && <EquationsTab inputs={inputs} />}
          {activeTab === "ez" && <EzBaccaratTab />}
        </main>
      </div>
    </div>
  );
}

export default App;
