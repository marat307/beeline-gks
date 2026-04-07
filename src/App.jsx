import { useState, useEffect } from 'react'
import Nav          from './components/Nav'
import Hero         from './components/Hero'
import Why          from './components/Why'
import Tariffs      from './components/Tariffs'
import CheckSection from './components/CheckSection'
import Contact      from './components/Contact'
import { AdminLogin, AdminPanel } from './components/AdminPanel'
import { useData }  from './hooks/useData'

export default function App() {
  const { data, update }       = useData()
  const [prefill, setPrefill]  = useState('')
  const [adminOpen, setOpen]   = useState(false)
  const [authed, setAuthed]    = useState(false)

  // Handle tariff → connect click: prefill form and scroll
  const handleConnect = (tariffName) => {
    if (tariffName) setPrefill(tariffName)
    setTimeout(() => {
      const el = document.getElementById('check')
      if (el) window.scrollTo({ top: el.offsetTop - 76, behavior: 'smooth' })
    }, 50)
  }

  // Ctrl+Shift+A shortcut to open admin
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Save + reload page so data updates everywhere
  const handleSave = (newData) => {
    update(newData)
    setTimeout(() => window.location.reload(), 100)
  }

  return (
    <>
      <Nav />

      <Hero data={data} />

      <Why />

      <Tariffs data={data} onConnect={handleConnect} />

      <CheckSection
        prefill={prefill}
        onPrefillDone={() => setPrefill('')}
      />

      <Contact data={data} />

      <footer>
        <p>© 2026 bee-net · Билайн · ПАО «ВымпелКом» · Москва и МО</p>
        <div className="footer-links">
          <a href="#tariffs">Тарифы</a>
          <a href="#check">Подключить</a>
          <a href="#contact">Контакты</a>
        </div>
      </footer>

      {/* Admin button — bottom-right corner */}
      <div className="admin-bar">
        <button
          className="admin-toggle"
          onClick={() => setOpen(true)}
          title="Ctrl+Shift+A"
        >
          ⚙️ Управление
        </button>
      </div>

      {/* Admin flow */}
      {adminOpen && !authed && (
        <AdminLogin
          correctPassword={data.adminPassword}
          onSuccess={() => setAuthed(true)}
          onClose={() => setOpen(false)}
        />
      )}
      {adminOpen && authed && (
        <AdminPanel
          data={data}
          onSave={handleSave}
          onClose={() => { setOpen(false); setAuthed(false) }}
        />
      )}
    </>
  )
}
