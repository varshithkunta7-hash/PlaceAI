"use client";

import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#030712]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-purple-600/20 ring-1 ring-purple-500/30">
            <GraduationCap className="size-5 text-purple-400" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">
            Place<span className="text-purple-400">AI</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/analyze">
            <Button variant="ghost" className="text-zinc-300 hover:text-white">
              Analyze
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
