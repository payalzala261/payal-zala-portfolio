import Nvbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import EducationData from "./components/EducationData";
import Contact from "./components/Contact";
import "./App.css";   

function App() {
  return (
    <>
      <Nvbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <EducationData />
      <Contact />
    </>
  );
}

export default App;
