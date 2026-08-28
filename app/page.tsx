import { Nav } from "@/components/ui/nav";
import { HeroCanvas } from "@/components/sections/hero-canvas";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* Full-width Horizontal Scroll Hero Bento Canvas at the very top */}
        <HeroCanvas />

        {/* Centered container for portfolio details */}
        <div className="mx-auto max-w-6xl px-6">
          <Projects />
          <Experience />
          {/* <Testimonials /> */}
          <Contact />
        </div>
      </main>
    </>
  );
}
