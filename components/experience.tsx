"use client";

import { motion } from "framer-motion";
import SectionHeading from "./section-heading";
import { experiencesData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Experience() {
  const { ref } = useSectionInView("Experience", .18);
  return (
    <section ref={ref} id="experience" className="section-shell scroll-mt-28">
      <SectionHeading eyebrow="Experience" description="A career progression spanning software engineering, production systems, cloud infrastructure and engineering leadership.">Building at increasing levels of scale and ownership.</SectionHeading>
      <div className="relative ml-2 border-l border-white/10 pl-6 md:ml-4 md:pl-10">
        {experiencesData.map((item, index) => (
          <motion.article key={`${item.company}-${item.role}`} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: index * .06 }} viewport={{ once: true, amount: .25 }} className="relative mb-6 last:mb-0">
            <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-[#061126] bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,.65)] md:-left-[47px]" />
            <div className="glass-card p-6 md:p-7">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div><h3 className="text-xl font-semibold text-white">{item.role}</h3><p className="mt-1 font-medium text-cyan-200">{item.company}</p><p className="mt-1 text-xs text-slate-500">{item.location}</p></div>
                <span className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-400">{item.date}</span>
              </div>
              <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-400">{item.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">{item.highlights.map((highlight) => <span key={highlight} className="rounded-lg bg-cyan-300/[.06] px-3 py-2 text-xs text-slate-300 ring-1 ring-inset ring-cyan-300/10">{highlight}</span>)}</div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
