import Hero from "@/components/sections/Hero";
import FilmStrip from "@/components/ui/FilmStrip";
import Showreel from "@/components/sections/Showreel";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Tools from "@/components/sections/Tools";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <FilmStrip />
      <Showreel />
      <Work />
      <Services />
      <About />
      <Tools />
      <Process />
      <Testimonials />
      <Contact />
    </main>
  );
}
