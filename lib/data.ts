import type { Agent, Job } from "./types";
export const AGENTS: Agent[] = [
  { name: "Claude Code", c1: "#ff9d6b", c2: "#c25cff" }, { name: "Codex", c1: "#5fe3b0", c2: "#2a9fd8" },
  { name: "OpenCode", c1: "#7c8cff", c2: "#b07cff" }, { name: "Pi", c1: "#ff7aa8", c2: "#ff9d6b" },
  { name: "Cline", c1: "#3ad0ff", c2: "#5a6bff" }, { name: "Hermes", c1: "#ffd36b", c2: "#ff7a5c" },
  { name: "Aider", c1: "#a6e86b", c2: "#2fb4a0" },
];
export const PROJECTS = ["HEXED/Fog-Editor", "HEXED/HexedAI", "HEXED/BulletTraces"];
export const MODELS = ["Automatic", "Fast", "Balanced", "Deep reasoning"];
export const STEPS = ["Analyzing project", "Reading source files", "Planning changes", "Editing code", "Running tests"];
export const LOG = ["analyzing project...", "reading src/...", "planning changes...", "modifying component...", "running tests..."];
export const INITIAL_JOBS: Job[] = [
  { id: 1, title: "Fix login crash", agent: "OpenCode", project: PROJECTS[0], status: "running", when: "now" },
  { id: 2, title: "Refactor configuration menu", agent: "Claude Code", project: PROJECTS[1], status: "completed", when: "4 min ago" },
  { id: 3, title: "Add responsive layout", agent: "Codex", project: PROJECTS[1], status: "completed", when: "1 h ago" },
  { id: 4, title: "Fix memory issue", agent: "Aider", project: PROJECTS[2], status: "failed", when: "Yesterday" },
];
export const DIFF: { t: "f" | "a" | "d"; s: string }[] = [
  { t: "f", s: "src/auth/LoginForm.tsx" },
  { t: "d", s: "- const user = await login(form.email, form.pw)" },
  { t: "d", s: "- setUser(user.profile.name)" },
  { t: "a", s: "+ if (!isValidEmail(form.email)) return setError('Enter a valid email')" },
  { t: "a", s: "+ const user = await login(form.email, form.pw)" },
  { t: "a", s: "+ setUser(user?.profile?.name ?? 'Guest')" },
  { t: "f", s: "src/auth/validate.ts" },
  { t: "a", s: "+ export const isValidEmail = (v: string) => /^\\S+@\\S+\\.\\S+$/.test(v)" },
];
