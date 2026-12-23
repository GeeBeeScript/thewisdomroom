import { forwardRef } from "react";
import { Check, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { languages } from "@/actions/action-helpers";
import type { TranslationStatus } from "@/lib/run-translations";

interface TranslationProgressProps {
  statuses: Record<string, TranslationStatus>;
  busy: boolean;
  onRetry: () => void;
}

const TranslationProgress = forwardRef<HTMLDivElement, TranslationProgressProps>(
  ({ statuses, busy, onRetry }, ref) => {
    const failed = Object.values(statuses).some((s) => s === "failed");

    return (
      <div ref={ref} className="rounded-xl border border-gray-200 bg-white p-5" aria-live="polite">
        <p className="font-semibold text-[#222]">
          {busy ? "Translating…" : failed ? "Some translations failed" : "Translations complete"}
        </p>
        <p className="text-sm text-[#666] mt-1">This can take a few minutes. Please keep this page open.</p>
        <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {languages.map(({ code, name }) => {
            const status = statuses[code] ?? "pending";
            return (
              <li key={code} className="flex items-center gap-2 rounded-lg border border-gray-100 px-3 py-2 text-sm">
                {status === "done" && <Check size={16} className="text-green-600 shrink-0" />}
                {status === "failed" && <X size={16} className="text-red-600 shrink-0" />}
                {status === "running" && <Loader2 size={16} className="animate-spin text-[#666] shrink-0" />}
                {status === "pending" && <span className="size-4 rounded-full border border-gray-300 shrink-0" />}
                <span className="truncate">{name}</span>
              </li>
            );
          })}
        </ul>
        {!busy && failed && (
          <Button type="button" className="mt-4" onClick={onRetry}>
            Retry failed languages
          </Button>
        )}
      </div>
    );
  },
);

TranslationProgress.displayName = "TranslationProgress";

export default TranslationProgress;
