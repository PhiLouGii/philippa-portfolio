import { useEffect, useState } from 'react'
import './SideDecorations.css'

export default function SideDecorations() {
  const [showDecorations, setShowDecorations] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1100px)')
    const update = () => setShowDecorations(media.matches)

    update()
    media.addEventListener('change', update)

    return () => media.removeEventListener('change', update)
  }, [])

  if (!showDecorations) return null

  return (
    <aside className="side-decorations" aria-label="Portfolio details">
      <div className="system-panel">
        <div className="system-panel-header">
          <span className="system-status-dot" />
          PHILIPPA.EXE
        </div>

        <div className="system-panel-content">
          <span className="system-label">SYSTEM STATUS</span>
          <span className="system-value">ONLINE</span>

          <span className="system-label">CURRENT PROJECT</span>
          <span className="system-value">GATHER. - a collaborative outing-planning app</span>

          <span className="system-label">SPECIALTY</span>
          <span className="system-value">BUILDING THINGS</span>
        </div>

        <div className="system-panel-footer">
          PORTFOLIO v1.0
        </div>
      </div>

      <div className="side-sparkles" aria-hidden="true">
        <span className="side-sparkle sparkle-one">✦</span>
        <span className="side-sparkle sparkle-two">✧</span>
        <span className="side-sparkle sparkle-three">✦</span>
        <span className="side-sparkle sparkle-four">·</span>
        <span className="side-sparkle sparkle-five">✧</span>
        <span className="side-sparkle sparkle-six">·</span>
      </div>
    </aside>
  )
}
