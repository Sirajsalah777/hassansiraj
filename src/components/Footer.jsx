import { useLanguage } from '../context/LanguageContext'
import './Footer.css'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <div className="footer__content">
        <h2 className="footer__name">HASSAN SIRAJ</h2>
        <p className="footer__title">Architecture • Urbanisme • Territoires</p>
        <p className="footer__info">Expertise indépendante • Maroc</p>
      </div>
      <span className="footer__copy">{t.footer.copy}</span>
    </footer>
  )
}
