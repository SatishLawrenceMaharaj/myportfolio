"use client";

import { motion } from "framer-motion";
import { BsArrowUpRight, BsGithub, BsLinkedin } from "react-icons/bs";
import { useSectionInView } from "@/lib/hooks";

export default function Contact() {
  const { ref } = useSectionInView("Contact", .35);
  return (
    <section ref={ref} id="contact" className="section-shell scroll-mt-28 pb-24">
      <motion.div initial={{ opacity: 0, scale: .98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative overflow-hidden rounded-[2rem] border border-cyan-300/15 bg-gradient-to-br from-[#0a2341] via-[#07152b] to-[#071124] p-7 shadow-2xl shadow-cyan-950/20 md:p-12 lg:p-16">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-cyan-300/10 blur-[90px]" /><div className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />
        <div className="relative z-10 max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.25em] text-cyan-300">Let&apos;s connect</p><h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">Have a cloud, platform or software challenge worth solving?</h2><p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">I&apos;m always open to conversations about engineering, cloud platforms, architecture, technical leadership and impactful product work.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="mailto:satishlawrencemaharaj@gmail.com" className="group inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3.5 text-sm font-bold text-[#061126] transition hover:bg-cyan-200">Email me <BsArrowUpRight className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a><a href="https://www.linkedin.com/in/satish-maharaj-549083235/" target="_blank" className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white"><BsLinkedin /></a><a href="https://github.com/SatishLawrenceMaharaj" target="_blank" className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white"><BsGithub /></a></div>
        </div>
      </motion.div>
    </section>
  );
}
