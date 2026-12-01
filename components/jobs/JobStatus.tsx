import { Check, X } from "lucide-react";
import type { Status } from "@/lib/types";
const M = { running: ["Running", "text-[#aab4ff] bg-ac/15"], completed: ["Completed", "text-ok bg-ok/10"], failed: ["Failed", "text-bad bg-bad/10"] } as const;
export function JobStatus({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] ${M[status][1]}`}>
      {status === "running" ? <i className="h-2 w-2 animate-pulseDot rounded-full bg-ac shadow-[0_0_12px_#7c8cff]" /> : status === "completed" ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}{M[status][0]}
    </span>
  );
}
