import { ArrowUpRight, Gamepad2 } from 'lucide-react'
import PortfolioWindow from './PortfolioWindow'

type StudioWindowProps = {
  onClose: () => void
}

const studioGames = [
  {
    number: '01',
    name: 'Scenes: High School Days',
    type: 'VISUAL NOVEL · LIFE SIMULATION',
    description:
      'A high school life-simulation game about navigating classes, friendships, relationships, and the everyday choices that shape your story.',
    status: 'IN DEVELOPMENT',
  },
  {
    number: '02',
    name: 'The Archives',
    type: 'MYSTERY · DETECTIVE',
    description:
      'A cozy mystery and detective game about gathering clues and evidence to discover information.',
    status: 'IN DEVELOPMENT',
  },
]

export default function StudioWindow({ onClose }: StudioWindowProps) {
  return (
    <PortfolioWindow
      title="SlicedBread Labs"
      onClose={onClose}
      className="studio-window"
    >
      <div className="studio-profile">
        <header className="studio-hero">
          <p className="studio-eyebrow">
            INDEPENDENT GAME STUDIO <span> / EST. 2026</span>
          </p>

          <div className="studio-brand">
            <div className="studio-logo-frame">
              <img
                src="/images/slicedbread-labs-logo.png"
                alt="SlicedBread Labs logo"
              />
            </div>

            <div className="studio-brand-copy">
              <h2>SlicedBread Labs</h2>
              <p className="studio-founder-title">
                CREATIVE DIRECTOR &amp; FOUNDER
              </p>
            </div>
          </div>

          <p className="studio-tagline">
            Small worlds. Big ideas.
          </p>

          <p className="studio-description">
            An independent game studio creating imaginative games,
            interactive experiences, and worlds worth getting lost in.
          </p>

          <div className="studio-ownership-note">
            <span className="studio-live-dot" />
            <span>INDEPENDENTLY CONCEIVED &amp; IN DEVELOPMENT</span>
          </div>

          <button
            type="button"
            className="studio-visit-button"
            disabled
            title="The studio website is coming soon"
          >
            CHECK IT OUT
            <ArrowUpRight size={16} />
            <span className="studio-button-note">COMING SOON</span>
          </button>
        </header>

        <section className="studio-productions">
          <div className="studio-section-heading">
            <div>
              <p className="studio-eyebrow">THE WORKSHOP</p>
              <h3>Original productions</h3>
            </div>
            <span className="studio-game-count">02 PROJECTS</span>
          </div>

          <div className="studio-game-list">
            {studioGames.map((game) => (
              <article className="studio-game" key={game.number}>
                <span className="studio-game-number">{game.number}</span>

                <div className="studio-game-copy">
                  <p className="studio-game-type">{game.type}</p>
                  <h4>{game.name}</h4>
                  <p className="studio-game-description">
                    {game.description}
                  </p>
                  <span className="studio-game-status">
                    {game.status}
                  </span>
                </div>

                <Gamepad2
                  className="studio-game-mark"
                  size={22}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </article>
            ))}
          </div>
        </section>

        <footer className="studio-footer">
          <span>SLICEDBREAD LABS</span>
          <span>BUILT FROM AN IDEA.</span>
        </footer>
      </div>
    </PortfolioWindow>
  )
}
