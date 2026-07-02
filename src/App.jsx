import LoadingScreen from "./components/layout/LoadingScreen";
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";
import ScrollTop from "./components/layout/ScrollTop";
import Footer from "./components/layout/Footer";

import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Architecture from "./components/architecture/Architecture";
import Experience from "./components/experience/Experience";
import Certificates from "./components/certificates/Certificates";
import Contact from "./components/contact/Contact";

function App() {
  return (
    <LoadingScreen>
      <ScrollProgress />
      <Navbar />

      <main
        id="main-content"
        className="min-h-screen overflow-x-hidden bg-[#030712] text-white antialiased"
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Architecture />
        <Experience />
        <Certificates />
        <Contact />
      </main>

      <Footer />
      <ScrollTop />
    </LoadingScreen>
  );
}

export default App;