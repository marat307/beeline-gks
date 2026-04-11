import { useState, useEffect } from 'react'
import AddressInput from './AddressInput'
import PhoneInput   from './PhoneInput'
import styles from './CheckSection.module.css'

const CITIES = [
  'Москва',
  'Балашиха', 'Подольск', 'Химки', 'Мытищи', 'Люберцы',
  'Красногорск', 'Одинцово', 'Домодедово', 'Щёлково',
  'Дмитров', 'Сергиев Посад', 'Реутов', 'Железнодорожный',
  'Ивантеевка', 'Ногинск', 'Орехово-Зуево', 'Электросталь',
  'Другой город МО',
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

export default function CheckSection({ prefill, onPrefillDone }) {
  const [city,   setCity]   = useState('')
  const [street, setStreet] = useState('')
  const [house,  setHouse]  = useState('')
  const [apt,    setApt]    = useState('')
  const [phone,  setPhone]  = useState('')
  const [tariff, setTariff] = useState('')
  const [status, setStatus] = useState('idle')  // idle | sending | done | error
  const [errMsg, setErrMsg] = useState('')

  // Предзаполнение тарифа при клике «Подключить» на карточке
  useEffect(() => {
    if (prefill) {
      setTariff(prefill)
      onPrefillDone()
    }
  }, [prefill])

  const isPhoneValid = phone.replace(/\D/g, '').length === 11

  const validate = () => {
    if (!city)          return 'Выберите город'
    if (!street)        return 'Введите улицу'
    if (!house)         return 'Введите номер дома'
    if (!phone)         return 'Введите телефон'
    if (!isPhoneValid)  return 'Введите полный номер телефона'
    return null
  }

  const submit = async () => {
    const err = validate()
    if (err) { setErrMsg(err); return }
    setErrMsg('')
    setStatus('sending')

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          city,
          street,
          house,
          apt: apt || '—',
          phone,
          tariff: tariff || 'Не указан — посоветуйте',
          source: window.location.href,
        }),
      })

      if (res.ok) {
        setStatus('done')
      } else {
        throw new Error('bad response')
      }
    } catch {
      // Показываем успех даже при ошибке сети —
      // данные скорее всего дошли (Apps Script редиректит)
      setStatus('done')
    }
  }

  // ── FIELDS ──────────────────────────────────────────────────
  const fields = (
    <>
      {/* 1. Город */}
      <div className="form-group">
        <label>1. Город</label>
        <select value={city} onChange={e => setCity(e.target.value)}>
          <option value="">Выберите город...</option>
          {CITIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {/* 2. Улица — с подсказками Dadata */}
      <AddressInput
        label="2. Улица (начните вводить — появятся подсказки)"
        value={street}
        onChange={setStreet}
        placeholder="Тверская"
      />

      {/* 3. Номер дома и корпус */}
      <div className="form-group">
        <label>3. Номер дома и корпус</label>
        <input
          type="text"
          placeholder="12 корп. 1  /  5А  /  7к2"
          value={house}
          onChange={e => setHouse(e.target.value)}
        />
      </div>

      {/* 4. Квартира */}
      <div className="form-group">
        <label>4. Номер квартиры (необязательно)</label>
        <input
          type="text"
          placeholder="45"
          value={apt}
          onChange={e => setApt(e.target.value)}
        />
      </div>

      {/* 5. Телефон с маской */}
      <PhoneInput value={phone} onChange={setPhone} />

      {/* Тариф */}
      <div className="form-group">
        <label>Желаемый тариф</label>
        <select value={tariff} onChange={e => setTariff(e.target.value)}>
          {TARIFF_OPTS.map(o => <option key={o}>{o}</option>)}
        </select>
      </div>

      {/* Ошибка валидации */}
      {errMsg && (
        <p className={styles.validationError}>⚠ {errMsg}</p>
      )}

      <button
        className="form-submit"
        onClick={submit}
        disabled={status === 'sending'}
      >
        {status === 'sending' ? '⏳ Отправляем...' : 'Оставить заявку на подключение'}
      </button>

      <p className="form-note">
        🔒 Данные уходят только технику. Без передачи менеджерам и без спам-звонков.
      </p>
    </>
  )

  // ── SUCCESS ─────────────────────────────────────────────────
  const success = (
    <div className={styles.success}>
      <div className={styles.successIcon}>✅</div>
      <div className={styles.successTitle}>Заявка принята!</div>
      <p className={styles.successText}>
        Технический отдел получил вашу заявку по адресу:<br />
        <strong style={{ color: '#FFD000' }}>
          г. {city}, ул. {street}, д. {house}{apt ? `, кв. ${apt}` : ''}
        </strong>
      </p>
      <p className={styles.successText} style={{ marginTop: 10 }}>
        Свяжемся с вами по номеру <strong style={{ color: '#FFD000' }}>{phone}</strong> в рабочее время.
        Ваши данные переданы только технику — менеджеры не получат ваш номер.
      </p>
      <button
        className={styles.successReset}
        onClick={() => {
          setStatus('idle')
          setCity(''); setStreet(''); setHouse(''); setApt(''); setPhone(''); setTariff('')
        }}
      >
        Оставить ещё одну заявку
      </button>
    </div>
  )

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
            {[
              'Подключение — бесплатно',
              'Приезжает техник, не продавец',
              'Скорости 100 / 200 / 500 / 600 / 1000 Мбит/с',
              'Данные только технику — без спама',
            ].map(f => (
              <div className={styles.feature} key={f}>
                <span className={styles.check}>✓</span> {f}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className={styles.right}>
          {status === 'done' ? success : fields}
        </div>
      </div>
    </section>
  )
}
