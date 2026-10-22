
type RoomSceneProps = {
  onOpen: (label: string, target: string) => void
}

const hotspots = [
  { label: 'About me', target: 'about', className: 'hotspot-about', ariaLabel: 'Explore About Me' },
  { label: 'My projects', target: 'projects', className: 'hotspot-projects', ariaLabel: 'Explore my projects' },
  { label: 'Slicedbread Labs', target: 'slicedbread-labs', className: 'hotspot-studio', ariaLabel: 'Explore Slicedbread Labs' },
  { label: 'Technical toolkit', target: 'skills', className: 'hotspot-toolkit', ariaLabel: 'Explore my technical toolkit' },
  { label: 'My CV', target: 'cv', className: 'hotspot-cv', ariaLabel: 'View my CV' },
  { label: 'Writing', target: 'writing', className: 'hotspot-writing', ariaLabel: 'Explore my writing' },
  { label: 'Get in touch', target: 'contact', className: 'hotspot-contact', ariaLabel: 'Get in touch' },
  { label: 'Find me online', target: 'online', className: 'hotspot-online', ariaLabel: 'Find me online' },
]

export default function RoomScene({ onOpen }: RoomSceneProps) {
  return (
    <section
      className="room-landing"
      id="home"
      aria-label="Explore my portfolio"
    >
      
<div className="room-scene">
  <img
    src="/images/portfolio-room.png"
    alt="Philippa's cozy bedroom to showcase her corner of the internet."
    className="room-background"
  />

  {hotspots.map((hotspot) => (
    <button
      key={hotspot.className}
      type="button"
      className={`room-hotspot ${hotspot.className}`}
      onClick={() => onOpen(hotspot.label, hotspot.target)}
      aria-label={hotspot.ariaLabel}
    >
      {hotspot.label}
    </button>
  ))}
  
<div className="room-instruction">
  <span className="instruction-indicator" />
  <span>CLICK AN OBJECT TO EXPLORE</span>
</div>

<div className="room-roles" aria-label="Software developer, writer, artist">
  <span>&gt; SOFTWARE DEVELOPER</span>
  <span>WRITER</span>
  <span>ARTIST</span>
</div>

</div>

    </section>
  )
}
