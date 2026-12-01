import Hero from "../sections/Hero";
import Marquee from "../components/Marquee";
import Projects from "../sections/Projects";
import Skills from "../sections/Skills";
import About from "../sections/About";
import Experience from "../sections/Experience";
import Exploring from "../sections/Exploring";
import UIPlayground from "../sections/UIPlayground";
import Contact from "../sections/Contact";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Home() {
  usePageMeta({ path: "/" });
  return (
    <>
      <Hero />
      <Marquee />
      <Projects />
      <Skills />
      <About />
      <Experience />
      <Exploring />
      <UIPlayground />
      <Contact />
    </>
  );
}
