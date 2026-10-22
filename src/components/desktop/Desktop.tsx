
import { useState } from 'react'
import {
  Folder,
  UserRound,
  Code2,
  FileText,
  Mail,
  Code,
  Globe,
  ArrowUpRight,
  Gamepad2,
  Music2,
  Layers3,
  Database,
  Network,
  BookOpen,
} from 'lucide-react'
import {
  SiTypescript,
  SiJavascript,
  SiDart,
  SiReact,
  SiHtml5,
  SiCss,
  SiFlutter,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiFirebase,
  SiGit,
  SiGithub,
  SiCloudinary,
  SiPython,
  SiUnity,
  SiFigma,
  SiMongodb,
  SiItchdotio,
} from 'react-icons/si'

import RoomScene from './RoomScene'
import AboutWindow from './windows/AboutWindow'
import ProjectsWindow from './windows/ProjectsWindow'
import StudioWindow from './windows/StudioWindow'
import ToolkitWindow from './windows/ToolkitWindow'
import CVWindow from './windows/CVWindow'
import WritingWindow from './windows/WritingWindow'
import OnlineWindow from './windows/OnlineWindow'
import ContactWindow from './windows/ContactWindow'
import MenuBar from './MenuBar'
import AppDock from './AppDock'

type Shortcut = {
  label: string
  icon: typeof UserRound
  target: string
}

const shortcuts: Shortcut[] = [
  { label: 'About Me', icon: UserRound, target: 'about' },
  { label: 'Slicedbread Labs', icon: Gamepad2, target: 'slicedbread-labs' },
  { label: 'Projects', icon: Code2, target: 'projects' },
  { label: 'Skills', icon: Folder, target: 'skills' },
  { label: 'My CV', icon: FileText, target: 'cv' },
  { label: 'Contact', icon: Mail, target: 'contact' },
  { label: 'GitHub', icon: Code, target: 'socials' },
  { label: 'Socials', icon: Globe, target: 'socials' },
]

