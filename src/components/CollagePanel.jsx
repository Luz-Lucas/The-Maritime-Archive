import React from 'react'
import { motion } from 'framer-motion'

export default function CollagePanel({
  variant = 'standard',
  size = 'md',
  title,
  subtitle,
  children,
  background = true,
  className = '',
}) {
  const sizeClass = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-12',
  }[size] || 'p-6'

  const bgClass = background ? 'archive-panel-frame dark:archive-panel-frame dark:bg-archive-panel bg-archive-panel-light' : ''

  const variants = {
    standard: 'border-l-4 border-archive-brass dark:border-archive-gold',
    soft: 'bg-archive-panel-soft dark:bg-archive-panel-soft border border-archive-border dark:border-archive-faint',
    highlight: 'bg-gradient-to-br from-archive-panel to-archive-panel-soft dark:from-archive-panel dark:to-archive-panel-soft border-2 border-archive-brass dark:border-archive-gold/50',
    nested: 'relative ring-1 ring-archive-border dark:ring-archive-faint inset-shadow',
  }[variant] || 'border-l-4 border-archive-brass'

  return (
    <motion.div
      className={`${bgClass} ${variants} ${sizeClass} ${className}`}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      {title && (
        <div className="mb-4">
          <h3 className="font-display text-lg font-semibold dark:text-archive-gold text-archive-ember">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs tracking-metadata dark:text-archive-muted text-archive-muted-light uppercase mt-1">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {children && <div className="space-y-3">{children}</div>}
    </motion.div>
  )
}
