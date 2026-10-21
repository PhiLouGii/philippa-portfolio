
import {
  Gamepad2,
  FlaskConical,
  Lightbulb,
  ArrowUpRight,
  CircleDot,
} from 'lucide-react'
import PortfolioWindow from './PortfolioWindow'

type StudioWindowProps = {
  onClose: () => void
}

export default function StudioWindow({ onClose }: StudioWindowProps) {
  return (
    <PortfolioWindow
      title="Slicedbread Labs"
      onClose={onClose}
      className="studio-window"
    >
      <div className="studio-window-intro">
        <div className="studio-window-icon">
          <Gamepad2 size={34} strokeWidth={1.4} />
        </div>

        <div>
          <p className="section-kicker">INDEPENDENT CREATIVE STUDIO</p>
          <h2>Slicedbread Labs</h2>
          <p className="studio-window-tagline">
            Small worlds. Big ideas.
          </p>
        </div>
      </div>

      <div className="studio-window-status">
        <CircleDot size={14} />
        <span>EXPERIMENTING &amp; BUILDING</span>
      </div>

      <p className="studio-window-description">
        Slicedbread Labs is my personal space for exploring game development,
        interactive storytelling, and playful software. It’s where technical
        experiments meet creative ideas, and where small concepts can grow
        into something bigger.
      </p>

      <div className="studio-window-values">
        <article>
          <div className="studio-value-icon">
            <Gamepad2 size={21} />
          </div>
          <h3>Game development</h3>
          <p>
            Building playful experiences, experimenting with mechanics,
            and creating worlds worth exploring.
          </p>
        </article>

        <article>
          <div className="studio-value-icon">
            <FlaskConical size={21} />
          </div>
          <h3>Experiments</h3>
          <p>
            Prototyping ideas, testing new technologies, and learning by
            making things.
          </p>
        </article>

        <article>
          <div className="studio-value-icon">
            <Lightbulb size={21} />
          </div>
          <h3>Interactive stories</h3>
          <p>
            Exploring narrative, character-driven experiences, and the
            ways people interact with digital worlds.
          </p>
        </article>
      </div>

      <div className="studio-window-feature">
        <div className="studio-feature-heading">
          <span className="section-kicker">CURRENTLY EXPLORING</span>
          <ArrowUpRight size={17} />
        </div>

        <h3>Ideas in the workshop</h3>
        <p>
          From visual novels to experimental game concepts, the workshop is
          where unfinished ideas get room to breathe.
        </p>

        <div className="studio-feature-tags">
          <span>Game prototypes</span>
          <span>Visual novels</span>
          <span>Creative coding</span>
        </div>
      </div>

      <p className="studio-window-footer">
        MADE WITH CURIOSITY · SLICEDBREAD LABS
      </p>
    </PortfolioWindow>
  )
}
