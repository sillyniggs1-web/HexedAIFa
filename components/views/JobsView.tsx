"use client";
import { PROJECTS } from "@/lib/data";
import { useApp } from "@/lib/store";
import { JobCard } from "../jobs/JobCard";
import { ProjectCard } from "../projects/ProjectCard";
import { PageTitle, Section, JOB_GRID } from "./Section";
export function JobsView() {
  const { jobs, openJob } = useApp();
  return (
    <div className="mx-auto max-w-[980px] animate-rise"><PageTitle title="Jobs" sub="Everything your agents have worked on." />
      <div className={JOB_GRID}>{jobs.map((j) => <JobCard key={j.id} job={j} onOpen={() => openJob(j.id)} />)}</div>
      <Section title="Projects"><div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3">{PROJECTS.map((p) => <ProjectCard key={p} name={p} tasks={jobs.filter((j) => j.project === p).length} />)}</div></Section>
    </div>);
}
