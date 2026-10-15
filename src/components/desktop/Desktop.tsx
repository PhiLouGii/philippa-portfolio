
import { useState } from 'react'
import {
  Folder,
  UserRound,
  Code2,
  FileText,
  Mail,
  Github,
  Linkedin,
  Monitor,
} from 'lucide-react'

import MenuBar from './MenuBar'
import DesktopIcon from './DesktopIcon'
import AppDock from './AppDock'

const shortcuts = [
  { label: 'About Me', icon: UserRound },
  { label: 'Projects', icon: Code2 },
  { label: 'Skills', icon: Folder },
  { label: 'My CV', icon: FileText },
  { label: 'Contact', icon: Mail },
  { label: 'GitHub', icon: Github },
  { label: 'Socials', icon: Linkedin },
]

export default function Desktop() {
  const [selectedIcon, setSelectedIcon] = useState('')
  const [activeApp, setActiveApp] = useState('')

  function openApp(app: string) {
    setActiveApp(app)
    setSelectedIcon(app)
  }

  return (
    <main className="mac-desktop">
      <MenuBar />

      <section className="desktop-workspace">
        <div className="desktop-heading">
          <span className="desktop-eyebrow">PORTFOLIO OS · VERSION 1.0</span>
          <h1>Welcome to my little corner of the internet.</h1>
          <p>
            Software engineer, creative thinker, and aspiring game developer.
          </p>
        </div>

        <div className="desktop-shortcuts" aria-label="Desktop shortcuts">
          {shortcuts.map(({ label, icon }) => (
            <DesktopIcon
              key={label}
              label={label}
              icon={icon}
              selected={selectedIcon === label}
              onClick={() => setSelectedIcon(label)}
              onDoubleClick={() => openApp(label)}
            />
          ))}
        </div>

        <section className="welcome-window" aria-label="Welcome window">
          <div className="window-titlebar">
            <div className="window-controls" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="window-title">Welcome.txt</span>
            <span className="window-title-spacer" />
          </div>

          <div className="welcome-content">
            <div className="welcome-computer-icon">
              <Monitor size={34} strokeWidth={1.4} />
            </div>
            <div>
              <span className="welcome-kicker">HELLO, WORLD!</span>
              <h2>Thanks for stopping by.</h2>
              <p>
                This is my digital desktop: a place to explore my work,
                discover what I’m learning, and get to know me.
              </p>
              <button
                className="classic-button"
                type="button"
                onClick={() => openApp('About Me')}
              >
                Open About Me
              </button>
            </div>
          </div>

          <div className="window-statusbar">
            <span>1 item selected area</span>
            <span>Ready</span>
          </div>
        </section>

        <div className="desktop-note">
          <span className="note-dot" />
          Tip: double-click a desktop icon to open it.
        </div>
      </section>

      <AppDock activeApp={activeApp} onOpen={openApp} />

      {activeApp && (
        <div className="selection-toast" role="status">
          <Folder size={16} />
          <span>
            <strong>{activeApp}</strong> selected — window content coming soon.
          </span>
          <button
            type="button"
            onClick={() => setActiveApp('')}
            aria-label="Dismiss message"
          >
            ×
          </button>
        </div>
      )}
    </main>
  )
}
