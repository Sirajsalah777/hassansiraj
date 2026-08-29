import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeader, FadeIn } from './ui'
import './Approach.css'

export default function Approach() {
  const { t } = useLanguage()
  const steps = t.approach.steps

  return (
    <section className="section approach" id="approach">
      <div className="container">
        <SectionHeader eyebrow={t.approach.eyebrow} title={t.approach.title} />
        <FadeIn delay={0.1}>
          <p className="approach__intro">{t.approach.intro}</p>
        </FadeIn>

        <div className="approach__grid">
          {steps.map((step, i) => (
            <FadeIn key={step.scale} delay={0.15 + i * 0.1}>
              <motion.div
                className="approach__card"
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="approach__card-header">
                  <span className="approach__step-number">0{i + 1}</span>
                  <h3 className="approach__step-scale">{step.scale}</h3>
                </div>
                <h4 className="approach__step-title">{step.title}</h4>
                <p className="approach__step-desc">{step.desc}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
