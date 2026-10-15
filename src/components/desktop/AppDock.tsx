
import {
  Folder,
  UserRound,
  Code2,
  FileText,
  Mail,
  Github,
  Linkedin,
} from 'lucide-react'

const dockApps = [
  { label: 'About Me', icon: UserRound },
  { label: 'Projects', icon: Code2 },
  { label: 'Skills', icon: Folder },
  { label: 'My CV', icon: FileText },
  { label: 'Contact', icon: Mail },
  { label: 'GitHub', icon: Github },
  { label: 'LinkedIn', icon: Linkedin },
]

type AppDockProps = {
  activeApp: string
  onOpen: (app: string) => void
}

export default function AppDock({ activeApp, onOpen }: AppDockProps) {
  return (
    <footer className="app-dock" aria-label="Application dock">
      {dockApps.map(({ label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          className={`dock-item ${activeApp === label ? 'dock-active' : ''}`}
          onClick={() => onOpen(label)}
          title={label}
          aria-label={`Open ${label}`}
        >
          <Icon size={23} strokeWidth={1.6} />
          <span className="dock-indicator" />
        </button>
      ))}
    </footer>
  )
}
