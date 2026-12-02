"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import { projectsData } from "@/lib/data";

type ProjectProps = (typeof projectsData)[number] & { index: number };

export default function Project({ title, description, tags, imageUrl, git, url, featured, index }: ProjectProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: .5, delay: Math.min(index * .05, .2) }}
      viewport={{ once: true, amount: .2 }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[.035] shadow-2xl shadow-black/10 ${featured ? "md:col-span-2" : ""}`}
    >
      <div className={`grid h-full ${featured ? "md:grid-cols-[1fr_1.1fr]" : ""}`}>
        <div className="relative z-10 flex min-h-[270px] flex-col p-6 md:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[.22em] text-cyan-300">{featured ? "Featured build" : "Selected project"}</p>
              <h3 className="text-2xl font-semibold tracking-tight text-white">{title}</h3>
            </div>
            <div className="flex gap-2">
              <a aria-label={`${title} source code`} href={git} target="_blank" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-300/30 hover:text-cyan-200"><BsGithub /></a>
              <a aria-label={`${title} live project`} href={url} target="_blank" className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-300 text-[#07152b] transition hover:scale-105"><BsArrowUpRight /></a>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-400">{description}</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-8">
            {tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-slate-300">{tag}</span>)}
          </div>
        </div>
        <div className={`relative min-h-[230px] overflow-hidden border-t border-white/10 ${featured ? "md:border-l md:border-t-0" : ""}`}>
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-300/10 via-transparent to-blue-500/10" />
          <Image src={imageUrl} alt={`${title} preview`} fill quality={90} className="object-cover object-top opacity-80 transition duration-700 group-hover:scale-[1.045] group-hover:opacity-100" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061126]/90 via-transparent to-transparent" />
        </div>
      </div>
    </motion.article>
  );
}
