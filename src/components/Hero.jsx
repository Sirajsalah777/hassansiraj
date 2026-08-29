import { useLanguage } from '../context/LanguageContext'
import './Hero.css'

export default function Hero({ setActiveSection }) {
  const { t } = useLanguage()

  return (
    <section className="hero" id="top">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__content">
        <p className="hero__eyebrow">{t.hero.eyebrow}</p>
        <p className="hero__subtitle">{t.hero.subtitle}</p>
        <h1 className="hero__title">{t.hero.title}</h1>
        <p className="hero__description">{t.hero.tagline}</p>
        <div className="hero__keywords">
          {t.hero.keywords.map(keyword => <span key={keyword} className="hero__keyword">{keyword}</span>)}
        </div>
        <div className="hero__cta">
          <button className="btn btn-primary" onClick={() => setActiveSection('contact')}>{t.hero.ctaContact}</button>
          <button className="btn btn-outline" onClick={() => setActiveSection('expertise')}>{t.hero.ctaExpertise}</button>
        </div>
      </div>
    </section>
  )
}
