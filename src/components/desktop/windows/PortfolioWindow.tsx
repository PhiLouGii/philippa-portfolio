
import type { ReactNode } from 'react'
import { Minus, Square, X } from 'lucide-react'

type PortfolioWindowProps = {
  title: string
  onClose: () => void
  children: ReactNode
  className?: string
}

export default function PortfolioWindow({
  title,
  onClose,
  children,
  className = '',
}: PortfolioWindowProps) {
  return (
    <div className="portfolio-window-backdrop" onClick={onClose}>
      <section
        className={`portfolio-window ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="portfolio-window-titlebar">
          <div className="portfolio-window-controls" aria-hidden="true">
            <span><X size={11} /></span>
            <span><Minus size={11} /></span>
            <span><Square size={9} /></span>
          </div>

          <span className="portfolio-window-title">{title}</span>

          <button
            type="button"
            className="portfolio-window-close"
            onClick={onClose}
            aria-label={`Close ${title}`}
            title="Close window"
          >
            <X size={16} />
          </button>
        </header>

        <div className="portfolio-window-content">
          {children}
        </div>
      </section>
    </div>
  )
}
