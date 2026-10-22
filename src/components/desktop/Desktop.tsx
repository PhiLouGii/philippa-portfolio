
import { useState } from 'react'
import RoomScene from './RoomScene'

import AboutWindow from './windows/AboutWindow'
import ProjectsWindow from './windows/ProjectsWindow'
import StudioWindow from './windows/StudioWindow'
import ToolkitWindow from './windows/ToolkitWindow'
import CVWindow from './windows/CVWindow'
import WritingWindow from './windows/WritingWindow'
import OnlineWindow from './windows/OnlineWindow'
import ContactWindow from './windows/ContactWindow'

import './Desktop.css'

export default function Desktop() {
  const [activeWindow, setActiveWindow] = useState<string | null>(null)

  function openSection(_label: string, target: string) {
    const supportedWindows = [
      'about',
      'projects',
      'slicedbread-labs',
      'skills',
      'cv',
      'writing',
      'online',
      'contact',
    ]

    if (supportedWindows.includes(target)) {
      setActiveWindow(target)
    }
  }

  function closeWindow() {
    setActiveWindow(null)
  }

  return (
    <main className="portfolio-desktop">
      <RoomScene onOpen={openSection} />

      <div className="room-instruction">
        <span className="instruction-indicator" />
        <span>CLICK AN OBJECT TO EXPLORE</span>
      </div>

      <div className="room-roles" aria-label="Software developer, writer, artist">
        <span>&gt; SOFTWARE DEVELOPER</span>
        <span>WRITER</span>
        <span>ARTIST</span>
      </div>

      {activeWindow === 'about' && (
        <AboutWindow onClose={closeWindow} />
      )}

      {activeWindow === 'projects' && (
        <ProjectsWindow onClose={closeWindow} />
      )}

      {activeWindow === 'slicedbread-labs' && (
        <StudioWindow onClose={closeWindow} />
      )}

      {activeWindow === 'skills' && (
        <ToolkitWindow onClose={closeWindow} />
      )}

      {activeWindow === 'cv' && (
        <CVWindow onClose={closeWindow} />
      )}

      {activeWindow === 'writing' && (
        <WritingWindow onClose={closeWindow} />
      )}

      {activeWindow === 'online' && (
        <OnlineWindow onClose={closeWindow} />
      )}

      {activeWindow === 'contact' && (
        <ContactWindow onClose={closeWindow} />
      )}
    </main>
  )
}
