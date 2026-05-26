import React from 'react'
import { motion } from 'framer-motion'

export default function CircularOverlay({
  size = 200,
  label,
  innerLabel,
  content,
  position = 'center',
  className = '',
}) {
  const sizeClass = {
    sm: 'w-24 h-24',
    md: 'w-40 h-40',
    lg: 'w-56 h-56',
    xl: 'w-80 h-80',
  }[size] || `w-[${size}px] h-[${size}px]`

  const positionClass = {
    'top-left': 'absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3',
    'top-right': 'absolute top-0 right-0 translate-x-1/3 -translate-y-1/3',
    'bottom-left': 'absolute bottom-0 left-0 -translate-x-1/3 translate-y-1/3',
    'bottom-right': 'absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3',
    center: 'relative mx-auto',
  }[position] || 'relative mx-auto'

  return (
    <motion.div
      className={`circular-frame ${sizeClass} ${positionClass} ${className}`}
      animate={{ scale: [1, 1.02, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Outer Ring */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="100"
          cy="100"
          r="95"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-archive-brass dark:text-archive-gold opacity-60"
        />
        <circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-archive-gold opacity-40"
        />
        <circle
          cx="100"
          cy="100"
          r="60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="text-archive-brass opacity-40"
          strokeDasharray="2,3"
        />

        {/* Cardinal Points */}
        {[0, 90, 180, 270].map((angle) => {
          const rad = (angle * Math.PI) / 180
          const x = 100 + Math.cos(rad) * 95
          const y = 100 + Math.sin(rad) * 95
          return (
            <circle
              key={angle}
              cx={x}
              cy={y}
              r="2"
              fill="currentColor"
              className="text-archive-gold"
            />
          )
        })}
      </svg>

      {/* Content Area */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-4 text-center">
        {content && <div className="w-full h-full bg-archive-surface dark:bg-archive-surface rounded-full flex items-center justify-center overflow-hidden">{content}</div>}

        {label && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs tracking-metadata font-semibold dark:text-archive-gold text-archive-ember whitespace-nowrap">
            {label}
          </div>
        )}
      </div>

      {/* Inner Label */}
      {innerLabel && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center">
            <div className="text-xs tracking-widest font-semibold dark:text-archive-muted text-archive-muted-light uppercase">
              {innerLabel}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}
