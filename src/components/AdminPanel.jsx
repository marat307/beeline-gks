import { useState } from 'react'

// ── LOGIN ──────────────────────────────────────────────────────
export function AdminLogin({ correctPassword, onSuccess, onClose }) {
  const [pw,  setPw]  = useState('')
  const [err, setErr] = useState(false)

  const check = () => {
    if (pw === correctPassword) onSuccess()
    else setErr(true)
  }

  return (
    <div className="admin-overlay">
      <div className="admin-modal" style={{ maxWidth: 380 }}>
        <button className="admin-close" onClick={onClose}>✕</button>
        <h2>Вход <span className="badge-green">Admin</span></h2>
        <p className="sub">Введите пароль администратора</p>
        <div className="admin-field">
          <label>Пароль</label>
          <input
            type="password"
            value={pw}
            autoFocus
            onChange={e => { setPw(e.target.value); setErr(false) }}
            onKeyDown={e => e.key === 'Enter' && check()}
          />
        </div>
        {err && <p style={{ color: '#f87171', fontSize: '.8rem', marginTop: 6 }}>Неверный пароль</p>}
        <button className="admin-save" onClick={check}>Войти →</button>
      </div>
    </div>
  )
}

// ── TARIFF EDITOR ──────────────────────────────────────────────
function TariffEditor({ tariffs, onChange }) {
  const update = (i, field, val) => {
    const next = tariffs.map((t, idx) => idx === i ? { ...t, [field]: val } : t)
    onChange(next)
  }

  return (
    <div className="admin-grid">
      {tariffs.map((t, i) => (
        <div className="admin-field" key={t.id}>
          <label>
            {t.name}
            <span className="badge-yellow">{t.price} ₽/мес</span>
          </label>

          <div className="admin-row2" style={{ marginBottom: 8 }}>
            <div>
              <label style={{ fontSize: '.67rem', color: 'var(--mu)', display: 'block', marginBottom: 4 }}>
                Цена ₽/мес
              </label>
              <input
                type="number"
                value={t.price}
                onChange={e => update(i, 'price', Number(e.target.value))}
              />
            </div>
            <div>
              <label style={{ fontSize: '.67rem', color: 'var(--mu)', display: 'block', marginBottom: 4 }}>
                Промо-цена (пусто = нет)
              </label>
              <input
                type="number"
                value={t.promoPrice ?? ''}
                onChange={e => update(i, 'promoPrice', e.target.value ? Number(e.target.value) : null)}
              />
            </div>
          </div>

          <div style={{ marginBottom: 8 }}>
            <label style={{ fontSize: '.67rem', color: 'var(--mu)', display: 'block', marginBottom: 4 }}>
              Промо-месяцев
            </label>
            <input
              type="number"
              value={t.promoMonths ?? ''}
              onChange={e => update(i, 'promoMonths', e.target.value ? Number(e.target.value) : null)}
            />
          </div>

          <div>
            <label style={{ fontSize: '.67rem', color: 'var(--mu)', display: 'block', marginBottom: 4 }}>
              Название тарифа
            </label>
            <input
              type="text"
              value={t.name}
              onChange={e => update(i, 'name', e.target.value)}
              style={{ marginBottom: 8 }}
            />
          </div>

          <div>
            <label style={{ fontSize: '.67rem', color: 'var(--mu)', display: 'block', marginBottom: 4 }}>
              Регион / подпись
            </label>
            <input
              type="text"
              value={t.region}
              onChange={e => update(i, 'region', e.target.value)}
              style={{ marginBottom: 8 }}
            />
          </div>

          <div>
            <label style={{ fontSize: '.67rem', color: 'var(--mu)', display: 'block', marginBottom: 4 }}>
              Условия (одно на строку; начните с «—» для серой строки)
            </label>
            <textarea
              value={(t.features || []).join('\n')}
              onChange={e => update(i, 'features', e.target.value.split('\n'))}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

// ── MAIN PANEL ─────────────────────────────────────────────────
const TABS = [
  { id: 'contacts', label: '📞 Контакты' },
  { id: 'hero',     label: '🏠 Главная'  },
  { id: 'moscow',   label: '🏙 Москва'   },
  { id: 'mo',       label: '🌲 МО'       },
  { id: 'fmc',      label: '🎛 Конструктор' },
  { id: 'pwd',      label: '🔑 Пароль'   },
]

export function AdminPanel({ data, onSave, onClose }) {
  const [tab, setTab] = useState('contacts')
  const [local, setLocal] = useState(() => JSON.parse(JSON.stringify(data)))

  const setField = (section, key, val) =>
    setLocal(prev => ({ ...prev, [section]: { ...prev[section], [key]: val } }))

  const handleSave = () => {
    onSave(local)
    onClose()
  }

  return (
    <div className="admin-overlay">
      <div className="admin-modal">
        <button className="admin-close" onClick={onClose}>✕</button>

        <h2>
          Панель управления <span className="badge-green">Admin</span>
        </h2>
        <p className="sub">
          Изменения сохраняются локально. После нажатия «Сохранить» страница обновится автоматически.
        </p>

        <div className="admin-tabs">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`admin-tab ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* CONTACTS */}
        {tab === 'contacts' && (
          <div className="admin-grid">
            {[
              ['phone1',         'Телефон'],
              ['telegram',       'Ссылка Telegram (https://t.me/...)'],
              ['telegramHandle', 'Handle Telegram (отображается)'],
              ['hours',          'Режим работы'],
            ].map(([key, label]) => (
              <div className="admin-field" key={key}>
                <label>{label}</label>
                <input
                  value={local.contacts[key] || ''}
                  onChange={e => setField('contacts', key, e.target.value)}
                />
              </div>
            ))}
          </div>
        )}

        {/* HERO */}
        {tab === 'hero' && (
          <div className="admin-grid">
            <div className="admin-field">
              <label>Бейдж (гео)</label>
              <input
                value={local.hero.badge || ''}
                onChange={e => setField('hero', 'badge', e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label>Заголовок (строки через Enter — вторая строка станет жёлтой)</label>
              <textarea
                value={local.hero.title || ''}
                onChange={e => setField('hero', 'title', e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label>Подзаголовок</label>
              <textarea
                value={local.hero.sub || ''}
                onChange={e => setField('hero', 'sub', e.target.value)}
              />
            </div>
          </div>
        )}

        {/* TARIFFS */}
        {tab === 'moscow' && (
          <TariffEditor
            tariffs={local.tariffsMoscow}
            onChange={v => setLocal(p => ({ ...p, tariffsMoscow: v }))}
          />
        )}
        {tab === 'mo' && (
          <TariffEditor
            tariffs={local.tariffsMO}
            onChange={v => setLocal(p => ({ ...p, tariffsMO: v }))}
          />
        )}
        {tab === 'fmc' && (
          <TariffEditor
            tariffs={local.tariffsFMC}
            onChange={v => setLocal(p => ({ ...p, tariffsFMC: v }))}
          />
        )}

        {/* PASSWORD */}
        {tab === 'pwd' && (
          <div className="admin-grid">
            <div className="admin-field">
              <label>Новый пароль администратора</label>
              <input
                type="password"
                value={local.adminPassword || ''}
                onChange={e => setLocal(p => ({ ...p, adminPassword: e.target.value }))}
              />
            </div>
            <p style={{ color: 'var(--mu)', fontSize: '.82rem' }}>
              После сохранения при следующем входе используйте новый пароль.
            </p>
          </div>
        )}

        <button className="admin-save" onClick={handleSave}>
          💾 Сохранить изменения
        </button>
      </div>
    </div>
  )
}
