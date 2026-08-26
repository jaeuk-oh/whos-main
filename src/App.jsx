import { Route, Routes } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import MobileCta from './components/MobileCta';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import './App.css';

function App() {
  return (
    <>
      <a href="#hero" className="skip-link">
        본문으로 건너뛰기
      </a>

      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:slug" element={<ProjectDetail />} />
      </Routes>

      <Footer />
      <MobileCta />
    </>
  );
}

export default App;
