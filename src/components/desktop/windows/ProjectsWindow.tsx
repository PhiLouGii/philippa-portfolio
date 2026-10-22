
import {
  ArrowUpRight,
  Music2,
  Layers3,
  Database,
} from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import PortfolioWindow from './PortfolioWindow'

type ProjectsWindowProps = {
  onClose: () => void
}

const projects = [
  {
    name: 'Now Playing',
    category: 'WORK IN PROGRESS · 2026',
    description:
      'A music recognition game where players identify songs as quickly as possible. Features daily challenges, quick play, and custom game modes.',
    technologies: ['React', 'TypeScript', 'Firebase'],
    github: 'https://github.com/PhiLouGii/now-playing',
    icon: Music2,
    className: 'music-project',
  },
  {
    name: 'Grandma Mode',
    category: 'HACKATHON · 2026',
    description:
      'An approachable interface concept exploring how technology can be made easier and friendlier to use.',
    technologies: ['HTML', 'TypeScript', 'CSS'],
    github: 'https://github.com/PhiLouGii/Gemini-Live-Agent-Challenge',
    live: 'https://grandma-mode.netlify.app',
    image: '/images/grandma-mode.png',
    icon: Layers3,
    className: 'grandma-project',
  },
  {
    name: 'Junk & Gems Lesotho',
    category: 'CAPSTONE · 2025',
    description:
      'A digital platform concept focused on giving pre-loved items another life through reuse, discovery, and exchange.',
    technologies: ['Flutter', 'React', 'Node.js', 'PostgreSQL'],
    github: 'https://github.com/PhiLouGii/junk_and_gems_capstone',
    live: 'https://junk-and-gems-web.vercel.app',
    image: '/images/junk-and-gems.png',
    icon: Database,
    className: 'gems-project',
  },
]

export default function ProjectsWindow({ onClose }: ProjectsWindowProps) {
  return (
    <PortfolioWindow
      title="My Projects"
      onClose={onClose}
      className="projects-window"
    >
      <div className="projects-window-intro">
        <p className="section-kicker">02 / SELECTED WORK</p>
        <h2>Things I’ve been building.</h2>
        <p>
          A collection of software, experiments, and interactive ideas.
        </p>
      </div>

      <div className="projects-window-list">
        {projects.map((project) => {
          const Icon = project.icon

          return (
            <article
              className={`projects-window-card ${project.className}`}
              key={project.name}
            >
              {project.image && (
                <div className="projects-window-preview">
                  <img src={project.image} alt={`${project.name} preview`} />
                </div>
              )}

              <div className="projects-window-card-body">
                <div className="projects-window-card-heading">
                  <div className="projects-window-icon">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <span className="project-year">{project.category}</span>
                </div>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <SiGithub size={15} />
                    GitHub
                    <ArrowUpRight size={13} />
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live site
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </PortfolioWindow>
  )
}
