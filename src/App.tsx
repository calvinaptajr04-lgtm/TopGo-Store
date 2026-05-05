import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { TopUpPage } from './pages/TopUpPage';
import { TransactionsPage } from './pages/TransactionsPage';
import { ContactPage } from './pages/ContactPage';
import { Navbar } from './components/layout/Navbar';
import { FloatingWhatsApp } from './components/shared/FloatingWhatsApp';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function Footer() {
  return (
    <footer className="bg-brand-black border-t border-gray-900 py-12 pb-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xl font-bold text-white mb-2 tracking-tight">TopGo Store</span>
            <p className="text-gray-500 text-sm">Top Up Cepat, Langsung Go!</p>
          </div>
          <div className="flex gap-10 text-sm text-gray-400">
            <a href="#" className="hover:text-brand-blue transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-blue transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-blue transition-colors">Career</a>
          </div>
          <div className="text-gray-600 text-xs tracking-widest uppercase">
            &copy; 2024 TopGo Store Corp. 
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-brand-black selection:bg-brand-blue selection:text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/topup/:gameId" element={<TopUpPage />} />
            <Route path="/transactions" element={<TransactionsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </Router>
  );
}
