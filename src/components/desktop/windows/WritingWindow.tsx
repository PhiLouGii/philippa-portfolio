import { useState } from 'react'
import { BookOpen, Feather } from 'lucide-react'
import PortfolioWindow from './PortfolioWindow'

type WritingWindowProps = {
  onClose: () => void
}

const writingEntries = [
  {
    number: '01',
    title: 'Out of Bounds',
    genre: 'FICTION',
    image: '/images/out-of-bounds.jpg',
    excerpt:
      'At Calder University Anna Graham arrives ready to embrace a new chapter, holding tightly to her faith, her values, and the future she\'s always imagined for herself. The last thing she expects is to share a room with Jac Morgan, a bold unapologetic athlete and a habit of pushing Anna far beyond her comfort zone. A sapphic, enemies-to-lovers-esque slow burn, their rocky roomate dynamic gradually giving way to unexpected friendship, complicated feelings, and a journey of love, identity, and self-discovery.',
  },
  {
    number: '02',
    title: 'Beautiful Calamity',
    genre: 'FICTION',
    image: '/images/beautiful-calamity.jpg',
    excerpt:
      'On the night of her engagement party, Cassandra\'s world unravels in a series of small disasters - broken zippers, cold showers, and a crowd that makes her feel like an outsider. But when her fiance\'s ex-wife unexpecdetedly appears and a moment of comfort turns into a scandal, Cassandra\'s perfect evening collapses into chaos.',
  },
  {
    number: '03',
    title: 'Back to Black',
    genre: 'PUBLISHED NOVEL',
    image: '/images/back-to-black.jpg',
    excerpt:
      'A compelling drama that explores the journey of a young woman, Charlotte, who comes from a broken family and has built impenetrable trust walls around her heart. A gripping tale of one woman\'s journey through love, betrayal, and heartbreak as she strives to heal from the wounds of her past. It explores themes of resilience, vulnerability, and the complexities of trust in the face of emotional trauma.',
  },
]

export default function WritingWindow({ onClose }: WritingWindowProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const entry = writingEntries[activeIndex]

  function showPrevious() {
    setActiveIndex((current) =>
      (current - 1 + writingEntries.length) % writingEntries.length
    )
  }

  function showNext() {
    setActiveIndex((current) =>
      (current + 1) % writingEntries.length
    )
  }

  return (
    <PortfolioWindow
      title="The Writing Room"
      onClose={onClose}
      className="writing-window"
    >
      <div className="writing-interface">
        <header className="writing-window-intro">
          <div className="writing-window-icon">
            <BookOpen size={28} strokeWidth={1.4} />
          </div>

          <p className="section-kicker">BEYOND THE KEYBOARD</p>
          <h2>A world beyond code.</h2>

          <p className="writing-window-description">
            When I’m not building software or exploring new technologies,
            I enjoy immersing myself in literature and creative writing.
            Storytelling gives me another way to explore ideas, develop
            characters, and express creativity beyond code.
          </p>
        </header>

        <div className="writing-window-divider">
          <span>MY WRITING</span>
          <Feather size={15} />
        </div>

        <section className="writing-book-viewer" aria-live="polite">
          <div className="writing-viewer-topbar">
            <span>BOOKSHELF.EXE</span>
            <span>
              BOOK {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(writingEntries.length).padStart(2, '0')}
            </span>
          </div>

          <div className="writing-book-content">
            <div className="writing-book-cover">
              <img
                src={entry.image}
                alt={`${entry.title} book cover`}
              />
            </div>

            <div className="writing-book-details">
              <p className="writing-book-number">
                FILE / {entry.number}
              </p>

              <p className="writing-book-genre">{entry.genre}</p>

              <h3>{entry.title}</h3>

              <div className="writing-book-divider" />

              <span className="writing-book-label">SYNOPSIS</span>

              <p className="writing-book-excerpt">
                {entry.excerpt}
              </p>
            </div>
          </div>
        </section>

        <nav className="writing-carousel-controls" aria-label="Book carousel">
          <button type="button" onClick={showPrevious}>
            ← PREVIOUS
          </button>

          <div className="writing-carousel-indicators">
            {writingEntries.map((item, index) => (
              <button
                key={item.number}
                type="button"
                className={index === activeIndex ? 'active' : ''}
                aria-label={`Show ${item.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>

          <button type="button" onClick={showNext}>
            NEXT →
          </button>
        </nav>

        <p className="writing-navigation-hint">
          TURN THE PAGE TO EXPLORE
        </p>

        <p className="writing-window-footer">
          STORIES, THOUGHTS &amp; OTHER LITTLE WORLDS
        </p>
      </div>
    </PortfolioWindow>
  )
}