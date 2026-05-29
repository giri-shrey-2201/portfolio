"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-surface/70 dark:bg-surface/70 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(0,219,233,0.1)] transition-all">
        <div className="flex justify-between items-center px-6 md:px-20 h-20 w-full">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>deployed_code</span>
            <span className="font-headline-md text-headline-md font-bold tracking-tighter text-primary-fixed-dim">S.GIRI</span>
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <Link href="/" className="font-label-md text-label-md text-primary-fixed-dim font-bold transition-colors duration-300">Home</Link>
            <Link href="/projects" className="font-label-md text-label-md text-on-surface-variant hover:text-secondary-fixed-dim transition-colors duration-300">Projects</Link>
            <Link href="#skills" className="font-label-md text-label-md text-on-surface-variant hover:text-secondary-fixed-dim transition-colors duration-300">Skills</Link>
            <Link href="#contact" className="font-label-md text-label-md text-on-surface-variant hover:text-secondary-fixed-dim transition-colors duration-300">Contact</Link>
          </nav>
          <button className="md:hidden text-on-surface-variant">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center h-16 px-4 pb-safe md:hidden bg-surface-container-low/60 backdrop-blur-xl border-t border-white/10 rounded-t-xl z-50 shadow-[0_-5px_25px_rgba(182,0,248,0.15)]">
        <Link href="/" className="flex flex-col items-center justify-center text-primary-fixed-dim bg-primary-container/20 rounded-xl px-4 py-1">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="font-label-sm text-label-sm">Home</span>
        </Link>
        <Link href="/projects" className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-variant/30 transition-all">
          <span className="material-symbols-outlined">view_in_ar</span>
          <span className="font-label-sm text-label-sm">Projects</span>
        </Link>
        <Link href="#skills" className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-variant/30 transition-all">
          <span className="material-symbols-outlined">terminal</span>
          <span className="font-label-sm text-label-sm">Skills</span>
        </Link>
        <Link href="#contact" className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-variant/30 transition-all">
          <span className="material-symbols-outlined">mail</span>
          <span className="font-label-sm text-label-sm">Contact</span>
        </Link>
      </nav>
    </>
  );
}
