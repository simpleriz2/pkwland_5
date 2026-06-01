import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Sun, Moon } from 'lucide-react';
import productsData from '../data/products.json';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  const location = useLocation();
  const navigate = useNavigate();

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme effect
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Close overlays on location change
  useEffect(() => {
    setIsMobileOpen(false);
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [location]);

  // Search logic
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = productsData.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const toggleTheme = () => setIsDark(!isDark);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const navItems = [
    { path: '/', label: 'Главная' },
    { path: '/products', label: 'Каталог' },
    { path: '/collections', label: 'Коллекции' },
    { path: '/materials', label: 'Материалы' },
    { path: '/journal', label: 'Журнал' },
    { path: '/contact', label: 'Контакты' }
  ];

  return (
    <>
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <Link to="/" className="logo" id="header-logo">
            AURELIA<span>.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-links">
            {navItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                id={`nav-${item.path.replace('/', '') || 'home'}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="header-actions">
            <button 
              className="header-btn" 
              onClick={() => setIsSearchOpen(true)}
              aria-label="Открыть поиск"
              id="btn-search-open"
            >
              <Search size={20} />
            </button>
            
            <button 
              className="header-btn" 
              onClick={toggleTheme}
              aria-label="Переключить тему"
              id="btn-theme-toggle"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button 
              className="header-btn mobile-menu-btn" 
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Меню"
              id="btn-mobile-toggle"
            >
              {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMobileOpen ? 'open' : ''}`} id="mobile-menu">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setIsMobileOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* Search Overlay */}
      <div className={`search-overlay ${isSearchOpen ? 'open' : ''}`} id="search-modal">
        <button 
          className="search-close-btn" 
          onClick={() => setIsSearchOpen(false)}
          id="btn-search-close"
        >
          Закрыть [ESC]
        </button>
        <div className="search-container">
          <form onSubmit={handleSearchSubmit}>
            <input
              type="text"
              className="search-input"
              placeholder="Поиск мебели или коллекций..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus={isSearchOpen}
              id="search-input-field"
            />
          </form>

          {/* Quick results */}
          {searchResults.length > 0 && (
            <div className="search-results-preview" id="search-results-box">
              {searchResults.map(product => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="search-result-item"
                  onClick={() => setIsSearchOpen(false)}
                >
                  <img src={product.images[0]} alt={product.title} className="search-result-img" />
                  <div>
                    <div className="search-result-title">{product.title}</div>
                    <div className="search-result-category">{product.category} • {product.price}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
          {searchQuery.trim().length > 1 && searchResults.length === 0 && (
            <div style={{ marginTop: '2rem', color: 'var(--text-secondary)' }}>
              Ничего не найдено
            </div>
          )}
        </div>
      </div>
    </>
  );
}
