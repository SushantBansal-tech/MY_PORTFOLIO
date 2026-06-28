import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Solutions from "@/components/Solutions";
import Process from "@/components/Process";
import Timeline from "@/components/Timeline";
import Metrics from "@/components/Metrics";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Metrics />
      <Skills />
      <Projects />
      <Solutions />
      <Process />
      <Timeline />
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
}
