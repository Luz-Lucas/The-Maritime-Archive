import React from 'react'
import { motion } from 'framer-motion'
import CollagePanel from './CollagePanel'

export default function ArchiveFooter({ section }) {
  return (
    <footer className="relative bg-archive-surface dark:bg-archive-surface bg-archive-surface-light pt-24 pb-12 px-6 md:px-gutter-lg overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="archivePattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="1" fill="currentColor" className="text-archive-gold" />
              <circle cx="20" cy="20" r="0.5" fill="currentColor" className="text-archive-gold" opacity="0.5" />
              <circle cx="80" cy="80" r="0.5" fill="currentColor" className="text-archive-gold" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#archivePattern)" />
        </svg>
      </div>

      <motion.div
        className="relative z-10 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {/* Section Title */}
        <div className="mb-16">
          <div className="metadata-label dark:text-archive-brass text-archive-ember mb-2">
            ARCHIVAL NOTATION
          </div>
          <h2 className="font-display text-5xl font-semibold dark:text-archive-gold text-archive-ember mb-6 leading-tight">
            {section.title}
          </h2>
          <p className="text-base dark:text-archive-text text-archive-text-light max-w-3xl leading-relaxed">
            {section.description}
          </p>
        </div>

        {/* Three Column Reference Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Curator */}
          <CollagePanel
            variant="soft"
            title="Curator"
            size="md"
          >
            <p className="dark:text-archive-gold text-archive-ember font-semibold font-display">
              {section.curator}
            </p>
            <p className="text-xs dark:text-archive-muted text-archive-muted-light tracking-metadata mt-2">
              Institute of Atlantic Studies
            </p>
          </CollagePanel>

          {/* Archive Status */}
          <CollagePanel
            variant="soft"
            title="Status"
            size="md"
          >
            <div className="space-y-2 text-sm dark:text-archive-text text-archive-text-light">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full dark:bg-archive-brass bg-archive-ember"></span>
                <span>Cataloged & Preserved</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full dark:bg-archive-gold bg-archive-ember"></span>
                <span>Open to Researchers</span>
              </div>
              <div className="text-xs dark:text-archive-muted text-archive-muted-light mt-4">
                Verified 1847–1921
              </div>
            </div>
          </CollagePanel>

          {/* Access */}
          <CollagePanel
            variant="soft"
            title="Archive"
            size="md"
          >
            <p className="text-xs dark:text-archive-muted text-archive-muted-light tracking-metadata uppercase mb-3 font-semibold">
              Maintained by
            </p>
            <p className="dark:text-archive-text text-archive-text-light">
              {section.archive}
            </p>
          </CollagePanel>
        </div>

        {/* References */}
        <div className="border-t border-archive-border dark:border-archive-faint pt-12">
          <h3 className="metadata-label dark:text-archive-brass text-archive-ember mb-6">References & Sources</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {section.references?.map((ref, i) => (
              <motion.div
                key={i}
                className="pl-4 border-l-2 border-archive-brass dark:border-archive-gold"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-sm dark:text-archive-text text-archive-text-light leading-relaxed">
                  {ref}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer symbols and marks */}
        <motion.div
          className="mt-16 pt-12 border-t border-archive-border dark:border-archive-faint flex items-center justify-between"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="text-xs tracking-metadata dark:text-archive-muted text-archive-muted-light uppercase">
            End of Exhibition
          </div>
          <div className="flex gap-4 text-archive-brass dark:text-archive-gold text-lg">
            <span>◆</span>
            <span>◆</span>
            <span>◆</span>
          </div>
          <div className="text-xs tracking-metadata dark:text-archive-muted text-archive-muted-light uppercase">
            © 2024 Maritime Archive
          </div>
        </motion.div>
      </motion.div>
    </footer>
  )
}
