import React from 'react'

export default function ArchiveSection({
  children,
  className = '',
  divider = true,
  id,
  showDividerTop = true,
}) {
  return (
    <section
      id={id}
      className={`relative py-16 md:py-24 px-6 md:px-gutter-lg ${className}`}
    >
      {showDividerTop && divider && <div className="divider-engraved dark:divider-engraved divider-engraved-light mb-12" />}

      {children}
    </section>
  )
}
