"use client";

import { motion } from "framer-motion";
import SectionHeading from "./section-heading";
import { skillGroups } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Skills() {
  const { ref } = useSectionInView("Skills", .2);
  return (
    <section ref={ref} id="skills" className="section-shell scroll-mt-28">
      <SectionHeading eyebrow="Capabilities" description="The toolkit I use to build, automate, secure and operate modern systems.">Depth across cloud, code and delivery.</SectionHeading>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, index) => (
          <motion.div key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * .06 }} viewport={{ once: true }} className="glass-card group p-6 transition hover:-translate-y-1 hover:border-cyan-300/20">
            <div className="mb-5 flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-cyan-300/10 text-xs font-black text-cyan-300">0{index + 1}</span><h3 className="text-lg font-semibold text-white">{group.title}</h3></div>
            <div className="flex flex-wrap gap-2">{group.skills.map((skill) => <span key={skill} className="rounded-lg border border-white/[.08] bg-[#091a32] px-3 py-2 text-xs text-slate-300 transition group-hover:border-white/[.12]">{skill}</span>)}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
