import { useEffect } from 'react';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import Approach from '../components/Approach';
import Process from '../components/Process';
import CaseStudies from '../components/CaseStudies';
import Journey from '../components/Journey';
import Experience from '../components/Experience';
import Contact from '../components/Contact';

/**
 * 채용 담당자의 읽는 순서:
 * 이 사람이 뭘 하는 사람인가 → 어떤 관점인가 → 어떤 역량인가 →
 * 어떻게 일하는가 → 실제로 뭘 만들었나 → 프로젝트가 어떻게 이어지나 →
 * 어떤 경력을 거쳐 왔나 → 연락
 */
function Home() {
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
    <main id="main" className="app">
      <Hero />
      <Problem />
      <Approach />
      <Process />
      <CaseStudies />
      <Journey />
      <Experience />
      <Contact />
    </main>
  );
}

export default Home;
