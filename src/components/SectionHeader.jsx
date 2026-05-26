import React from 'react'

export default function SectionHeader({ label, title, description, className = '' }) {
  return (
    <div className={`mb-12 ${className}`}>
      {label && (
        <div className="metadata-label dark:text-archive-brass text-archive-ember mb-2">
          {label}
        </div>
      )}
      <h2 className="font-display text-4xl md:text-5xl font-semibold dark:text-archive-gold text-archive-ember mb-4 leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-base md:text-lg dark:text-archive-text text-archive-text-light max-w-2xl">
          {description}
        </p>
      )}
    </div>
  )
}
