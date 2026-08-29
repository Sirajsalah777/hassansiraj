import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeader, FadeIn } from './ui'
import './Activity.css'

export default function Activity() {
  const { t } = useLanguage()

  return (
    <section className="section activity" id="activity">
      <div className="container">
        <SectionHeader eyebrow={t.activity.eyebrow} title={t.activity.title} />
        
        <div className="activity__content">
          <FadeIn delay={0.1}>
            <p className="activity__intro">{t.activity.intro}</p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="activity__text">{t.activity.text1}</p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="activity__text activity__text--muted">{t.activity.text2}</p>
          </FadeIn>
        </div>

        <FadeIn delay={0.4}>
          <motion.div
            className="activity__quote-card"
            whileHover={{ scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="activity__quote-grid" aria-hidden="true" />
            <blockquote>{t.activity.quote}</blockquote>
            <cite>{t.activity.cite}</cite>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  )
}
