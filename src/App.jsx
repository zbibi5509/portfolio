import { useEffect } from "react";
import Navbar from "./components/Navbar";
import IntroSection from "./components/IntroSection";
import HeroSection from "./components/HeroSection";
import SkillSection from "./components/SkillSection";
import MyExpertise from "./components/MyExpertise";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Footer from "./components/Footer";

function App() {

  useEffect(() => {

    function animation() {

      const sections = document.querySelectorAll(".animate-section");

      sections.forEach((section) => {

        const position = section.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
          section.classList.add("show");
        }

      });

    }

    window.addEventListener("scroll", animation);

    animation();

  }, []);

  return (
    <>
      <Navbar />
      <IntroSection />
      <HeroSection />
      <MyExpertise/>
      <SkillSection/>
      <Projects/>
      <Education/>
      <Footer/>
    </>
  );
}

export default App;