import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';

// Pages
import Home from './pages/Home';
import CompanyProfile from './pages/CompanyProfile';
import PreOrder from './pages/PreOrder';
import Contact from './pages/Contact';

// Wrapper to handle path changes for SmoothScroll if needed, or just layout
function Layout() {
  return (
    <div className="bg-white min-h-screen text-brand-black font-sans selection:bg-brand-yellow selection:text-black flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/company-profile" element={<CompanyProfile />} />
          <Route path="/pre-order" element={<PreOrder />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <SmoothScroll>
        <Layout />
      </SmoothScroll>
    </Router>
  );
}

export default App;
