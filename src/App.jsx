import { MotionConfig } from 'framer-motion';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import About from './sections/About';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only z-50 rounded-lg bg-snow px-4 py-3 font-semibold text-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
