import Hero from '../sections/Hero.jsx';
import About from '../sections/About.jsx';
import Skills from '../sections/Skills.jsx';
import Focus from '../sections/Focus.jsx';
import Approach from '../sections/Approach.jsx';
import Journey from '../sections/Journey.jsx';
import Direction from '../sections/Direction.jsx';
import Projects from '../sections/Projects.jsx';
import Presence from '../sections/Presence.jsx';
import CodingProfiles from '../sections/CodingProfiles.jsx';
import Experience from '../sections/Experience.jsx';
import Achievements from '../sections/Achievements.jsx';
import Education from '../sections/Education.jsx';
import Exploring from '../sections/Exploring.jsx';
import Contact from '../sections/Contact.jsx';
import { site } from '../config/site.js';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Focus />
      <Approach />
      <Skills />
      {site.showProjectShowcase && <Projects />}
      <Presence />
      <CodingProfiles />
      <Journey />
      <Experience />
      <Achievements />
      <Education />
      <Exploring />
      <Direction />
      <Contact />
    </>
  );
}
