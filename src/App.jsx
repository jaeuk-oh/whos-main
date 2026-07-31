import './App.css';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <a href="#hero" className="skip-link">Skip to main content</a>
      <div className="app">
        <div className="bg-orbs" aria-hidden="true">
          <div className="bg-orbs__orb bg-orbs__orb--1" />
          <div className="bg-orbs__orb bg-orbs__orb--2" />
        </div>
        <Nav />
        <Hero />
        <Projects />
        <About />
        <Contact />
      </div>
    </>
  );
}

export default App;
