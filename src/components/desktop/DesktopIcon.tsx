
import type { LucideIcon } from 'lucide-react'

type DesktopIconProps = {
  label: string
  icon: LucideIcon
  selected: boolean
  onClick: () => void
  onDoubleClick: () => void
}

export default function DesktopIcon({
  label,
  icon: Icon,
  selected,
  onClick,
  onDoubleClick,
}: DesktopIconProps) {
  return (
    <button
      type="button"
      className={`desktop-icon ${selected ? 'selected' : ''}`}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      aria-label={label}
    >
      <span className="desktop-icon-art">
        <Icon size={29} strokeWidth={1.5} />
      </span>
      <span className="desktop-icon-label">{label}</span>
    </button>
  )
}
