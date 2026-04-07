import Header from "../components/Header";
import Hero from "../components/Hero";
import RetroEyes from "../components/RetroEyes";
import TechStack from "../components/TechStack";
import Projects from "../components/Projects";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <div className="crt-overlay"></div>
      <RetroEyes />
      <Header />
      <main className="pt-20">
        <Hero />
        <TechStack />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
