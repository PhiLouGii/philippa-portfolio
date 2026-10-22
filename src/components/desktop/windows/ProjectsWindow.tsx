import { useState } from 'react'
import PortfolioWindow from './PortfolioWindow'

type ProjectsWindowProps = {
  onClose: () => void
}

const projects = [
  {
    name: 'Now Playing',
    category: 'PERSONAL PROJECT · 2026',
    status: 'WORK IN PROGRESS',
    description:
      'A music recognition game where players identify songs as quickly as possible. Features daily challenges, quick play, and custom game modes.',
    technologies: ['React', 'TypeScript', 'Firebase'],
    github: 'https://github.com/PhiLouGii/now-playing',
  },
  {
    name: 'Grandma Mode',
    category: 'HACKATHON · 2026',
    status: 'COMPLETED',
    description:
      'An approachable interface concept exploring how technology can be made easier and friendlier to use.',
    technologies: ['HTML', 'TypeScript', 'CSS'],
    github: 'https://github.com/PhiLouGii/Gemini-Live-Agent-Challenge',
    live: 'https://grandma-mode.netlify.app',
    image: '/images/grandma-mode.png',
  },
  {
    name: 'Junk & Gems Lesotho',
    category: 'CAPSTONE PROJECT · 2025',
    status: 'COMPLETED',
    description:
      'A digital platform focused on giving pre-loved items another life through reuse, discovery, and exchange.',
    technologies: ['Flutter', 'React', 'Node.js', 'PostgreSQL'],
    github: 'https://github.com/PhiLouGii/junk_and_gems_capstone',
    live: 'https://junk-and-gems-web.vercel.app',
    image: '/images/junk-and-gems.png',
  },
]

export default function ProjectsWindow({
  onClose,
}: ProjectsWindowProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const project = projects[activeIndex]

  function showPrevious() {
    setActiveIndex((current) =>
      (current - 1 + projects.length) % projects.length,
    )
  }

  function showNext() {
    setActiveIndex((current) =>
      (current + 1) % projects.length,
    )
  }

  return (
    <PortfolioWindow
      title="My Projects"
      onClose={onClose}
      className="projects-window"
    >
      <section className="projects-interface">
        <header className="projects-window-intro">
          <p className="projects-kicker">DIRECTORY / SELECTED WORK</p>
          <h2>Things I've been building.</h2>
          <p>
            Software, experiments, and ideas brought to life.
          </p>
        </header>

        <div
          className="project-display"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="project-display-topbar">
            <span>PROJECT_VIEWER.EXE</span>
            <span>
              FILE {String(activeIndex + 1).padStart(2, '0')} OF{' '}
              {String(projects.length).padStart(2, '0')}
            </span>
          </div>

          {project.status === 'WORK IN PROGRESS' && (
            <div className="project-status-banner">
              <span className="project-status-dot" />
              WORK IN PROGRESS
            </div>
          )}

          {project.image && (
            <div className="project-image">
              <img src={project.image} alt={`${project.name} project preview`} />
            </div>
          )}

          <div className="project-details">
            <p className="project-category">{project.category}</p>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-tech-section">
              <span className="project-field-label">BUILT WITH</span>
              <div className="project-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>

            <div className="project-links">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                [ VIEW SOURCE CODE ↗ ]
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  [ OPEN LIVE PROJECT ↗ ]
                </a>
              )}
            </div>
          </div>
        </div>

        <nav className="project-carousel-controls" aria-label="Project carousel">
          <button type="button" onClick={showPrevious}>
            ← PREVIOUS
          </button>

          <div className="project-carousel-indicators" aria-label="Choose a project">
            {projects.map((item, index) => (
              <button
                key={item.name}
                type="button"
                className={index === activeIndex ? 'active' : ''}
                aria-label={`Show ${item.name}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>

          <button type="button" onClick={showNext}>
            NEXT →
          </button>
        </nav>

        <p className="project-navigation-hint">
          SELECT A FILE TO EXPLORE
        </p>
      </section>
    </PortfolioWindow>
  )
}
