import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import CircularOverlay from './CircularOverlay'

export default function ArchiveHero({ title, subtitle, description, metadata }) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-archive-bg dark:bg-archive-bg bg-archive-bg-light flex flex-col items-center justify-center pt-24 pb-16">
      {/* Background atmospheric effect */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-archive-gold/5 to-transparent dark:from-archive-gold/10" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-warm-radial dark:bg-warm-radial-light blur-3xl -z-10" />
      </div>

      {/* Circular overlay element */}
      <motion.div
        className="absolute top-20 right-0 z-0 opacity-30"
        style={{ y: scrollY * 0.3 }}
      >
        <CircularOverlay
          size="lg"
          label="OBSERVATION"
          innerLabel="1847"
          position="top-right"
        />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 text-center">
        {/* Metadata tags */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {metadata?.map((item, i) => (
            <div
              key={i}
              className="px-4 py-2 border border-archive-border dark:border-archive-gold border-archive-ember rounded-sm text-xs tracking-metadata font-semibold dark:text-archive-brass text-archive-ember"
            >
              <span className="opacity-60">{item.label}:</span> {item.value}
            </div>
          ))}
        </motion.div>

        {/* Main title */}
        <motion.h1
          className="font-display text-5xl md:text-7xl font-semibold dark:text-archive-text text-archive-text-light mb-6 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-display text-2xl md:text-3xl font-normal dark:text-archive-gold text-archive-ember mb-8 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          {subtitle}
        </motion.p>

        {/* Divider */}
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-archive-gold to-transparent my-8 w-24 mx-auto opacity-50"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />

        {/* Description */}
        <motion.p
          className="text-base md:text-lg dark:text-archive-text text-archive-text-light max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          {description}
        </motion.p>

        {/* CTA */}
        <motion.a
          href="#maritime-dossier"
          className="inline-flex items-center gap-2 mt-12 px-8 py-3 border-2 border-archive-brass dark:border-archive-gold text-archive-brass dark:text-archive-gold hover:bg-archive-brass hover:dark:bg-archive-gold hover:text-archive-bg hover:dark:text-archive-bg-light transition-all duration-300 rounded-sm font-semibold tracking-wide focus-visible-archive"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Begin Expedition
          <ChevronDown className="w-4 h-4" />
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2 text-archive-muted dark:text-archive-muted opacity-50">
          <span className="text-xs tracking-metadata uppercase font-semibold">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </motion.div>
    </section>
  )
}
