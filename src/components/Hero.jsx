import styles from './Hero.module.css'

export default function Hero({ data }) {
  const lines = (data.hero?.title || '').split('\n')

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) window.scrollTo({ top: el.offsetTop - 76, behavior: 'smooth' })
  }

  return (
    <section className={styles.hero}>
      <div className={styles.bg} />
      <div className={styles.grid} />

      <div className={styles.content}>
        <div className={styles.badge}>{data.hero?.badge}</div>
        <h1 className={styles.h1}>
          {lines.map((line, i) => (
            <span key={i} className={i === 1 ? styles.accent : undefined}>
              {line}<br />
            </span>
          ))}
        </h1>
        <p className={styles.sub}>{data.hero?.sub}</p>
        <div className={styles.ctaRow}>
          <button className="btn-primary" onClick={() => scrollTo('check')}>
            Проверить адрес →
          </button>
          <button className="btn-secondary" onClick={() => scrollTo('tariffs')}>
            Смотреть тарифы
          </button>
        </div>
      </div>

      <div className={styles.stats}>
        {[
          { n: 'до 1000', l: 'Мбит/с — выберите скорость' },
          { n: 'от 650 ₽', l: 'Минимальная цена/мес' },
          { n: '200+', l: 'ТВ-каналов в подарок' },
        ].map(s => (
          <div className={styles.statCard} key={s.l}>
            <div className={styles.statNum}>{s.n}</div>
            <div className={styles.statLabel}>{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
