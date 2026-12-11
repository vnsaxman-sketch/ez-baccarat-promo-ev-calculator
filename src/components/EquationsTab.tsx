import React, { useMemo } from "react";
import type { PromoInputs } from "../types/promo";
import { buildEquationsSheet } from "../utils/evCalculator";

interface EquationsTabProps {
  inputs: PromoInputs;
}

export const EquationsTab: React.FC<EquationsTabProps> = ({ inputs }) => {
  const sheet = useMemo(() => buildEquationsSheet(inputs), [inputs]);

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
      <pre className="overflow-x-auto whitespace-pre font-mono text-xs leading-relaxed text-slate-200 md:text-sm">
        {sheet}
      </pre>
    </div>
  );
};
