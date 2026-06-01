import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import collectionsData from '../data/collections.json';
import materialsData from '../data/materials.json';

export default function Filters({ activeFilters, onChange, onReset, availableStats }) {
  const [openSections, setOpenSections] = useState({
    categories: true,
    collections: true,
    materials: true,
    colors: false
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const categories = [
    "Диваны", "Кресла", "Столы", "Стулья", "Комоды", "Шкафы", "Светильники", "Кровати"
  ];

  // Colors simplified list for cleaner filtering UX
  const colors = [
    "Кремовый", "Бежевый", "Овсяный", "Серый песок", "Серый", "Антрацит", 
    "Глубокий черный", "Черный", "Коньячный", "Шоколадный", "Коричневый", 
    "Матовая латунь", "Латунь"
  ];

  const hasActiveFilters = 
    activeFilters.categories.length > 0 ||
    activeFilters.collections.length > 0 ||
    activeFilters.materials.length > 0 ||
    activeFilters.colors.length > 0;

  return (
    <div className="catalog-sidebar" id="catalog-filters-sidebar">
      <div className="filter-section" style={{ borderBottom: '2px solid var(--text-primary)', paddingBottom: '1rem' }}>
        <div className="filter-title" style={{ margin: 0 }}>
          <span>Фильтры</span>
          {hasActiveFilters && (
            <button 
              onClick={onReset}
              className="btn-link"
              style={{ fontSize: '0.75rem', textTransform: 'none', paddingBottom: 0 }}
              id="btn-filters-reset"
            >
              <RotateCcw size={12} style={{ marginRight: '4px' }} /> Сбросить
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className="filter-section">
        <button className="filter-title" onClick={() => toggleSection('categories')} id="filter-sec-categories">
          <span>Категории</span>
          {openSections.categories ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.categories && (
          <div className="filter-options">
            {categories.map(cat => {
              const isChecked = activeFilters.categories.includes(cat);
              return (
                <label key={cat} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onChange('categories', cat)}
                  />
                  <span className="custom-checkbox"></span>
                  <span>{cat}</span>
                  <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    ({availableStats.categories[cat] || 0})
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Collections */}
      <div className="filter-section">
        <button className="filter-title" onClick={() => toggleSection('collections')} id="filter-sec-collections">
          <span>Коллекции</span>
          {openSections.collections ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.collections && (
          <div className="filter-options">
            {collectionsData.map(col => {
              const isChecked = activeFilters.collections.includes(col.id);
              return (
                <label key={col.id} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onChange('collections', col.id)}
                  />
                  <span className="custom-checkbox"></span>
                  <span>{col.title}</span>
                  <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    ({availableStats.collections[col.id] || 0})
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Materials */}
      <div className="filter-section">
        <button className="filter-title" onClick={() => toggleSection('materials')} id="filter-sec-materials">
          <span>Материалы</span>
          {openSections.materials ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.materials && (
          <div className="filter-options">
            {materialsData.map(mat => {
              const isChecked = activeFilters.materials.includes(mat.id);
              return (
                <label key={mat.id} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onChange('materials', mat.id)}
                  />
                  <span className="custom-checkbox"></span>
                  <span>{mat.title}</span>
                  <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    ({availableStats.materials[mat.id] || 0})
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Colors */}
      <div className="filter-section" style={{ borderBottom: 'none' }}>
        <button className="filter-title" onClick={() => toggleSection('colors')} id="filter-sec-colors">
          <span>Цветовая гамма</span>
          {openSections.colors ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.colors && (
          <div className="chip-group" style={{ marginTop: '0.5rem' }}>
            {colors.map(color => {
              const isActive = activeFilters.colors.includes(color);
              return (
                <button
                  key={color}
                  onClick={() => onChange('colors', color)}
                  className={`chip ${isActive ? 'active' : ''}`}
                >
                  {color}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
