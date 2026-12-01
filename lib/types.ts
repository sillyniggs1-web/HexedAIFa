export type Status = "running" | "completed" | "failed";
export type View = "home" | "agents" | "jobs" | "settings" | "job";
export interface Agent { name: string; c1: string; c2: string }
export interface Job { id: number; title: string; agent: string; project: string; status: Status; when: string }
export type Ambient = "idle" | "selected" | "running" | "done";
