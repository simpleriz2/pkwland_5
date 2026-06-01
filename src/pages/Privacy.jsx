import { Link } from 'react-router-dom';

export default function Privacy() {
  return (
    <div id="privacy-page">
      {/* Inner Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">Конфиденциальность</span>
          </div>
          <h1 className="page-hero-title">Политика конфиденциальности</h1>
        </div>
      </section>

      {/* Content */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <p><strong>Дата вступления в силу: 30 мая 2026 года</strong></p>
            
            <p>
              Бренд Aurelia Furniture с уважением относится к вашей конфиденциальности и стремится защищать ваши персональные данные. Настоящая Политика конфиденциальности описывает, как мы собираем, используем и защищаем информацию, которую вы предоставляете при использовании нашего брендового каталога.
            </p>

            <h3 className="serif-title" style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginTop: '1rem' }}>1. Сбор информации</h3>
            <p>
              Мы собираем информацию, которую вы добровольно предоставляете нам через интерактивные формы обратной связи и подписки на рассылки:
              <br/>
              - Имя и контактный телефон;
              <br/>
              - Адрес электронной почты (e-mail);
              <br/>
              - Текст вашего обращения или комментариев к заказу.
            </p>

            <h3 className="serif-title" style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginTop: '1rem' }}>2. Использование информации</h3>
            <p>
              Вся собранная информация используется исключительно для:
              <br/>
              - Связи с вами по поводу отправленных запросов и консультаций по мебельным коллекциям;
              <br/>
              - Отправки новостных материалов и анонсов (только при вашем согласии на подписку);
              <br/>
              - Улучшения удобства использования нашего каталога.
            </p>

            <h3 className="serif-title" style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginTop: '1rem' }}>3. Защита данных</h3>
            <p>
              Мы применяем современные методы шифрования и администрирования для обеспечения безопасности ваших данных. Персональная информация пользователей не продается, не обменивается и не передается третьим лицам без вашего согласия.
            </p>

            <p style={{ marginTop: '2rem' }}>
              Если у вас возникли вопросы касательно политики конфиденциальности или вы желаете удалить свои персональные данные из базы рассылки, пожалуйста, свяжитесь с нами по адресу: <a href="mailto:welcome@aureliafurniture.ru" style={{ color: 'var(--accent-gold)' }}>welcome@aureliafurniture.ru</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
