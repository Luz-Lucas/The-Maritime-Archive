import React from 'react'

export default function AnnotationBlock({ id, title, date, note, coordinates, className = '' }) {
  return (
    <div
      className={`archive-panel-frame dark:archive-panel-frame dark:bg-archive-panel-soft bg-archive-panel-soft-light p-4 space-y-3 hover-lift ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="metadata-label dark:text-archive-brass text-archive-ember mb-1">{id}</div>
          <h4 className="font-display text-base dark:text-archive-gold text-archive-ember leading-tight">
            {title}
          </h4>
        </div>
      </div>

      {date && (
        <div className="flex items-center gap-2 text-xs dark:text-archive-muted text-archive-muted-light">
          <span className="inline-block w-1 h-1 rounded-full dark:bg-archive-brass bg-archive-ember"></span>
          <span>{date}</span>
        </div>
      )}

      {note && (
        <p className="dense-text dark:text-archive-text text-archive-text-light text-xs leading-relaxed">
          {note}
        </p>
      )}

      {coordinates && (
        <div className="pt-2 border-t border-archive-border dark:border-archive-faint border-archive-faint-light">
          <div className="text-xs font-body tracking-metadata dark:text-archive-muted text-archive-muted-light">
            <span className="font-semibold">COORD:</span> {coordinates}
          </div>
        </div>
      )}
    </div>
  )
}
