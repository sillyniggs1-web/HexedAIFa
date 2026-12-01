"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AGENTS, INITIAL_JOBS, LOG, MODELS, PROJECTS } from "./data";
import type { Ambient, Job, View } from "./types";

interface Ctx {
  view: View; go: (v: View) => void;
  jobs: Job[]; jobId: number; openJob: (id: number) => void; activeJob?: Job;
  agent: string | null; toggleAgent: (n: string) => void;
  draft: { project: string; agent: string; model: string; text: string }; setDraft: (d: Partial<Ctx["draft"]>) => void;
  composerOpen: boolean; setComposerOpen: (o: boolean) => void; runTask: () => void; stopJob: () => void;
  steps: number; log: string[]; ambient: Ambient;
  toast: string | null; flash: (m: string) => void;
  prefs: { motion: boolean; blur: boolean }; setPref: (k: "motion" | "blur", v: boolean) => void;
}
const C = createContext<Ctx | null>(null);
export const useApp = () => { const c = useContext(C); if (!c) throw new Error("AppProvider missing"); return c; };

/** Mock state only — swap the simulation for real API calls later. */
export function AppProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>("home");
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [jobId, setJobId] = useState(1);
  const [agent, setAgent] = useState<string | null>(null);
  const [draft, setD] = useState({ project: PROJECTS[0], agent: "OpenCode", model: MODELS[0], text: "" });
  const [composerOpen, setComposerOpen] = useState(false);
  const [steps, setSteps] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [prefs, setPrefs] = useState({ motion: true, blur: true });
  const timer = useRef<ReturnType<typeof setInterval>>();
  const tt = useRef<ReturnType<typeof setTimeout>>();

  const flash = useCallback((m: string) => { setToast(m); clearTimeout(tt.current); tt.current = setTimeout(() => setToast(null), 2600); }, []);
  const patch = (id: number, p: Partial<Job>) => setJobs((js) => js.map((j) => (j.id === id ? { ...j, ...p } : j)));

  const simulate = useCallback((id: number) => {
    clearInterval(timer.current); let n = 0; setSteps(0); setLog([]);
    timer.current = setInterval(() => {
      n++; setSteps(n); setLog(LOG.slice(0, n));
      if (n >= 5) {
        clearInterval(timer.current); patch(id, { status: "completed", when: "just now" });
        setLog([...LOG, "all tests passed"]); setDone(true); flash("Task completed"); setTimeout(() => setDone(false), 4000);
      }
    }, 1800);
  }, [flash]);

  useEffect(() => { const t = setTimeout(() => simulate(1), 1200); return () => { clearTimeout(t); clearInterval(timer.current); }; }, [simulate]);
  useEffect(() => { document.documentElement.style.setProperty("--b", prefs.blur ? "18px" : "0px"); }, [prefs.blur]);

  const runTask = () => {
    const t = draft.text.trim() || "Fix login crash";
    const job: Job = { id: Date.now(), title: t.length > 40 ? t.slice(0, 38) + "…" : t, agent: draft.agent, project: draft.project, status: "running", when: "now" };
    setJobs((j) => [job, ...j]); setJobId(job.id); setView("job"); setComposerOpen(false);
    setD((d) => ({ ...d, text: "" })); flash("Agent started"); simulate(job.id);
  };
  const stopJob = () => { clearInterval(timer.current); patch(jobId, { status: "failed" }); flash("Agent stopped"); };
  const running = jobs.some((j) => j.status === "running");
  const ambient: Ambient = running ? "running" : done ? "done" : agent ? "selected" : "idle";

  const value = useMemo<Ctx>(() => ({
    view, go: (v) => setView(v), jobs, jobId, openJob: (id) => { setJobId(id); setView("job"); }, activeJob: jobs.find((j) => j.id === jobId),
    agent, toggleAgent: (n) => { setAgent((a) => (a === n ? null : n)); setD((d) => ({ ...d, agent: n })); },
    draft, setDraft: (p) => setD((d) => ({ ...d, ...p })), composerOpen, setComposerOpen, runTask, stopJob,
    steps, log, ambient, toast, flash, prefs, setPref: (k, v) => setPrefs((p) => ({ ...p, [k]: v })),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [view, jobs, jobId, agent, draft, composerOpen, steps, log, ambient, toast, prefs]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export { AGENTS };
