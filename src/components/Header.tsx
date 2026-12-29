
import { useEffect, useState } from 'react'
import { logo, navItems } from '../data'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('takmakaron-theme') === 'dark'
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    localStorage.setItem('takmakaron-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <header className={`header glass ${scrolled ? 'header--scrolled' : ''}`}>
      <a className="brand" href="#top" aria-label="تک ماکارون">
        <img src={logo} alt="لوگوی تک ماکارون" />
        <span>تک ماکارون</span>

        <span className="burst-particle burst-particle--1" />
        <span className="burst-particle burst-particle--2" />
        <span className="burst-particle burst-particle--3" />
        <span className="burst-particle burst-particle--4" />
        <span className="burst-particle burst-particle--5" />
        <span className="burst-particle burst-particle--6" />
        <span className="burst-particle burst-particle--7" />
        <span className="burst-particle burst-particle--8" />
        <span className="burst-particle burst-particle--9" />
        <span className="burst-particle burst-particle--10" />
      </a>

      <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="منوی اصلی">
        {navItems.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </nav>

      <button
        className="theme-toggle"
        type="button"
        onClick={() => setDarkMode((value) => !value)}
        aria-label={darkMode ? 'فعال کردن حالت روشن' : 'فعال کردن حالت تاریک'}
        title={darkMode ? 'حالت روشن' : 'حالت تاریک'}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      <button
        className="burger"
        aria-label="باز و بسته کردن منو"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  )
}
