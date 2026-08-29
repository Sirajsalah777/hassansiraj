import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { navLinks } from '../data/content'
import './Navbar.css'

export default function Navbar({ activeSection, setActiveSection }) {
  const { lang, setLang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavClick = (key) => {
    setActiveSection(key)
    setMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar__top">
        <a href="#" className="navbar__logo" onClick={(e) => { e.preventDefault(); setActiveSection('home') }}>
          Hassan <em>Siraj</em> <span>·</span> Architecte
        </a>

        <div className="navbar__actions">
          <div className="navbar__lang">
            <button className={lang === 'fr' ? 'active' : ''} onClick={() => setLang('fr')}>FR</button>
            <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
          </div>
          <button
            className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className="navbar__nav-bar">
        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <button className={activeSection === link.key ? 'is-active' : ''} onClick={() => handleNavClick(link.key)}>
                {t.nav[link.key]}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <div
            className={`navbar__overlay ${menuOpen ? 'navbar__overlay--visible' : ''}`}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </nav>
  )
}
