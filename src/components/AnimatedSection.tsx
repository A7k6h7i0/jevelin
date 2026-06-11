import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp } from '../hooks/useScrollAnimation'
import type { ReactNode } from 'react'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  delay?: number
}

export default function AnimatedSection({ children, className = '', delay = 0 }: AnimatedSectionProps) {
  const { ref, controls } = useScrollAnimation()

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: fadeUp.hidden,
        visible: {
          ...fadeUp.visible,
          transition: { ...(fadeUp.visible as { transition: object }).transition, delay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
