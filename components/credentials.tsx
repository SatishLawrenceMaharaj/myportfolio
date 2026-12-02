"use client";

import { motion } from "framer-motion";
import { credentialsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import SectionHeading from "./section-heading";
import { HiOutlineAcademicCap, HiOutlineCloud } from "react-icons/hi2";

export default function Credentials() {
  const { ref } = useSectionInView("Credentials", .3);
  return (
    <section ref={ref} id="credentials" className="section-shell scroll-mt-28">
      <SectionHeading eyebrow="Credentials" description="Formal education and industry certification supporting both the technical and business sides of my work.">Engineering foundation. Business perspective. Cloud credibility.</SectionHeading>
      <div className="grid gap-5 lg:grid-cols-3">
        {credentialsData.map((item, index) => {
          const Icon = item.type === "Certification" ? HiOutlineCloud : HiOutlineAcademicCap;
          return <motion.article key={item.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * .08 }} viewport={{ once: true }} className="glass-card relative overflow-hidden p-7">
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan-300/[.08] blur-3xl" />
            <div className="mb-6 flex items-center justify-between"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/10 text-2xl text-cyan-300"><Icon /></div><span className="text-xs font-bold uppercase tracking-[.18em] text-slate-500">{item.date}</span></div>
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-cyan-300">{item.type}</p>
            <h3 className="mt-3 text-xl font-semibold leading-7 text-white">{item.title}</h3>
            <p className="mt-3 text-sm font-medium text-slate-300">{item.issuer}</p>
            <p className="mt-5 text-sm leading-6 text-slate-500">{item.note}</p>
          </motion.article>;
        })}
      </div>
    </section>
  );
}
