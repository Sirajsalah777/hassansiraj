import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeader, FadeIn } from './ui'
import './Formation.css'

export default function Formation() {
  const { t } = useLanguage()

  return (
    <section className="section formation" id="formation">
      <div className="container">
        <SectionHeader eyebrow={t.formation.eyebrow} title={t.formation.title} />

        <div className="formation__timeline">
          {t.formation.items.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.12}>
              <motion.div
                className="formation__item"
                whileInView={{ x: 0, opacity: 1 }}
                initial={{ x: -20, opacity: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="formation__year">{item.year}</span>
                <div className="formation__content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                <div className="formation__dot" />
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
