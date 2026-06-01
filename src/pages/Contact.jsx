import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Консультация по коллекции',
    message: ''
  });

  const [submittedData, setSubmittedData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData({ ...formData });
    setIsModalOpen(true);
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      subject: 'Консультация по коллекции',
      message: ''
    });
  };

  return (
    <div id="contact-page">
      {/* Inner Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">Контакты</span>
          </div>
          <h1 className="page-hero-title">Связаться с нами</h1>
        </div>
      </section>

      {/* Contact Layout */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-layout">
            
            {/* Info Col */}
            <div className="contact-info" id="contact-showroom-info">
              <h2 className="contact-info-title serif-title">Шоурум Aurelia</h2>
              <p className="lead-text" style={{ fontSize: '1rem', marginBottom: '3rem' }}>
                Посетите наш флагманский салон в Москве, чтобы лично оценить качество отделки, тактильные свойства тканей и эргономику изделий.
              </p>

              <div className="contact-details">
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <MapPin size={24} style={{ color: 'var(--accent-gold)', marginTop: '0.25rem' }} />
                  <div>
                    <div className="contact-item-title">Адрес флагмана</div>
                    <div className="contact-item-value">Москва, Кутузовский проспект, 12, стр. 1</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <Phone size={24} style={{ color: 'var(--accent-gold)', marginTop: '0.25rem' }} />
                  <div>
                    <div className="contact-item-title">Телефон службы заботы</div>
                    <div className="contact-item-value">+7 (495) 000-00-00</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <Mail size={24} style={{ color: 'var(--accent-gold)', marginTop: '0.25rem' }} />
                  <div>
                    <div className="contact-item-title">Электронная почта</div>
                    <div className="contact-item-value">welcome@aureliafurniture.ru</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <Clock size={24} style={{ color: 'var(--accent-gold)', marginTop: '0.25rem' }} />
                  <div>
                    <div className="contact-item-title">Часы работы салона</div>
                    <div className="contact-item-value">Ежедневно, с 10:00 до 21:00</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Col */}
            <div id="contact-feedback-form-box">
              <h2 className="serif-title" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Написать нам</h2>
              <form onSubmit={handleSubmit} id="contact-feedback-form">
                <div className="form-group">
                  <label className="form-label" htmlFor="form-name">Ваше имя</label>
                  <input
                    type="text"
                    id="form-name"
                    name="name"
                    className="form-input"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Екатерина"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="form-phone">Телефон</label>
                    <input
                      type="tel"
                      id="form-phone"
                      name="phone"
                      className="form-input"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+7 (999) 000-00-00"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label" htmlFor="form-email">E-mail</label>
                    <input
                      type="email"
                      id="form-email"
                      name="email"
                      className="form-input"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="client@mail.ru"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="form-subject">Тема обращения</label>
                  <select
                    id="form-subject"
                    name="subject"
                    className="form-input sort-select"
                    style={{ backgroundImage: 'none', paddingRight: 0, borderBottom: '1px solid var(--border-color)', borderRadius: 0, color: 'var(--text-primary)' }}
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="Консультация по коллекции">Консультация по коллекции</option>
                    <option value="Сотрудничество с дизайнерами">Сотрудничество с дизайнерами</option>
                    <option value="Специальный заказ">Специальный заказ по размерам</option>
                    <option value="Другое">Другое</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="form-message">Текст сообщения</label>
                  <textarea
                    id="form-message"
                    name="message"
                    rows="4"
                    className="form-input"
                    style={{ border: 'none', borderBottom: '1px solid var(--border-color)', resize: 'none', padding: '0.75rem 0', background: 'transparent' }}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Опишите ваши пожелания к заказу мебели или оставьте вопрос..."
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} id="btn-contact-submit">
                  Отправить сообщение
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Demo Message Modal (Required for checklists) */}
      <div className={`modal-backdrop ${isModalOpen ? 'open' : ''}`} id="contact-demo-modal">
        <div className="modal-window" style={{ maxWidth: '600px', textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <CheckCircle size={32} style={{ color: 'var(--accent-gold)' }} />
            <h3 className="modal-title" style={{ margin: 0, fontSize: '1.75rem' }}>Сообщение отправлено!</h3>
          </div>
          
          <p className="modal-text" style={{ fontSize: '0.925rem', marginBottom: '2rem' }}>
            Спасибо за интерес к Aurelia Furniture. Наш специалист по премиальному обслуживанию уже получил ваш запрос и свяжется с вами в течение 15-30 минут. 
            <br/>
            Ниже приведены демо-данные отправленной формы:
          </p>

          {submittedData && (
            <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', fontSize: '0.875rem', marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div><strong>ФИО отправителя:</strong> {submittedData.name}</div>
              <div><strong>Телефон:</strong> {submittedData.phone}</div>
              <div><strong>Электронный адрес:</strong> {submittedData.email}</div>
              <div><strong>Тема обращения:</strong> {submittedData.subject}</div>
              <div style={{ wordBreak: 'break-word' }}><strong>Текст сообщения:</strong> {submittedData.message}</div>
            </div>
          )}

          <button 
            onClick={() => setIsModalOpen(false)} 
            className="btn-primary" 
            style={{ width: '100%', justifyContent: 'center' }}
            id="btn-contact-modal-close"
          >
            Закрыть окно
          </button>
        </div>
      </div>
    </div>
  );
}
