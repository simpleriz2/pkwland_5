import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowUpDown } from 'lucide-react';
import productsData from '../data/products.json';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Active filters state
  const [activeFilters, setActiveFilters] = useState({
    categories: [],
    collections: [],
    materials: [],
    colors: []
  });

  const [sortBy, setSortBy] = useState('default');
  const [searchTerm, setSearchTerm] = useState('');

  // Synchronize URL parameters with local filter state
  useEffect(() => {
    const colParam = searchParams.get('collection');
    const searchParam = searchParams.get('search');

    setActiveFilters(prev => ({
      ...prev,
      collections: colParam ? [colParam] : []
    }));

    if (searchParam) {
      setSearchTerm(searchParam);
    } else {
      setSearchTerm('');
    }
  }, [searchParams]);

  // Handler for toggle filter options
  const handleFilterChange = (filterType, value) => {
    setActiveFilters(prev => {
      const current = prev[filterType];
      const isExist = current.includes(value);
      const updated = isExist 
        ? current.filter(item => item !== value)
        : [...current, value];

      const newFilters = { ...prev, [filterType]: updated };
      
      // If collection is updated, sync back to URL if needed (or just clean URL)
      if (filterType === 'collections') {
        if (updated.length === 1) {
          setSearchParams({ collection: updated[0] });
        } else {
          searchParams.delete('collection');
          setSearchParams(searchParams);
        }
      }

      return newFilters;
    });
  };

  // Handler for resetting all filters
  const handleResetFilters = () => {
    setActiveFilters({
      categories: [],
      collections: [],
      materials: [],
      colors: []
    });
    setSearchTerm('');
    setSearchParams({});
  };

  // Calculate available stats for each filter dynamically (count of products)
  const availableStats = useMemo(() => {
    const stats = {
      categories: {},
      collections: {},
      materials: {}
    };

    productsData.forEach(p => {
      // Category count
      stats.categories[p.category] = (stats.categories[p.category] || 0) + 1;
      // Collection count
      stats.collections[p.collection] = (stats.collections[p.collection] || 0) + 1;
      // Materials count
      p.materials.forEach(mat => {
        stats.materials[mat] = (stats.materials[mat] || 0) + 1;
      });
    });

    return stats;
  }, []);

  // Main filter and sort logic
  const filteredProducts = useMemo(() => {
    let result = [...productsData];

    // 1. Text Search
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    // 2. Categories Filter
    if (activeFilters.categories.length > 0) {
      result = result.filter(p => activeFilters.categories.includes(p.category));
    }

    // 3. Collections Filter
    if (activeFilters.collections.length > 0) {
      result = result.filter(p => activeFilters.collections.includes(p.collection));
    }

    // 4. Materials Filter
    if (activeFilters.materials.length > 0) {
      result = result.filter(p =>
        p.materials.some(matId => activeFilters.materials.includes(matId))
      );
    }

    // 5. Colors Filter
    if (activeFilters.colors.length > 0) {
      result = result.filter(p =>
        p.colors.some(col => activeFilters.colors.includes(col))
      );
    }

    // 6. Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => {
        const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
        const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
        return priceA - priceB;
      });
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => {
        const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
        const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
        return priceB - priceA;
      });
    }

    return result;
  }, [activeFilters, sortBy, searchTerm]);

  return (
    <div id="catalog-page">
      {/* Inner Page Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">Каталог</span>
          </div>
          <h1 className="page-hero-title">Каталог мебели</h1>
        </div>
      </section>

      {/* Main Catalog Area */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="catalog-layout">
            
            {/* Sidebar Filters */}
            <Filters
              activeFilters={activeFilters}
              onChange={handleFilterChange}
              onReset={handleResetFilters}
              availableStats={availableStats}
            />

            {/* Catalog Products Content */}
            <div className="catalog-content">
              {/* Toolbar */}
              <div className="catalog-toolbar">
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  Показано {filteredProducts.length} предметов 
                  {searchTerm && ` для запроса «${searchTerm}»`}
                </div>
                
                <div className="sort-select-wrapper">
                  <ArrowUpDown size={14} />
                  <span>Сортировка:</span>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)} 
                    className="sort-select"
                    id="catalog-sort-select"
                  >
                    <option value="default">По умолчанию</option>
                    <option value="price-asc">Цена: по возрастанию</option>
                    <option value="price-desc">Цена: по убыванию</option>
                  </select>
                </div>
              </div>

              {/* Grid of cards */}
              {filteredProducts.length > 0 ? (
                <div className="products-grid" id="catalog-products-grid">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center" style={{ padding: '6rem 0', border: '1px dashed var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
                  <h3 className="serif-title" style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Ничего не найдено</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Попробуйте сбросить фильтры или изменить поисковый запрос</p>
                  <button onClick={handleResetFilters} className="btn-primary">
                    Сбросить фильтры
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
