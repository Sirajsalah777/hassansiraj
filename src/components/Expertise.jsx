import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import BlueprintGrid, { SectionHeader, FadeIn } from './ui'
import './Expertise.css'

export default function Expertise() {
  const { t } = useLanguage()

  return (
    <section className="section expertise" id="expertise">
      <BlueprintGrid opacity={0.05} size={50} color="196, 168, 130" />
      <div className="container">
        <SectionHeader eyebrow={t.expertise.eyebrow} title={t.expertise.title} dark />

        <div className="expertise__grid">
          {t.expertise.items.map((item, i) => (
            <FadeIn key={item.name} delay={i * 0.08}>
              <motion.article
                className="expertise__card"
                whileHover={{ y: -6, backgroundColor: 'rgba(245,240,232,0.08)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <span className="expertise__icon">{item.icon}</span>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="expertise__card-line" />
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
