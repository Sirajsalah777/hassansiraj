import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef } from 'react'

export default function BlueprintGrid({ opacity = 0.06, size = 40, color = '139, 94, 74' }) {
  return (
    <div
      className="blueprint-grid"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(${color}, ${opacity}) 1px, transparent 1px),
          linear-gradient(90deg, rgba(${color}, ${opacity}) 1px, transparent 1px)
        `,
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  )
}

export function FadeIn({ children, delay = 0, className = '', direction = 'up' }) {
  const offsets = {
    up: { y: 36, x: 0 },
    left: { x: -36, y: 0 },
    right: { x: 36, y: 0 },
    none: { x: 0, y: 0 },
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeader({ eyebrow, title, dark = false }) {
  return (
    <FadeIn>
      <div className="section-header">
        <span className="section-eyebrow" style={dark ? { color: 'var(--stone)' } : undefined}>
          {eyebrow}
        </span>
        <div className="section-line" style={dark ? { background: 'rgba(245,240,232,0.15)' } : undefined} />
      </div>
      {title && (
        <h2 className="section-title" style={dark ? { color: 'var(--white)' } : undefined}>
          {title}
        </h2>
      )}
    </FadeIn>
  )
}

export function CountUp({ to, suffix = '', duration = 1.6 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { duration: duration * 1000, bounce: 0 })

  useEffect(() => {
    if (inView) motionVal.set(to)
  }, [inView, to, motionVal])

  useEffect(() => {
    const unsub = spring.on('change', (v) => {
      if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`
    })
    return unsub
  }, [spring, suffix])

  return <span ref={ref}>0{suffix}</span>
}

export function SheetMarks({ dark = false }) {
  const color = dark ? 'rgba(196,168,130,0.35)' : 'rgba(92,61,46,0.28)'
  return (
    <div className="sheet-marks" aria-hidden="true">
      <span style={{ borderColor: color }} />
      <span style={{ borderColor: color }} />
      <span style={{ borderColor: color }} />
      <span style={{ borderColor: color }} />
    </div>
  )
}
