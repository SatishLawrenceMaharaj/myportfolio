"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { links } from "@/lib/data";
import { useActiveSectionContext } from "@/context/active-section-context";
import clsx from "clsx";
import { BsArrowUpRight, BsList, BsXLg } from "react-icons/bs";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function navigateToSection(name: (typeof links)[number]["name"]) {
    setActiveSection(name);
    setTimeOfLastClick(Date.now());
    setIsMenuOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        aria-label="Main navigation"
        className="border-b border-white/[.08] bg-[#061126]/90 backdrop-blur-md"
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link
            href="#home"
            className="flex items-center gap-3"
            onClick={() => navigateToSection("Home")}
          >
            <span className="text-[15px] font-semibold tracking-[-.02em] text-slate-100">
              Satish Maharaj
            </span>
            <span className="hidden border-l border-white/15 pl-3 text-xs text-slate-500 xl:block">
              Software engineering · Cloud · DevOps
            </span>
          </Link>
          <ul className="hidden items-center gap-3 md:flex xl:gap-5">
            {links.map((link) => (
              <li key={link.hash}>
                <Link
                  href={link.hash}
                  onClick={() => navigateToSection(link.name)}
                  aria-current={activeSection === link.name ? "location" : undefined}
                  className={clsx(
                    "relative block py-2 text-xs transition-colors",
                    activeSection === link.name
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200",
                  )}
                >
                  {link.name}
                  {activeSection === link.name && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-0 -bottom-[16px] h-px bg-cyan-300"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-5">
            <a
              href="/Satish_Maharaj_Resume_2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b border-transparent pb-1 text-xs font-medium text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-200"
            >
              Resume
              <BsArrowUpRight aria-hidden="true" className="text-[10px]" />
            </a>
            <button
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex items-center gap-2 text-xs text-slate-300 md:hidden"
            >
              {isMenuOpen ? "Close" : "Menu"}
              {isMenuOpen ? <BsXLg aria-hidden="true" /> : <BsList aria-hidden="true" className="text-base" />}
            </button>
          </div>
        </div>
        <ul
          id="mobile-navigation"
          className={clsx(
            "border-t border-white/[.08] px-5 py-2 md:hidden sm:px-8",
            isMenuOpen ? "block" : "hidden",
          )}
        >
          {links.map((link) => (
            <li key={link.hash}>
              <Link
                href={link.hash}
                onClick={() => navigateToSection(link.name)}
                aria-current={activeSection === link.name ? "location" : undefined}
                className={clsx(
                  "block border-l-2 py-3 pl-3 text-sm transition-colors",
                  activeSection === link.name
                    ? "border-cyan-300 text-white"
                    : "border-transparent text-slate-400 hover:text-slate-200",
                )}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </motion.nav>
    </header>
  );
}
