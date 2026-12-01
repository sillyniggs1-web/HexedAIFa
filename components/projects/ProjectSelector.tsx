"use client";
import { PROJECTS } from "@/lib/data";
import { GlassSelect } from "../glass/GlassSelect";
export function ProjectSelector({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return <GlassSelect label="Project" value={value} options={PROJECTS} onChange={onChange} />;
}
