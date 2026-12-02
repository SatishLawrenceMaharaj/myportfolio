"use client";

import { motion } from "framer-motion";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/lib/hooks";
import { HiOutlineCloud, HiOutlineCommandLine, HiOutlinePresentationChartLine } from "react-icons/hi2";

const cards = [
  { icon: HiOutlineCloud, title: "Cloud engineering", text: "Designing secure, resilient AWS and Azure environments for enterprise workloads and production operations." },
  { icon: HiOutlineCommandLine, title: "Engineering automation", text: "Turning repeatable infrastructure and release processes into code with Terraform, Terragrunt and CI/CD." },
  { icon: HiOutlinePresentationChartLine, title: "Technical leadership", text: "Connecting engineering decisions to business outcomes through stakeholder alignment, mentoring and delivery planning." },
];

export default function About() {
  const { ref } = useSectionInView("About", .35);
  return (
    <section ref={ref} id="about" className="section-shell scroll-mt-28">
      <SectionHeading eyebrow="About" description="Engineering depth, operational ownership, and business perspective in one profile.">From software engineer to cloud platform builder.</SectionHeading>
      <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-7 md:p-9">
          <p className="text-xl leading-9 text-slate-200">I enjoy solving the problems behind reliable digital services: infrastructure, deployment paths, networking, observability, security, automation and the systems that help engineering teams move faster without losing control.</p>
          <p className="mt-6 leading-7 text-slate-400">My background spans hands-on software development, enterprise production support, DevOps, cloud engineering and engineering management. That mix helps me work comfortably from code and pipelines all the way up to architecture discussions, risk decisions and stakeholder planning.</p>
          <div className="mt-8 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[.15em] text-cyan-200"><span className="pill">Build</span><span className="pill">Automate</span><span className="pill">Secure</span><span className="pill">Operate</span><span className="pill">Lead</span></div>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {cards.map((card, i) => <motion.div key={card.title} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * .08 }} viewport={{ once: true }} className="glass-card group flex gap-4 p-5 transition hover:-translate-y-1 hover:border-cyan-300/20"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-xl text-cyan-300"><card.icon /></div><div><h3 className="font-semibold text-white">{card.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{card.text}</p></div></motion.div>)}
        </div>
      </div>
    </section>
  );
}
