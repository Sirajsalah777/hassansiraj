import { useLanguage } from '../context/LanguageContext'
import { SectionHeader } from './ui'
import './About.css'

export default function About() {
  const { t } = useLanguage()
  const info = t.about.info

  const infoItems = [
    { label: info.statusLabel, value: info.status },
    { label: info.experienceLabel, value: info.experience },
    { label: info.scopeLabel, value: info.scope },
  ]

  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionHeader eyebrow={t.about.eyebrow} title={t.about.title} />

        <div className="about__grid">
          <div className="about__photo">
            <img src="/profile.jpg" alt="Hassan Siraj" className="about__photo-img" />
          </div>

          <div className="about__content">
            <div className="about__info">
              {infoItems.map((item) => (
                <div key={item.label} className="about__info-item">
                  <label>{item.label}</label>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>

            {[t.about.bio1, t.about.bio2, t.about.bio3].map((bio, i) => (
              <p key={i} className={`about__bio ${i > 0 ? 'about__bio--muted' : ''}`}>{bio}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
