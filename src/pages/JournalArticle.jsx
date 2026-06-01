import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import journalData from '../data/journal.json';

export default function JournalArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    const foundArticle = journalData.find(a => a.id === id);
    if (foundArticle) {
      setArticle(foundArticle);
      window.scrollTo(0, 0);
    } else {
      navigate('/404', { replace: true });
    }
  }, [id, navigate]);

  if (!article) return null;

  // Custom text formatter to render markdown-like structures
  const renderContent = (text) => {
    return text.split('\n\n').map((block, idx) => {
      const trimmedBlock = block.trim();
      if (trimmedBlock.startsWith('###')) {
        return <h3 key={idx}>{trimmedBlock.replace('###', '').trim()}</h3>;
      }
      if (trimmedBlock.startsWith('>')) {
        return <blockquote key={idx}>{trimmedBlock.replace('>', '').trim()}</blockquote>;
      }
      return <p key={idx}>{trimmedBlock}</p>;
    });
  };

  // Get other articles for quick navigation at the bottom
  const otherArticles = journalData.filter(a => a.id !== article.id).slice(0, 2);

  return (
    <div id="journal-article-page">
      {/* Breadcrumbs Inner Hero */}
      <section className="page-hero" style={{ padding: '8rem 0 2rem 0', marginBottom: '2rem' }}>
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link>
            <span className="breadcrumb-separator">/</span>
            <Link to="/journal">Журнал</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">{article.title}</span>
          </div>
        </div>
      </section>

      {/* Article Core */}
      <article className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          
          {/* Header Info */}
          <div className="article-header">
            <span className="article-category">{article.category}</span>
            <h1 className="article-title">{article.title}</h1>
            <div className="article-meta" style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={14} style={{ color: 'var(--accent-gold)' }} /> {article.date}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Tag size={14} style={{ color: 'var(--accent-gold)' }} /> Aurelia Editorial
              </span>
            </div>
          </div>

          {/* Banner Image */}
          <div className="article-banner">
            <img src={article.image} alt={article.title} />
          </div>

          {/* Body Content */}
          <div className="article-body" id="article-body-content">
            {renderContent(article.content)}
          </div>

          {/* Other Articles Recommendation */}
          {otherArticles.length > 0 && (
            <div style={{ maxWidth: '720px', margin: '6rem auto 0 auto', paddingTop: '3rem', borderTop: '1px solid var(--border-color)' }}>
              <h3 className="serif-title" style={{ fontSize: '1.75rem', marginBottom: '2.5rem' }}>Читайте также</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
                {otherArticles.map(art => (
                  <Link key={art.id} to={`/journal/${art.id}`} style={{ display: 'block', group: 'true' }}>
                    <img 
                      src={art.image} 
                      alt={art.title} 
                      style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', marginBottom: '1rem', transition: 'var(--transition-smooth)' }} 
                    />
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>{art.category}</div>
                    <h4 className="serif-title" style={{ fontSize: '1.25rem', lineHeight: '1.3', color: 'var(--text-primary)' }}>{art.title}</h4>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Back button */}
          <div style={{ textAlign: 'center', marginTop: '5rem' }}>
            <Link to="/journal" className="btn-secondary" id="btn-back-to-journal">
              <ArrowLeft size={16} /> Назад в журнал
            </Link>
          </div>

        </div>
      </article>
    </div>
  );
}
