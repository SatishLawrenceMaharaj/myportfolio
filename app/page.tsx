import Intro from "@/components/intro";
import About from "@/components/about";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Experience from "@/components/experience";
import Credentials from "@/components/credentials";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <main>
      <Intro />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Credentials />
      <Contact />
    </main>
  );
}
