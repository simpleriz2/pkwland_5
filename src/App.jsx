import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Collections from './pages/Collections';
import ProductDetail from './pages/ProductDetail';
import MaterialsCatalog from './pages/MaterialsCatalog';
import JournalCatalog from './pages/JournalCatalog';
import JournalArticle from './pages/JournalArticle';
import Contact from './pages/Contact';
import About from './pages/About';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';

// Scroll To Top on route change helper
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          minHeight: '100vh',
          backgroundColor: 'var(--bg-primary)',
          color: 'var(--text-primary)'
        }}
        id="app-root-layout"
      >
        <Header />
        
        {/* Main Content Area */}
        <main style={{ flexGrow: 1 }} id="app-main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Catalog />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/materials" element={<MaterialsCatalog />} />
            <Route path="/journal" element={<JournalCatalog />} />
            <Route path="/journal/:id" element={<JournalArticle />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
