import { Chrome } from "@/components/Chrome";
import { SceneMount } from "@/components/SceneMount";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Awards } from "@/components/Awards";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      {/* Fixed background: the 3D field. Loads after first paint and degrades
          to nothing at all. */}
      <SceneMount />

      {/* Cursor, scroll rule, global input tracking. */}
      <Chrome />

      <Nav />

      <main className="relative">
        <Hero />
        <Ticker />
        {/* Sections are numbered 01–03 in their own headings; the order is
            work → about → recognition so the projects lead, as briefed. */}
        <Projects />
        <About />
        <Awards />
      </main>

      <Contact />
    </>
  );
}
