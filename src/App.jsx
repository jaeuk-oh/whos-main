import { useEffect } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Approach from './components/Approach';
import Process from './components/Process';
import CaseStudies from './components/CaseStudies';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileCta from './components/MobileCta';
import './App.css';

/**
 * 채용 담당자의 읽는 순서:
 * 이 사람이 뭘 하는 사람인가 → 어떤 관점인가 → 어떻게 일하는가 → 실제로 뭘 만들었나 → 누구인가 → 연락
 */
function App() {
  // Deep links like /#cases arrive before React has mounted the sections,
  // so the browser's own anchor scroll finds nothing. Re-run it once painted.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    });
  }, []);

  return (
    <>
      <a href="#hero" className="skip-link">
        본문으로 건너뛰기
      </a>

      <Nav />

      <main id="main" className="app">
        <Hero />
        <Problem />
        <Approach />
        <Process />
        <CaseStudies />
        <About />
        <Contact />
      </main>

      <Footer />
      <MobileCta />
    </>
  );
}

export default App;
