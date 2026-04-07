import { useState } from 'react'
import styles from './Tariffs.module.css'

function TariffCard({ t, onConnect }) {
  return (
    <div className={`${styles.card} ${t.featured ? styles.featured : ''}`}>
      {t.featured && <div className={styles.featBadge}>⭐ Популярный</div>}
      <div className={styles.name}>{t.name}</div>
      <div className={styles.region}>{t.region}</div>
      <div className={styles.priceRow}>
        <span className={styles.price}>{t.price}</span>
        <span className={styles.priceUnit}>₽/мес</span>
      </div>
      {t.promoPrice
        ? <div className={styles.promo}>🎉 Первые {t.promoMonths} мес. — {t.promoPrice} ₽/мес</div>
        : <div className={styles.promoEmpty} />
      }
      <ul className={styles.features}>
        {(t.features || []).map((f, i) => {
          const na = f.startsWith('—')
          return <li key={i} className={na ? styles.na : ''}>{na ? f.slice(1).trim() : f}</li>
        })}
      </ul>
      <button className={styles.btn} onClick={() => onConnect(t.name)}>
        Подключить
      </button>
    </div>
  )
}

const TABS = [
  { id: 'moscow', label: '🏙 Москва' },
  { id: 'mo',     label: '🌲 Московская обл.' },
  { id: 'fmc',    label: '🎛 Универсальный конструктор' },
]

export default function Tariffs({ data, onConnect }) {
  const [tab, setTab] = useState('moscow')

  const grid =
    tab === 'moscow' ? data.tariffsMoscow :
    tab === 'mo'     ? data.tariffsMO :
                       data.tariffsFMC

  return (
    <section className={`section ${styles.section}`} id="tariffs">
      <div className="section-label">Тарифы</div>
      <h2 className="section-title">Выберите свой план</h2>

      <div className={styles.tabs}>
        {TABS.map(t => (
          <button
            key={t.id}
            className={`${styles.tabBtn} ${tab === t.id ? styles.active : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'fmc' && (
        <div className={styles.simBanner}>
          <span className={styles.simIcon}>🎁</span>
          <div>
            <p className={styles.simTitle}>SIM-карта в подарок — 3 месяца абсолютно бесплатно</p>
            <p className={styles.simText}>
              Подключаете домашний интернет — получаете SIM-карту Билайн{' '}
              <strong>бесплатно на 3 месяца</strong>. Пользуйтесь, проверяйте качество связи.
              В течение 3-х месяцев платить за SIM <strong>не нужно</strong> — она используется
              только как лицевой счёт для оплаты тарифа.
            </p>
          </div>
        </div>
      )}

      <div className={styles.grid}>
        {(grid || []).map(t => (
          <TariffCard key={t.id} t={t} onConnect={onConnect} />
        ))}
      </div>
    </section>
  )
}
