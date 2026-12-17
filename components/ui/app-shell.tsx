import type { ReactNode } from "react";

import { Brand } from "./brand";

export function AppShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col bg-parchment text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-parchment"
      >
        Skip to content
      </a>

      <header className="border-b border-ink/10">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <Brand />
          <p className="hidden text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate sm:block">
            Scripture · Practice · Progress
          </p>
        </div>
      </header>

      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>

      <footer className="border-t border-ink/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-slate sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>A quiet place for daily Scripture learning.</p>
          <p className="font-mono tracking-wide">PSALM 119:105</p>
        </div>
      </footer>
    </div>
  );
}