function scrollToSection(target: string) {
  document.getElementById(target)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

export default function Desktop() {
  const [activeWindow, setActiveWindow] = useState<string | null>(null)
  const [selectedIcon, setSelectedIcon] = useState<string>('')

  function openSection(label: string, target: string) {
  setSelectedIcon(label)

  if (
  target === 'about' ||
  target === 'projects' ||
  target === 'slicedbread-labs' ||
  target === 'skills' ||
  target === 'cv' ||
  target === 'writing' ||
  target === 'online' ||
  target === 'contact'
) {
  setActiveWindow(target)
  return
}

  scrollToSection(target)
}

  function handleDockOpen(label: string) {
    const shortcut = shortcuts.find((item) => item.label === label)

    if (shortcut) {
      openSection(shortcut.label, shortcut.target)
      return
    }

    if (label.toLowerCase().includes('linkedin')) {
      openSection('LinkedIn', 'socials')
    }
  }

  return (
    <div className="desktop">
      <MenuBar />

      <div className="desktop-layout">
        <aside className="desktop-sidebar">
          <div className="sidebar-profile">
            <img
              src="/images/philippa-logo.jpg"
              alt="Philippa's logo"
              className="sidebar-logo"
            />

            <div className="sidebar-profile-text">
              <h1>Philippa</h1>
              <p>Developer &amp; Game Creator</p>
            </div>
          </div>

          <div className="sidebar-divider" />

          <p className="sidebar-heading">FAVOURITES</p>

          <nav className="sidebar-shortcuts" aria-label="Portfolio sections">
            {shortcuts.map(({ label, icon: Icon, target }) => (
              <button
                type="button"
                key={label}
                className={`sidebar-shortcut ${
                  selectedIcon === label ? 'selected' : ''
                }`}
                onClick={() => openSection(label, target)}
              >
                <Icon size={16} strokeWidth={1.8} />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <div className="sidebar-note">
            <span className="sidebar-status-dot" />
            <span>Currently building things</span>
          </div>
        </aside>

        <main className="desktop-main">
          <div className="desktop-main-inner">
            <RoomScene onOpen={openSection} />

            {activeWindow === 'about' && (
              <AboutWindow onClose={() => setActiveWindow(null)} />
            )}
            {activeWindow === 'projects' && (
              <ProjectsWindow onClose={() => setActiveWindow(null)} />
            )}
            {activeWindow === 'slicedbread-labs' && (
              <StudioWindow onClose={() => setActiveWindow(null)} />
            )}
            {activeWindow === 'skills' && (
              <ToolkitWindow onClose={() => setActiveWindow(null)} />
            )}
            {activeWindow === 'cv' && (
              <CVWindow onClose={() => setActiveWindow(null)} />
            )}
            {activeWindow === 'writing' && (
              <WritingWindow onClose={() => setActiveWindow(null)} />
            )}
            {activeWindow === 'online' && (
              <OnlineWindow onClose={() => setActiveWindow(null)} />
            )}
            {activeWindow === 'contact' && (
              <ContactWindow onClose={() => setActiveWindow(null)} />
            )}

            <section className="portfolio-section studio-section" id="slicedbread-labs">
              <div className="section-heading">
                <div>
                  <p className="section-kicker">01 / INDEPENDENT STUDIO</p>
                  <h2>Slicedbread Labs</h2>
                </div>
                <Gamepad2 size={28} strokeWidth={1.5} />
              </div>

              <div className="studio-panel">
                <div className="studio-icon">
                  <Gamepad2 size={42} strokeWidth={1.3} />
                </div>

                <div className="studio-copy">
                  <span className="studio-status">
                    <span className="sidebar-status-dot" />
                    IN DEVELOPMENT
                  </span>

                  <h3>Small worlds. Big ideas.</h3>

                  <p>
                    Slicedbread Labs is my independent space for experimenting
                    with games, playful software, and interactive experiences.
                    It’s where I bring technical ideas and creative concepts
                    together.
                  </p>

                  <p>
                    From narrative-driven games to unusual little prototypes,
                    this is where new ideas get room to grow.
                  </p>
                </div>
              </div>
            </section>

            <section className="portfolio-section projects-section" id="projects">
              <div className="section-heading">
                <div>
                  <p className="section-kicker">02 / SELECTED WORK</p>
                  <h2>Projects</h2>
                </div>
                <Code2 size={28} strokeWidth={1.5} />
              </div>

              <div className="projects-grid">
                <article className="project-card">
                  <div className="project-card-top">
                    <div className="project-icon music-project-icon">
                      <Music2 size={24} />
                    </div>
                    <span className="project-year">WIP · 2026</span>
                  </div>

                  <h3>Now Playing</h3>

                  <p>
                    A music recognition game inspired by the thrill of
                    identifying a song in seconds. Includes quick play,
                    daily challenges, and custom game modes.
                  </p>

                  <div className="project-tags">
                    <span>React</span>
                    <span>TypeScript</span>
                    <span>Firebase</span>
                  </div>

                  <div className="project-links">
                    <a
                      href="https://github.com/PhiLouGii/now-playing"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <SiGithub size={15} />
                      GitHub
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </article>

                <article className="project-card">
                  <div className="project-preview">
                    <img
                      src="/images/grandma-mode.png"
                      alt="Grandma Mode application preview"
                    />
                  </div>

                  <div className="project-card-top">
                    <div className="project-icon">
                      <Layers3 size={24} />
                    </div>
                    <span className="project-year">HACKATHON · 2026</span>
                  </div>

                  <h3>Grandma Mode</h3>

                  <p>
                    An approachable interface concept created during a
                    hackathon, exploring how technology can be made easier
                    and friendlier to use.
                  </p>

                  <div className="project-tags">
                    <span>HTML</span>
                    <span>TypeScript</span>
                    <span>CSS</span>
                  </div>

                  <div className="project-links">
                    <a
                      href="https://github.com/PhiLouGii/Gemini-Live-Agent-Challenge"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <SiGithub size={15} />
                      GitHub
                      <ArrowUpRight size={13} />
                    </a>

                    <a
                      href="https://grandma-mode.netlify.app"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live site
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </article>

                <article className="project-card">
                  <div className="project-card-top">
                    <div className="project-icon gems-project-icon">
                      <Database size={24} />
                    </div>
                    <span className="project-year">CAPSTONE · 2025</span>
                  </div>

                  <h3>Junk &amp; Gems Lesotho</h3>

                  <p>
                    A capstone project exploring a digital platform for
                    giving pre-loved items another life through reuse,
                    discovery, and exchange.
                  </p>

                  <div className="project-tags">
                    <span>Flutter</span>
                    <span>React</span>
                    <span>Node.js</span>
                    <span>PostgreSQL</span>
                  </div>

                  <div className="project-links">
                    <a
                      href="https://github.com/PhiLouGii/junk_and_gems_capstone"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <SiGithub size={15} />
                      GitHub
                      <ArrowUpRight size={13} />
                    </a>

                    <a
                      href="https://junk-and-gems-web.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live site
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </article>
              </div>
            </section>

            <section className="portfolio-section skills-section" id="skills">
              <div className="section-heading">
                <div>
                  <p className="section-kicker">03 / WHAT I WORK WITH</p>
                  <h2>Technical toolkit</h2>
                </div>
                <Code2 size={28} strokeWidth={1.5} />
              </div>

              <div className="toolkit-grid">
                <article className="toolkit-card">
                  <div className="toolkit-card-heading">
                    <Code2 size={18} />
                    <h3>Languages</h3>
                  </div>

                  <div className="toolkit-items">
                    <span><SiTypescript /> TypeScript</span>
                    <span><SiJavascript /> JavaScript</span>
                    <span><SiDart /> Dart</span>
                    <span><SiPython /> Python</span>
                  </div>
                </article>

                <article className="toolkit-card">
                  <div className="toolkit-card-heading">
                    <Layers3 size={18} />
                    <h3>Frontend &amp; mobile</h3>
                  </div>

                  <div className="toolkit-items">
                    <span><SiReact /> React</span>
                    <span><SiHtml5 /> HTML5</span>
                    <span><SiCss /> CSS</span>
                    <span><SiFlutter /> Flutter</span>
                  </div>
                </article>

                <article className="toolkit-card">
                  <div className="toolkit-card-heading">
                    <Database size={18} />
                    <h3>Backend &amp; data</h3>
                  </div>

                  <div className="toolkit-items">
                    <span><SiNodedotjs /> Node.js</span>
                    <span><SiExpress /> Express</span>
                    <span><SiPostgresql /> PostgreSQL</span>
                    <span><SiFirebase /> Firebase</span>
                    <span><SiMongodb /> MongoDB</span>
                    <span><SiCloudinary /> Cloudinary</span>
                  </div>
                </article>

                <article className="toolkit-card">
                  <div className="toolkit-card-heading">
                    <Network size={18} />
                    <h3>Tools &amp; platforms</h3>
                  </div>

                  <div className="toolkit-items">
                    <span><SiGit /> Git</span>
                    <span><SiGithub /> GitHub</span>
                    <span><SiUnity /> Unity</span>
                    <span><SiFigma /> Figma</span>
                    <span><SiItchdotio /> itch.io</span>
                  </div>
                </article>
              </div>
            </section>

            <section className="portfolio-section cv-section" id="cv">
              <div className="section-heading">
                <div>
                  <p className="section-kicker">04 / EXPERIENCE &amp; EDUCATION</p>
                  <h2>Curriculum vitae</h2>
                </div>
                <FileText size={28} strokeWidth={1.5} />
              </div>

              <div className="cv-panel">
                <div className="cv-panel-icon">
                  <FileText size={30} strokeWidth={1.4} />
                </div>

                <div>
                  <h3>Want the full picture?</h3>
                  <p>
                    My CV brings together my education, technical experience,
                    projects, and professional background.
                  </p>
                  <span className="cv-note">
                    CV PDF COMING SOON
                  </span>
                </div>
              </div>
            </section>

            <section className="portfolio-section contact-section" id="contact">
              <div className="section-heading">
                <div>
                  <p className="section-kicker">05 / SAY HELLO</p>
                  <h2>Get in touch</h2>
                </div>
                <Mail size={28} strokeWidth={1.5} />
              </div>

              <div className="contact-panel">
                <div className="contact-copy">
                  <h3>Have an idea in mind?</h3>
                  <p>
                    I’m interested in creative projects, software development,
                    game development, and opportunities to build something
                    meaningful together.
                  </p>
                </div>

                <a
                  className="contact-link"
                  href="mailto:"
                  aria-label="Email Philippa"
                >
                  <Mail size={17} />
                  Get in touch
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </section>

            <section className="portfolio-section socials-section" id="socials">
              <div className="section-heading">
                <div>
                  <p className="section-kicker">06 / AROUND THE INTERNET</p>
                  <h2>Find me online</h2>
                </div>
                <Globe size={28} strokeWidth={1.5} />
              </div>

              <div className="social-links">
                <a
                  href="https://github.com/PhiLouGii"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <SiGithub size={23} />
                </a>

                <a
                  href="https://www.linkedin.com/in/philippa-giibwa-38886824a"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <span className="linkedin-lettermark">in</span>
                </a>

                <a
                  href="#"
                  aria-label="itch.io"
                  title="itch.io"
                  onClick={(event) => event.preventDefault()}
                >
                  <SiItchdotio size={23} />
                </a>

                <a
                  href="#"
                  aria-label="Writing"
                  title="Writing"
                  onClick={(event) => event.preventDefault()}
                >
                  <BookOpen size={23} />
                </a>
              </div>
            </section>

            <footer className="desktop-footer">
              <span>© {new Date().getFullYear()} Philippa</span>
              <span>Designed with curiosity and a little nostalgia.</span>
            </footer>
          </div>
        </main>
      </div>

      <AppDock
        activeApp={selectedIcon}
        onOpen={handleDockOpen}
      />
    </div>
  )
}
