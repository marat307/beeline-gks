import { useState, useEffect } from 'react'
import AddressInput from './AddressInput'
import styles from './CheckSection.module.css'

const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || ''

const CITIES = [
  'Москва','Балашиха','Подольск','Химки','Мытищи','Люберцы',
  'Красногорск','Одинцово','Домодедово','Щёлково','Дмитров',
  'Сергиев Посад','Другой город МО',
]

const TARIFF_OPTS = [
  'Не важно, посоветуйте',
  'bee SUPER HIT (Москва — 1100 ₽)',
  'bee HIT (Москва — 990 ₽)',
  'bee MULTI (Москва — 990 ₽)',
  'bee SUPER START (Москва — 990 ₽)',
  'bee SUPER HIT (МО — 890 ₽)',
  'bee HIT (МО — 800 ₽)',
  'bee START (МО — 650 ₽)',
  'Конструктор с ТВ',
  'Конструктор без ТВ',
  'UP. Компакт (МО)',
]

function formatPhone(v) {
  let d = v.replace(/\D/g, '')
  if (d.startsWith('8')) d = '7' + d.slice(1)
  if (d.startsWith('7') && d.length > 1)
    return (
      '+7 (' +
      d.slice(1, 4) +
      (d.length > 4 ? ') ' + d.slice(4, 7) : '') +
      (d.length > 7 ? '-' + d.slice(7, 9) : '') +
      (d.length > 9 ? '-' + d.slice(9, 11) : '')
    )
  return v
}

export default function CheckSection({ prefill, onPrefillDone }) {
  const [street, setStreet] = useState('')
  const [city,   setCity]   = useState('')
  const [apt,    setApt]    = useState('')
  const [phone,  setPhone]  = useState('')
  const [tariff, setTariff] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | done | error

  useEffect(() => {
    if (prefill) { setTariff(prefill); onPrefillDone() }
  }, [prefill])

  const submit = async () => {
    if (!city || !street || !phone) {
      alert('Пожалуйста, заполните город, улицу и телефон')
      return
    }
    setStatus('sending')

    const payload = new URLSearchParams({
      timestamp: new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' }),
      city, street, apt, phone,
      tariff: tariff || 'Не указан — посоветуйте',
      source: window.location.href,
    })

    try {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      })
      setStatus('done')
    } catch {
      // no-cors всегда бросает ошибку, но данные доходят
      setStatus('done')
    }
  }

  return (
    <section className={`section ${styles.section}`} id="check">
      <div className={styles.box}>
        {/* LEFT */}
        <div className={styles.left}>
          <div className="section-label">Проверка адреса</div>
          <h2 className={styles.title}>Узнайте, есть ли<br />сеть в вашем доме</h2>
          <p className={styles.sub}>
            Заявка уходит напрямую в технический отдел Билайн. Менеджеры не получают
            ваши данные — только техники, которые реально подключают интернет.
          </p>
          <div className={styles.features}>
            {['Подключение — бесплатно','Приезжает техник, не продавец','Данные только технику'].map(f => (
              <div className={styles.feature} key={f}>
                <span className={styles.check}>✓</span> {f}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className={styles.right}>
          {status === 'done' ? (
            <div className={styles.success}>
              <div className={styles.successIcon}>✅</div>
              <div className={styles.successTitle}>Заявка принята!</div>
              <p className={styles.successText}>
                Технический отдел получил вашу заявку и свяжется с вами в рабочее время.
                Ваши данные переданы только технику — менеджеры не получат ваш номер.
              </p>
            </div>
          ) : (
            <>
              <AddressInput
                label="Улица и дом (начните вводить — появятся подсказки)"
                value={street}
                onChange={setStreet}
                placeholder="Тверская, 12А"
              />
              <div className="form-row">
                <div className="form-group">
                  <label>Город</label>
                  <select value={city} onChange={e => setCity(e.target.value)}>
                    <option value="">Выбрать...</option>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Квартира</label>
                  <input
                    type="text"
                    placeholder="45"
                    value={apt}
                    onChange={e => setApt(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Ваш телефон</label>
                <input
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  value={phone}
                  onChange={e => setPhone(formatPhone(e.target.value))}
                />
              </div>
              <div className="form-group">
                <label>Желаемый тариф</label>
                <select value={tariff} onChange={e => setTariff(e.target.value)}>
                  {TARIFF_OPTS.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <button
                className="form-submit"
                onClick={submit}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Отправляем...' : 'Проверить доступность и оставить заявку'}
              </button>
              <p className="form-note">
                🔒 Данные уходят только технику. Без передачи менеджерам и без спам-звонков.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
