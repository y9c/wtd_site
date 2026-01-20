import { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Directions from './pages/Directions';
import Platform from './pages/Platform';
import Center from './pages/Center';
import News from './pages/News';
import Recruit from './pages/Recruit';
import './App.css';

function AppContent() {
  const { t } = useTranslation();

  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sy" element={<Home />} />
            <Route path="/gywm" element={<About />} />
            <Route path="/cggl" element={<Directions />} />
            <Route path="/jspt" element={<Platform />} />
            <Route path="/zhzx" element={<Center />} />
            <Route path="/qydt" element={<News />} />
            <Route path="/shzp" element={<Recruit />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

function App() {
  return (
    <Suspense fallback={<div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>}>
      <AppContent />
    </Suspense>
  );
}

export default App;
