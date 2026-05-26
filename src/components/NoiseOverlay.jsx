import React from 'react'

export default function NoiseOverlay() {
  return (
    <div className="grain-overlay dark:opacity-100 opacity-50" aria-hidden="true">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="noiseFilter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="4"
              seed="2"
              result="noise"
            />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" opacity="0.04" />
      </svg>
    </div>
  )
}
