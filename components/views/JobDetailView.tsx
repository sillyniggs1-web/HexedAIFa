"use client";
import { ChevronLeft } from "lucide-react";
import { useApp } from "@/lib/store";
import { LiquidGlass } from "../glass/LiquidGlass";
import { ChatMessage } from "../chat/ChatMessage";
import { AgentActivity } from "../jobs/AgentActivity";
import { DiffViewer } from "../jobs/DiffViewer";
import { JobStatus } from "../jobs/JobStatus";
import { Terminal } from "../jobs/Terminal";
import { Section } from "./Section";
export function JobDetailView() {
  const { activeJob: j, go, steps, log } = useApp();
  if (!j) return null;
  const running = j.status === "running";
  const lines = running ? log : ["analyzing project...", "reading src/auth/*", "modifying LoginForm.tsx", "running tests...", "all tests passed"];
  return (
    <div className="mx-auto max-w-[980px] animate-rise">
      <LiquidGlass as="button" level={1} interactive onClick={() => go("jobs")} className="mb-2 mt-1 inline-flex h-11 items-center gap-1.5 !rounded-full pl-2.5 pr-4"><ChevronLeft className="h-5 w-5" strokeWidth={1.6} />Jobs</LiquidGlass>
      <h1 className="mb-1.5 text-[clamp(26px,5vw,38px)] font-semibold leading-tight tracking-tight">{j.title}</h1>
      <p className="mb-3 flex flex-wrap items-center gap-2 text-sm text-tx2">{j.agent} · {j.project} <JobStatus status={j.status} /></p>
      <ChatMessage role="user">{j.title === "Fix login crash" ? "Fix the login crash and add validation to the form." : `${j.title}.`}</ChatMessage>
      <ChatMessage role="agent">I&apos;ll inspect the authentication flow and identify the crash first.</ChatMessage>
      <Section title="Agent activity"><AgentActivity steps={steps} status={j.status} /></Section>
      <Section title="Terminal"><Terminal lines={lines} working={running} /></Section>
      <Section title="Changes" aside="2 files"><DiffViewer /></Section>
    </div>);
}
