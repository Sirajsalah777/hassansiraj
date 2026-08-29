import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeader, FadeIn } from './ui'
import './Missions.css'

export default function Missions() {
  const { t } = useLanguage()

  return (
    <section className="section missions" id="missions">
      <div className="container">
        <SectionHeader eyebrow={t.missions.eyebrow} title={t.missions.title} />

        {t.missions.intro && (
          <p className="missions__intro">{t.missions.intro}</p>
        )}

        {t.missions.items.length > 0 ? (
          <div className="missions__grid">
            {t.missions.items.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <motion.div
                  className="missions__card"
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="missions__card-header">
                    <h3 className="missions__card-title">{item.title}</h3>
                  </div>
                  <p className="missions__card-subtitle">{item.subtitle}</p>
                  <div className="missions__card-footer">
                    <span className="missions__card-location">{item.location}</span>
                    <span className="missions__card-type">{item.type}</span>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
