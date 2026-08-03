import { useEffect } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Problem from './components/Problem';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import Founder from './components/Founder';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileCta from './components/MobileCta';
import './App.css';

/**
 * 사용자 여정 (기획서 4번):
 * 관심 → 공감 → 신뢰 → 우리 방식 이해 → 실제 사례 → 문의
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
        <WhyUs />
        <Process />
        <Services />
        <CaseStudies />
        <Founder />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <MobileCta />
    </>
  );
}

export default App;
