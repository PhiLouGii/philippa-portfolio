
import { BatteryFull, Search, Wifi } from 'lucide-react'

export default function MenuBar() {
  return (
    <header className="menu-bar">
      <div className="menu-left">
        <span className="apple-mark" aria-label="Apple-inspired menu">
          ◈
        </span>
        <strong className="menu-app-name">PHILIPPA.zip</strong>
        <nav className="menu-items" aria-label="Desktop menu">
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Special</span>
        </nav>
      </div>

      <div className="menu-right">
        <Search size={14} />
        <Wifi size={15} />
        <BatteryFull size={16} />
        <span className="menu-date">Thu, Oct 15</span>
      </div>
    </header>
  )
}
