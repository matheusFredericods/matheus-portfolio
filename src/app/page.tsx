import Hero from "../sections/Hero";
import NavBar from "./components/layout/NavBar";
import Preloader from "./components/Preloader";
import Projects from "../sections/Projects";
import About from "../sections/About";
import Contact from "../sections/Contact";

export default function Home() {
  return (
    <>
      <Preloader />

      <div>
        <NavBar />
        <Hero />
        <Projects />
        <About />
        <Contact />
      </div>
    </>
  );
}
