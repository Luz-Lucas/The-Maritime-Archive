import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import ArchiveHero from './components/ArchiveHero'
import ArchiveSection from './components/ArchiveSection'
import SectionHeader from './components/SectionHeader'
import AnnotationBlock from './components/AnnotationBlock'
import ImageCard from './components/ImageCard'
import CollagePanel from './components/CollagePanel'
import CircularOverlay from './components/CircularOverlay'
import ArchiveFooter from './components/ArchiveFooter'
import ThemeToggle from './components/ThemeToggle'
import NoiseOverlay from './components/NoiseOverlay'
import { archiveContent } from './data/archiveContent'
import { Anchor, BookOpen, Ship, MapPin, Compass } from 'lucide-react'

export default function App() {
  useEffect(() => {
    // Add scroll reveal animation to elements
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100')
          entry.target.classList.remove('opacity-0')
        }
      })
    })

    document.querySelectorAll('.scroll-reveal').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="dark bg-archive-bg text-archive-text overflow-x-hidden">
      <ThemeToggle />
      <NoiseOverlay />

      {/* Hero Section */}
      <ArchiveHero
        title={archiveContent.hero.title}
        subtitle={archiveContent.hero.subtitle}
        description={archiveContent.hero.description}
        metadata={archiveContent.hero.metadata}
      />

      {/* Maritime Dossier Section */}
      <ArchiveSection id="maritime-dossier" className="bg-archive-bg dark:bg-archive-bg bg-archive-bg-light relative">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="SECTION I"
            title={archiveContent.maritimeDossier.heading}
            description={archiveContent.maritimeDossier.description}
          />

          {/* Asymmetric Collage Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Large Image */}
            <div className="md:col-span-2 md:row-span-2">
              <ImageCard
                alt="Harbor fleet registry"
                caption="The merchant fleet anchored in harbor, circa 1890. Primary documentation vessel for expeditions and trade route surveys."
                label="FLEET-001"
                aspectRatio="aspect-video"
              />
            </div>

            {/* Stacked Annotations */}
            <div className="space-y-6 flex flex-col justify-start">
              {archiveContent.maritimeDossier.annotations.map((annotation) => (
                <AnnotationBlock
                  key={annotation.id}
                  id={annotation.id}
                  title={annotation.title}
                  date={annotation.date}
                  note={annotation.note}
                  coordinates={annotation.coordinates}
                />
              ))}
            </div>
          </div>

          {/* Fleet Log Text Block */}
          <CollagePanel
            variant="highlight"
            title="Fleet Master's Log"
            subtitle="Excerpt – October 1889"
            size="md"
          >
            <p className="dark:text-archive-text text-archive-text-light leading-relaxed text-sm">
              The North Atlantic crossing presented moderate conditions this season. Brigantine-class carriers proved efficient under combined sail and auxiliary steam power. Provisioning strategies refined for extended transoceanic passages. Three vessels completed circuit routes with no significant delays. Documentation appended to registry ledger. Crew accommodations require modernization; recommend next retrofit cycle.
            </p>
          </CollagePanel>
        </div>
      </ArchiveSection>

      {/* Industrial Horizon Section */}
      <ArchiveSection className="bg-archive-surface dark:bg-archive-surface bg-archive-surface-light relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="SECTION II"
            title={archiveContent.industrialHorizon.heading}
            description={archiveContent.industrialHorizon.description}
          />

          {/* Wide Panoramic Section */}
          <div className="mb-16 relative">
            <ImageCard
              alt="Industrial harbor smoke and steam"
              caption="Dockside vista: Coal-fired vessels and mechanical loading apparatus dominate the harbor during peak commerce. Smoke density indicates full operational capacity—1903, Peak Season."
              label="HARBOR-VISTA"
              aspectRatio="aspect-video"
              className="w-full"
            />

            {/* Vignette overlay effect */}
            <div className="absolute inset-0 pointer-events-none opacity-30 bg-vignette-dark dark:bg-vignette-light" />
          </div>

          {/* Timeline Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {archiveContent.industrialHorizon.events.map((event, idx) => (
              <motion.div
                key={idx}
                className="archive-panel-frame dark:bg-archive-panel bg-archive-panel-light p-6 border-l-4 border-archive-brass dark:border-archive-gold"
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 pt-1">
                    <div className="w-3 h-3 rounded-full dark:bg-archive-brass bg-archive-ember" />
                  </div>
                  <div>
                    <div className="metadata-label dark:text-archive-gold text-archive-ember mb-2">
                      {event.year}
                    </div>
                    <h4 className="font-display font-semibold dark:text-archive-text text-archive-text-light mb-2">
                      {event.title}
                    </h4>
                    <p className="text-sm dark:text-archive-muted text-archive-muted-light">
                      {event.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </ArchiveSection>

      {/* Vessel Studies Section */}
      <ArchiveSection id="vessel-studies" className="bg-archive-bg dark:bg-archive-bg bg-archive-bg-light">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="SECTION III"
            title={archiveContent.vesselStudies.heading}
            description={archiveContent.vesselStudies.description}
          />

          {/* Specimen Board Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {archiveContent.vesselStudies.vessels.map((vessel, idx) => (
              <motion.div
                key={vessel.id}
                className="column-break"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.1 }}
              >
                <CollagePanel
                  variant="standard"
                  title={vessel.name}
                  subtitle={vessel.type}
                  size="lg"
                >
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 pb-4 border-b border-archive-border dark:border-archive-faint">
                      <div>
                        <div className="text-xs tracking-metadata dark:text-archive-brass text-archive-ember font-semibold uppercase mb-1">
                          Tonnage
                        </div>
                        <div className="text-sm dark:text-archive-gold text-archive-ember font-semibold">
                          {vessel.tonnage}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs tracking-metadata dark:text-archive-brass text-archive-ember font-semibold uppercase mb-1">
                          Launched
                        </div>
                        <div className="text-sm dark:text-archive-gold text-archive-ember font-semibold">
                          {vessel.launched}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="text-xs tracking-metadata dark:text-archive-brass text-archive-ember font-semibold uppercase mb-2">
                        Specifications
                      </div>
                      <p className="text-xs dark:text-archive-text text-archive-text-light leading-relaxed">
                        {vessel.notes}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-archive-border dark:border-archive-faint">
                      <div className="text-xs tracking-metadata dark:text-archive-brass text-archive-ember font-semibold uppercase mb-2">
                        Master's Note
                      </div>
                      <p className="text-xs dark:text-archive-muted text-archive-muted-light italic">
                        "{vessel.captainLog}"
                      </p>
                    </div>
                  </div>
                </CollagePanel>
              </motion.div>
            ))}
          </div>
        </div>
      </ArchiveSection>

      {/* Observation & Cartography Section */}
      <ArchiveSection className="bg-archive-surface dark:bg-archive-surface bg-archive-surface-light relative">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="SECTION IV"
            title={archiveContent.observationAndCartography.heading}
            description={archiveContent.observationAndCartography.description}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Navigation Coordinates */}
            <div className="space-y-6">
              <h3 className="metadata-label dark:text-archive-brass text-archive-ember mb-4">
                NAVIGATION COORDINATES
              </h3>
              {archiveContent.observationAndCartography.coordinates.map((coord, idx) => (
                <motion.div
                  key={idx}
                  className="archive-panel-frame dark:bg-archive-panel-soft bg-archive-panel-soft-light p-4 border-l-4 border-archive-brass dark:border-archive-gold hover-lift"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-3 mb-2">
                    <MapPin className="w-4 h-4 dark:text-archive-gold text-archive-ember flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="metadata-label dark:text-archive-brass text-archive-ember">
                        {coord.code}
                      </div>
                      <p className="text-sm dark:text-archive-text text-archive-text-light mt-1">
                        {coord.description}
                      </p>
                      <div className="text-xs dark:text-archive-muted text-archive-muted-light mt-2 font-mono">
                        Bearing: {coord.bearing}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Instruments & Tools */}
            <div>
              <h3 className="metadata-label dark:text-archive-brass text-archive-ember mb-4">
                CHARTING INSTRUMENTS
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {archiveContent.observationAndCartography.instruments.map((instrument, idx) => (
                  <motion.div
                    key={idx}
                    className="archive-panel-frame dark:bg-archive-panel-soft bg-archive-panel-soft-light p-4 text-center hover-lift"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Compass className="w-6 h-6 dark:text-archive-brass text-archive-ember mx-auto mb-2 opacity-60" />
                    <p className="text-xs dark:text-archive-text text-archive-text-light font-semibold leading-snug">
                      {instrument}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Cartographic visualization */}
          <div className="relative p-12 bg-archive-panel dark:bg-archive-panel border-2 border-archive-brass dark:border-archive-gold rounded-sm overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="compass" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-archive-gold" />
                    <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-archive-brass" />
                    <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5" className="text-archive-gold" />
                    <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.5" className="text-archive-gold" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#compass)" />
              </svg>
            </div>

            <div className="relative z-10 text-center">
              <div className="mb-6">
                <h4 className="font-display text-2xl dark:text-archive-gold text-archive-ember font-semibold mb-3">
                  Trade Route Network
                </h4>
                <p className="text-sm dark:text-archive-muted text-archive-muted-light max-w-2xl mx-auto">
                  Primary transatlantic corridors mapped from harbor master records. Routes adjusted seasonally for optimal conditions and storm avoidance.
                </p>
              </div>

              <div className="flex justify-center gap-8 flex-wrap">
                {[
                  { icon: Anchor, label: 'Origin Ports' },
                  { icon: Ship, label: 'Transit Zones' },
                  { icon: MapPin, label: 'Destination' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-2">
                    <Icon className="w-8 h-8 dark:text-archive-brass text-archive-ember opacity-60" />
                    <span className="text-xs tracking-metadata dark:text-archive-muted text-archive-muted-light uppercase">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ArchiveSection>

      {/* Footer Section */}
      <ArchiveFooter section={archiveContent.closingFooter} />

      {/* Bottom Air */}
      <div className="bg-archive-bg dark:bg-archive-bg bg-archive-bg-light h-32"></div>
    </div>
  )
}
