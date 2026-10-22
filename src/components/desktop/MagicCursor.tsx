
import { useEffect, useState } from 'react'
import './MagicCursor.css'

type Sparkle = {
  id: number
  x: number
  y: number
  size: number
}

export default function MagicCursor() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 601px)',
    )

    const update = () => setEnabled(media.matches)
    update()
    media.addEventListener('change', update)

    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return

    let x = -100
    let y = -100
    let id = 0
    let lastSparkle = 0

    const move = (event: MouseEvent) => {
      x = event.clientX
      y = event.clientY

      document.documentElement.style.setProperty('--cursor-x', `${x}px`)
      document.documentElement.style.setProperty('--cursor-y', `${y}px`)

      const now = performance.now()
      if (now - lastSparkle < 85) return
      lastSparkle = now

      const sparkle: Sparkle = {
        id: ++id,
        x,
        y,
        size: Math.random() * 4 + 3,
      }

      const node = document.createElement('span')
      node.className = 'magic-cursor-sparkle'
      node.style.left = `${sparkle.x}px`
      node.style.top = `${sparkle.y}px`
      node.style.width = `${sparkle.size}px`
      node.style.height = `${sparkle.size}px`
      document.body.appendChild(node)

      window.setTimeout(() => node.remove(), 650)
    }

    const over = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const interactive = target.closest(
        'button, a, [role="button"], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )

      document.documentElement.classList.toggle(
        'magic-cursor-hover',
        Boolean(interactive),
      )
    }

    const leave = () => {
      document.documentElement.classList.remove('magic-cursor-hover')
    }

    document.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseleave', leave)

    return () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseleave', leave)
      document.documentElement.classList.remove('magic-cursor-hover')
      document.querySelectorAll('.magic-cursor-sparkle').forEach((node) => node.remove())
      document.documentElement.style.removeProperty('--cursor-x')
      document.documentElement.style.removeProperty('--cursor-y')
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className="magic-cursor" aria-hidden="true">
      <span className="magic-cursor-glow" />
      <span className="magic-cursor-core" />
    </div>
  )
}
