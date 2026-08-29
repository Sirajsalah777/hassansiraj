import { motion } from 'framer-motion'

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.4, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function UrbanPlan({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 520 620" fill="none" aria-hidden="true">
      <motion.rect x="40" y="70" width="440" height="500" stroke="#5C3D2E" strokeWidth="0.8" variants={draw} initial="hidden" animate="visible" custom={0} />

      {/* Axes */}
      <motion.line x1="260" y1="40" x2="260" y2="590" stroke="#8B5E4A" strokeWidth="0.5" strokeDasharray="4 8" variants={draw} initial="hidden" animate="visible" custom={1} />
      <motion.line x1="20" y1="320" x2="500" y2="320" stroke="#8B5E4A" strokeWidth="0.5" strokeDasharray="4 8" variants={draw} initial="hidden" animate="visible" custom={1} />

      {/* Ilots urbains */}
      <motion.rect x="70" y="110" width="150" height="90" stroke="#5C3D2E" strokeWidth="1.1" variants={draw} initial="hidden" animate="visible" custom={2} />
      <motion.rect x="300" y="110" width="140" height="90" stroke="#5C3D2E" strokeWidth="1.1" variants={draw} initial="hidden" animate="visible" custom={2.2} />
      <motion.rect x="70" y="240" width="90" height="140" stroke="#5C3D2E" strokeWidth="1.1" variants={draw} initial="hidden" animate="visible" custom={2.4} />
      <motion.rect x="190" y="250" width="80" height="70" stroke="#5C3D2E" strokeWidth="0.8" variants={draw} initial="hidden" animate="visible" custom={2.6} />
      <motion.rect x="300" y="240" width="140" height="160" stroke="#5C3D2E" strokeWidth="1.1" variants={draw} initial="hidden" animate="visible" custom={2.8} />

      {/* Place / espace public */}
      <motion.circle cx="260" cy="420" r="48" stroke="#8B5E4A" strokeWidth="1" variants={draw} initial="hidden" animate="visible" custom={3.2} />
      <motion.circle cx="260" cy="420" r="8" fill="#5C3D2E" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.6 }} />

      {/* Voirie */}
      <motion.path d="M70 210 H440 M180 110 V380 M300 110 V400 M70 380 H440" stroke="#C4A882" strokeWidth="3" strokeLinecap="square" variants={draw} initial="hidden" animate="visible" custom={3.5} />

      {/* Parcelle habitat */}
      <motion.rect x="70" y="490" width="180" height="50" stroke="#5C3D2E" strokeWidth="0.8" variants={draw} initial="hidden" animate="visible" custom={4} />
      <motion.rect x="280" y="490" width="160" height="50" stroke="#5C3D2E" strokeWidth="0.8" variants={draw} initial="hidden" animate="visible" custom={4.1} />

      {/* Cotations */}
      <motion.path d="M70 90 H220 M70 86 V94 M220 86 V94" stroke="#8B5E4A" strokeWidth="0.6" variants={draw} initial="hidden" animate="visible" custom={4.4} />
      <text x="130" y="84" fill="#8B5E4A" fontSize="9" fontFamily="IBM Plex Mono, monospace">1:5000</text>

      {/* Nord */}
      <g transform="translate(460, 95)">
        <motion.polygon points="0,-18 6,8 -6,8" fill="#5C3D2E" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} />
        <text x="-5" y="22" fill="#5C3D2E" fontSize="9" fontFamily="IBM Plex Mono, monospace">N</text>
      </g>
    </svg>
  )
}
