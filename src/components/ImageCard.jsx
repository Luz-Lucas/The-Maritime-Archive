import React from 'react'
import { motion } from 'framer-motion'

export default function ImageCard({
  alt = 'Archive image',
  caption,
  label,
  overlayContent,
  aspectRatio = 'aspect-video',
  className = '',
}) {
  // Create a sophisticated placeholder with gradient and pattern
  const placeholderGradient = 'bg-gradient-to-br from-archive-panel via-archive-surface to-archive-panel-soft dark:from-archive-panel dark:via-archive-surface dark:to-archive-panel-soft'

  return (
    <motion.figure
      className={`relative group ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      {/* Image Container */}
      <div
        className={`relative ${aspectRatio} overflow-hidden bg-archive-panel-soft dark:bg-archive-panel-soft border border-archive-border dark:border-archive-faint vignette`}
      >
        {/* Placeholder with atmospheric gradient */}
        <div
          className={`absolute inset-0 ${placeholderGradient} flex items-center justify-center`}
        >
          {/* Subtle pattern grid */}
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-archive-gold"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Atmospheric content hint */}
          <div className="text-center z-0 pointer-events-none">
            <div className="text-3xl dark:text-archive-brass text-archive-ember opacity-30 mb-2">
              ▲
            </div>
            <div className="text-xs tracking-widest dark:text-archive-muted text-archive-muted-light uppercase opacity-40">
              Maritime Archive
            </div>
          </div>
        </div>

        {/* Overlay Content */}
        {overlayContent && (
          <div className="absolute inset-0 flex items-end justify-start p-4 z-10 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {overlayContent}
          </div>
        )}

        {/* Corner Label */}
        {label && (
          <div className="absolute top-3 right-3 z-20 px-2 py-1 bg-archive-panel/80 backdrop-blur-sm border border-archive-border rounded text-xs tracking-metadata font-semibold dark:text-archive-brass text-archive-ember">
            {label}
          </div>
        )}
      </div>

      {/* Caption */}
      {caption && (
        <figcaption className="mt-4 pt-4 border-t border-archive-border dark:border-archive-faint">
          <p className="text-sm dark:text-archive-text text-archive-text-light leading-relaxed">
            {caption}
          </p>
        </figcaption>
      )}
    </motion.figure>
  )
}
