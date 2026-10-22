
import {
  BookOpen,
  Feather,
  ArrowUpRight,
  Clock3,
} from 'lucide-react'
import PortfolioWindow from './PortfolioWindow'

type WritingWindowProps = {
  onClose: () => void
}

const writingEntries = [
  {
    number: '01',
    title: 'The Things We Leave Unsaid',
    genre: 'LITERARY FICTION',
    readingTime: '1 min read',
    excerpt:
      'Some silences are inherited. They settle into the spaces between family conversations, passed down so quietly that no one remembers who first decided the truth was better left untouched.',
  },
  {
    number: '02',
    title: 'A Map of Almost',
    genre: 'CONTEMPORARY FICTION',
    readingTime: '1 min read',
    excerpt:
      'We had a talent for almost. Almost honest, almost brave, almost something worth writing home about. Looking back, I think we were both waiting for the other person to become a little less afraid.',
  },
  {
    number: '03',
    title: 'On Becoming',
    genre: 'REFLECTIVE PROSE',
    readingTime: '1 min read',
    excerpt:
      'There is a version of yourself you meet only in retrospect. She is quieter than you expected, kinder than you remember, and somehow already knew that becoming was never meant to be a straight line.',
  },
]

export default function WritingWindow({ onClose }: WritingWindowProps) {
  return (
    <PortfolioWindow
      title="The Writing Room"
      onClose={onClose}
      className="writing-window"
    >
      <div className="writing-window-intro">
        <div className="writing-window-icon">
          <BookOpen size={30} strokeWidth={1.4} />
        </div>

        <p className="section-kicker">BEYOND THE KEYBOARD</p>
        <h2>A world beyond code.</h2>

        <p className="writing-window-description">
          When I’m not building software or exploring new technologies,
          I enjoy immersing myself in literature and creative writing.
          Storytelling gives me another way to explore ideas, develop
          characters, and express creativity beyond code.
        </p>
      </div>

      <div className="writing-window-divider">
        <span>SELECTED EXCERPTS</span>
        <Feather size={15} />
      </div>

      <div className="writing-entries">
        {writingEntries.map((entry) => (
          <article className="writing-entry" key={entry.number}>
            <div className="writing-entry-top">
              <span className="writing-entry-number">{entry.number}</span>
              <span className="writing-entry-genre">{entry.genre}</span>
            </div>

            <h3>{entry.title}</h3>

            <p className="writing-entry-excerpt">
              “{entry.excerpt}”
            </p>

            <div className="writing-entry-footer">
              <span>
                <Clock3 size={12} />
                {entry.readingTime}
              </span>
              <span className="writing-entry-preview">PREVIEW</span>
            </div>
          </article>
        ))}
      </div>

      <div className="writing-window-cta">
        <div>
          <h3>There’s more to the story.</h3>
          <p>
            The writing corner is taking shape. More stories and longer
            reads will find their home here soon.
          </p>
        </div>

        <a
          href="#"
          className="writing-blog-link"
          aria-disabled="true"
          onClick={(event) => event.preventDefault()}
        >
          Blog coming soon
          <ArrowUpRight size={15} />
        </a>
      </div>

      <p className="writing-window-footer">
        STORIES, THOUGHTS &amp; OTHER LITTLE WORLDS
      </p>
    </PortfolioWindow>
  )
}
