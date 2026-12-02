"use client";

import SectionHeading from "./section-heading";
import Project from "./project";
import { projectsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Projects() {
  const { ref } = useSectionInView("Projects", .2);
  return (
    <section ref={ref} id="projects" className="section-shell scroll-mt-28">
      <SectionHeading eyebrow="Selected work" description="A mix of production work, client platforms and personal builds across web, mobile and enterprise systems.">Products, platforms and engineering projects.</SectionHeading>
      <div className="grid gap-5 md:grid-cols-2">
        {projectsData.map((project, index) => <Project key={project.title} {...project} index={index} />)}
      </div>
    </section>
  );
}
