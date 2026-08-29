import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import './Preloader.css'

export default function Preloader() {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2200)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="preloader__grid" />
          <motion.svg className="preloader__plan" viewBox="0 0 200 200" fill="none">
            <motion.rect
              x="40" y="70" width="120" height="90"
              stroke="#C4A882" strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2 }}
            />
            <motion.path
              d="M40 70 L100 30 L160 70"
              stroke="#C4A882" strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            />
            <motion.line
              x1="80" y1="100" x2="80" y2="160"
              stroke="#8B5E4A" strokeWidth="0.8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            />
            <motion.line
              x1="120" y1="100" x2="120" y2="160"
              stroke="#8B5E4A" strokeWidth="0.8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            />
          </motion.svg>
          <motion.p
            className="preloader__label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Hassan Siraj · Échelle 1:1
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
