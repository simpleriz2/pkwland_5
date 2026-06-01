import { Link } from 'react-router-dom';
import { Sparkles, Hammer, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <div id="about-page">
      {/* Inner Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">О бренде</span>
          </div>
          <h1 className="page-hero-title">История и философия</h1>
        </div>
      </section>

      {/* Intro section */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', marginBottom: '6rem', alignItems: 'center' }}>
            <div>
              <h2 className="serif-title" style={{ fontSize: '2.5rem', marginBottom: '2rem', lineHeight: '1.2' }}>Искусство ручной работы вне времени</h2>
              <p className="lead-text" style={{ fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                Бренд Aurelia Furniture был основан с простой, но бескомпромиссной целью — создавать мебель, которая объединяет в себе естественную скульптурную красоту материалов и функциональное удобство на долгие годы.
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Мы верим, что интерьер должен быть отражением характера его владельца. Поэтому наши дизайнеры избегают конвейерных шаблонов, отдавая предпочтение чистым линиям, благородным пропорциям и естественной текстуре дерева и камня.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80" 
                alt="Процесс проектирования мебели"
                style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', boxShadow: 'var(--shadow-md)' }}
              />
            </div>
          </div>

          {/* Key pillars */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem', marginTop: '6rem', borderTop: '1px solid var(--border-color)', paddingTop: '5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Hammer size={28} style={{ color: 'var(--accent-gold)' }} />
              <h3 className="serif-title" style={{ fontSize: '1.5rem' }}>Мастерство</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem' }}>
                Каждый шов обивки, каждый стык дубовой рамы и полировка мрамора выполняются мастерами вручную с жестким контролем качества на каждом этапе.
              </p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Sparkles size={28} style={{ color: 'var(--accent-gold)' }} />
              <h3 className="serif-title" style={{ fontSize: '1.5rem' }}>Авторский дизайн</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem' }}>
                Наши коллекции разрабатываются ведущими предметными дизайнерами. Мы стремимся к эстетической гармонии, которая останется актуальной спустя десятилетия.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <ShieldCheck size={28} style={{ color: 'var(--accent-gold)' }} />
              <h3 className="serif-title" style={{ fontSize: '1.5rem' }}>Экологичность</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem' }}>
                Мы используем только возобновляемую европейскую древесину, безопасные покрытия на основе натуральных восков и экологически чистые наполнители.
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
