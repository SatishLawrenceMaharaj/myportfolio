"use client";

import { motion } from "framer-motion";
import { BsArrowRight, BsGithub, BsLinkedin } from "react-icons/bs";
import { HiOutlineDocumentArrowDown } from "react-icons/hi2";
import CloudOrb from "./cloud-orb";
import { impactData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.4);
  return (
    <section ref={ref} id="home" className="relative mx-auto min-h-screen w-full max-w-7xl scroll-mt-28 px-5 pb-16 pt-32 sm:px-8 md:pt-40">
      <div className="grid min-h-[72vh] items-center gap-10 lg:grid-cols-[1.08fr_.92fr]">
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[.08] px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-cyan-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
            Cloud · DevOps · Platform Engineering · Software Engineering
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }} className="max-w-4xl text-5xl font-semibold leading-[.98] tracking-[-.045em] text-white sm:text-6xl md:text-7xl xl:text-[5.35rem]">
            I build <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">software and the cloud platforms</span> it runs on.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16 }} className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            I&apos;m Satish Maharaj, a software engineer and DevOps professional working across AWS, Azure, Infrastructure as Code, CI/CD and enterprise systems. I bring application development and platform engineering together with technical leadership and business training.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .24 }} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3.5 text-sm font-bold text-[#061126] shadow-lg shadow-cyan-500/15 transition hover:-translate-y-0.5 hover:bg-cyan-200">Explore my work <BsArrowRight className="transition group-hover:translate-x-1" /></a>
            <a href="/Satish_Maharaj_Resume_2026.pdf" target="_blank" className="inline-flex items-center gap-2 rounded-xl border border-white/[.12] bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"><HiOutlineDocumentArrowDown className="text-lg" /> View resume</a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/satish-maharaj-549083235/" target="_blank" className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-300/30 hover:text-cyan-200"><BsLinkedin /></a>
            <a aria-label="GitHub" href="https://github.com/SatishLawrenceMaharaj" target="_blank" className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-300/30 hover:text-cyan-200"><BsGithub /></a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }} className="relative hidden lg:block"><CloudOrb /></motion.div>
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .45 }} className="mt-4 grid overflow-hidden rounded-2xl border border-white/10 bg-white/[.035] backdrop-blur md:grid-cols-4">
        {impactData.map((item, i) => <div key={item.value} className={`p-5 ${i !== 3 ? "border-b border-white/10 md:border-b-0 md:border-r" : ""}`}><p className="text-lg font-semibold text-white">{item.value}</p><p className="mt-1 text-xs leading-5 text-slate-500">{item.label}</p></div>)}
      </motion.div>
    </section>
  );
}
