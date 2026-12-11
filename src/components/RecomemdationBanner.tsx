import React from "react";
import type { PromoInputs, PromoScenario } from "../types/promo";

interface RecommendationBannerProps {
  inputs: PromoInputs;
  scenarios: PromoScenario[];
}

export const RecommendationBanner: React.FC<RecommendationBannerProps> = ({ inputs, scenarios }) => {
  const totalFace = Math.max(1, inputs.faceValue) * Math.max(1, inputs.quantity);
  const stdMp = scenarios.find((s) => s.id === "mp-std");
  const stdFp = scenarios.find((s) => s.id === "fp-std");
  const ezMp = scenarios.find((s) => s.id === "mp-ez");
  const ezFp = scenarios.find((s) => s.id === "fp-ez");

  const ezMpBestSide = ezMp && ezMp.bankerEvRate > ezMp.playerEvRate ? "BANKER" : "PLAYER";
  const ezMpBestUsd = ezMp ? Math.max(ezMp.bankerEvUsd, ezMp.playerEvUsd) : 0;

  const ezFpBestSide = ezFp && ezFp.bankerEvRate > ezFp.playerEvRate ? "BANKER" : "PLAYER";
  const ezFpBestUsd = ezFp ? Math.max(ezFp.bankerEvUsd, ezFp.playerEvUsd) : 0;

  return (
    <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/25 px-4 py-3 text-sm text-emerald-200">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-emerald-300">
          Total Promo Face: ${totalFace.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
        <span className="text-xs text-emerald-400/80">
          Bead Plate streak patterns do not alter coupon EV
        </span>
      </div>
      <div className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1 text-xs md:text-sm">
        <span>
          <strong>Standard:</strong> Bet <strong>PLAYER</strong> on Match-Play (+${(stdMp?.playerEvUsd ?? 0).toFixed(2)}) &amp; Free-Play (+${(stdFp?.playerEvUsd ?? 0).toFixed(2)})
        </span>
        <span>
          <strong>EZ Baccarat:</strong> Bet <strong>{ezMpBestSide}</strong> on Match-Play (+${ezMpBestUsd.toFixed(2)}) &amp; <strong>{ezFpBestSide}</strong> on Free-Play (+${ezFpBestUsd.toFixed(2)})
        </span>
      </div>
    </div>
  );
};
