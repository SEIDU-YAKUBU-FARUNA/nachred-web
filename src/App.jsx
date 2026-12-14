// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

// Import About Pages
import History from './pages/History';
import Management from './pages/Management';
import Departments from './pages/Departments';
import Partners from './pages/Partners';

// Import Library Pages
import Reports from './pages/Reports';
import Publications from './pages/Publications';
import Patents from './pages/Patents';
import Projects from './pages/Projects';
import Contributions from './pages/Contributions';
import Gallery from './pages/Gallery';

// Import Other Pages
import Research from './pages/Research'; 
import Contact from './pages/Contact';
import News from './pages/News'; // <--- ADDED NEWS IMPORT

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen w-full max-w-full overflow-x-clip font-sans flex flex-col bg-slate-50 text-slate-800">
        <Navbar />
        <main className="flex-grow w-full min-w-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* News Route */}
            <Route path="/news" element={<News />} /> {/* <--- ADDED NEWS ROUTE */}

            {/* About Us Dropdown Routes */}
            <Route path="/about/history" element={<History />} />
            <Route path="/about/management" element={<Management />} />
            <Route path="/about/departments" element={<Departments />} />
            <Route path="/about/partners" element={<Partners />} />

            {/* Library Dropdown Routes */}
            <Route path="/library/reports" element={<Reports />} />
            <Route path="/library/publications" element={<Publications />} />
            <Route path="/library/patents" element={<Patents />} />
            <Route path="/library/projects" element={<Projects />} />
            <Route path="/library/contributions" element={<Contributions />} />
            <Route path="/library/gallery" element={<Gallery />} />

            {/* Other Routes */}
            <Route path="/research" element={<Research />} />

            {/* Fallback Route so unknown paths don't render blank */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;