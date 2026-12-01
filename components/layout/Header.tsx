"use client";
import { Bell, Search } from "lucide-react";
import { LiquidGlass } from "../glass/LiquidGlass";
import { useApp } from "@/lib/store";
export function Header() {
  const { flash, setComposerOpen } = useApp();
  return (
    <header className="flex flex-none items-center gap-3 px-[18px] py-3.5 md:px-6 md:py-[18px]">
      <div className="flex items-center gap-2.5 text-sm font-bold tracking-[.14em]">
        <span className="grid h-7 w-7 place-items-center rounded-[9px] bg-gradient-to-br from-ac to-ac2 shadow-[0_0_20px_rgba(124,140,255,.5)]">
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-white" strokeWidth="1.8"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /></svg>
        </span>HEXED AI
      </div>
      <div className="flex-1" />
      <LiquidGlass as="button" level={1} interactive onClick={() => setComposerOpen(true)} aria-label="Search or create"
        className="hidden h-11 w-[300px] items-center gap-2.5 !rounded-full px-4 text-tx3 md:flex"><Search className="h-5 w-5" strokeWidth={1.6} /><span>Search</span><span className="ml-auto text-xs">Ctrl K</span></LiquidGlass>
      <LiquidGlass as="button" level={1} interactive aria-label="Notifications" onClick={() => flash("No new notifications")} className="grid h-11 w-11 place-items-center !rounded-2xl"><Bell className="h-5 w-5" strokeWidth={1.6} /></LiquidGlass>
      <div aria-label="Profile" className="grid h-11 w-11 place-items-center rounded-full border-2 border-white/20 bg-gradient-to-br from-ac2 to-[#3ad0ff] font-bold">H</div>
    </header>
  );
}
