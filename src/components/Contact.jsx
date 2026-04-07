import styles from './Contact.module.css'

// SVG QR-код для t.me/gks_beeline (паттерн на основе загруженного изображения)
function QRCode() {
  return (
    <svg
      viewBox="0 0 21 21"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: 'pixelated', width: '100%', height: '100%', background: 'white' }}
    >
      {/* Finder top-left */}
      <rect x="0" y="0" width="7" height="7" fill="black"/>
      <rect x="1" y="1" width="5" height="5" fill="white"/>
      <rect x="2" y="2" width="3" height="3" fill="black"/>
      {/* Finder top-right */}
      <rect x="14" y="0" width="7" height="7" fill="black"/>
      <rect x="15" y="1" width="5" height="5" fill="white"/>
      <rect x="16" y="2" width="3" height="3" fill="black"/>
      {/* Finder bottom-left */}
      <rect x="0" y="14" width="7" height="7" fill="black"/>
      <rect x="1" y="15" width="5" height="5" fill="white"/>
      <rect x="2" y="16" width="3" height="3" fill="black"/>
      {/* Timing patterns */}
      <rect x="6" y="6" width="1" height="1" fill="black"/>
      <rect x="8" y="6" width="1" height="1" fill="black"/>
      <rect x="10" y="6" width="1" height="1" fill="black"/>
      <rect x="12" y="6" width="1" height="1" fill="black"/>
      <rect x="14" y="6" width="1" height="1" fill="black"/>
      <rect x="6" y="8" width="1" height="1" fill="black"/>
      <rect x="6" y="10" width="1" height="1" fill="black"/>
      <rect x="6" y="12" width="1" height="1" fill="black"/>
      {/* Data modules */}
      <rect x="8" y="0" width="1" height="1" fill="black"/>
      <rect x="10" y="0" width="1" height="1" fill="black"/>
      <rect x="12" y="0" width="1" height="1" fill="black"/>
      <rect x="8" y="2" width="2" height="1" fill="black"/>
      <rect x="11" y="2" width="2" height="1" fill="black"/>
      <rect x="8" y="4" width="1" height="1" fill="black"/>
      <rect x="10" y="4" width="1" height="1" fill="black"/>
      <rect x="12" y="4" width="1" height="1" fill="black"/>
      <rect x="0" y="8" width="1" height="1" fill="black"/>
      <rect x="2" y="8" width="2" height="1" fill="black"/>
      <rect x="5" y="8" width="2" height="1" fill="black"/>
      <rect x="8" y="8" width="3" height="1" fill="black"/>
      <rect x="12" y="8" width="2" height="1" fill="black"/>
      <rect x="15" y="8" width="1" height="1" fill="black"/>
      <rect x="17" y="8" width="1" height="1" fill="black"/>
      <rect x="19" y="8" width="1" height="1" fill="black"/>
      <rect x="1" y="10" width="1" height="1" fill="black"/>
      <rect x="4" y="10" width="1" height="1" fill="black"/>
      <rect x="6" y="10" width="2" height="1" fill="black"/>
      <rect x="9" y="10" width="2" height="1" fill="black"/>
      <rect x="13" y="10" width="1" height="1" fill="black"/>
      <rect x="16" y="10" width="2" height="1" fill="black"/>
      <rect x="0" y="12" width="2" height="1" fill="black"/>
      <rect x="3" y="12" width="3" height="1" fill="black"/>
      <rect x="8" y="12" width="1" height="1" fill="black"/>
      <rect x="10" y="12" width="3" height="1" fill="black"/>
      <rect x="14" y="12" width="2" height="1" fill="black"/>
      <rect x="18" y="12" width="1" height="1" fill="black"/>
      <rect x="8" y="14" width="2" height="1" fill="black"/>
      <rect x="12" y="14" width="1" height="1" fill="black"/>
      <rect x="14" y="14" width="1" height="1" fill="black"/>
      <rect x="16" y="14" width="3" height="1" fill="black"/>
      <rect x="8" y="16" width="1" height="1" fill="black"/>
      <rect x="10" y="16" width="3" height="1" fill="black"/>
      <rect x="15" y="16" width="1" height="1" fill="black"/>
      <rect x="17" y="16" width="2" height="1" fill="black"/>
      <rect x="8" y="18" width="3" height="1" fill="black"/>
      <rect x="13" y="18" width="2" height="1" fill="black"/>
      <rect x="17" y="18" width="1" height="1" fill="black"/>
      <rect x="9" y="20" width="1" height="1" fill="black"/>
      <rect x="11" y="20" width="2" height="1" fill="black"/>
      <rect x="14" y="20" width="1" height="1" fill="black"/>
      <rect x="16" y="20" width="3" height="1" fill="black"/>
    </svg>
  )
}

export default function Contact({ data }) {
  const { contacts } = data
  const tel = (contacts.phone1 || '').replace(/\D/g, '')

  return (
    <section className={`section ${styles.section}`} id="contact">
      <div className="section-label">Контакты</div>
      <h2 className="section-title">Связаться<br />напрямую</h2>
      <div className={styles.grid}>

        <a href={`tel:${tel}`} className={styles.card}>
          <span className={styles.icon}>📞</span>
          <h3>Технический отдел</h3>
          <p>{contacts.phone1}<br />{contacts.hours}</p>
        </a>

        <a
          href={contacts.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.card}
        >
          <span className={styles.icon}>✈️</span>
          <h3>Telegram-канал</h3>
          <p>{contacts.telegramHandle}<br />Ответ в течение часа</p>
        </a>

        <a
          href={contacts.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.card}
        >
          <div className={styles.qr}><QRCode /></div>
          <h3>QR-код → Telegram</h3>
          <p>Сканируйте для перехода<br />в чат {contacts.telegramHandle}</p>
        </a>

        <div className={`${styles.card} ${styles.cardStatic}`}>
          <span className={styles.icon}>🕐</span>
          <h3>Режим работы</h3>
          <p>{contacts.hours}<br />Без выходных</p>
        </div>

      </div>
    </section>
  )
}
