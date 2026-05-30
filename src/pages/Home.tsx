import { useEffect } from 'react';
import Footer from '../components/layout/Footer';
import Navbar from '../components/layout/Navbar';
import About from '../components/sections/About';
import ClickSpark from '../components/sections/Click_Spark';
import Contact from '../components/sections/Contact';
import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import AmbientMist from '../components/ui/AmbientMist';
import { useParallax } from '../hooks/useParallax';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Home = () => {
  useScrollReveal();
  useParallax();

  useEffect(() => {
    document.body.classList.add('bg-gradient-ocean');
    return () => document.body.classList.remove('bg-gradient-ocean');
  }, []);

  return (
    <ClickSpark
      sparkColor="#ffffff"
      sparkSize={10}
      sparkRadius={15}
      sparkCount={8}
      duration={400}
    >
      <AmbientMist />
      <Navbar />
      <main className="mx-auto flex max-w-[1200px] flex-col gap-[120px] px-[var(--spacing-container-padding-mobile)] pt-32 pb-24 md:px-[var(--spacing-container-padding-desktop)]">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </ClickSpark>
  );
};

export default Home;
