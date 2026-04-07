import styles from './Nav.module.css'

export default function Nav() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) window.scrollTo({ top: el.offsetTop - 76, behavior: 'smooth' })
  }

  return (
    <nav className={styles.nav}>
      <a href="#" className={styles.logo}>🐝 bee<span>-net</span></a>
      <ul className={styles.links}>
        <li><a href="#tariffs" onClick={e => { e.preventDefault(); scrollTo('tariffs') }}>Тарифы</a></li>
        <li><a href="#check"   onClick={e => { e.preventDefault(); scrollTo('check')   }}>Подключить</a></li>
        <li><a href="#contact" onClick={e => { e.preventDefault(); scrollTo('contact') }}>Контакты</a></li>
      </ul>
      <a href="#check" className={styles.cta} onClick={e => { e.preventDefault(); scrollTo('check') }}>
        Оставить заявку
      </a>
    </nav>
  )
}
