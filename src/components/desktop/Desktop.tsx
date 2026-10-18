
import { useEffect, useState } from 'react'
import {
  Folder,
  UserRound,
  Code2,
  FileText,
  Mail,
  Code,
  Globe,
  Monitor,
  ArrowDownRight,
  ArrowUpRight,
  GraduationCap,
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


import MenuBar from './MenuBar'
import AppDock from './AppDock'

const shortcuts = [
  { label: 'About Me', icon: UserRound, target: 'about' },
  { label: 'Slicedbread Labs', icon: Gamepad2, target: 'slicedbread-labs' },
  { label: 'Projects', icon: Code2, target: 'projects' },
  { label: 'Skills', icon: Folder, target: 'skills' },
  { label: 'My CV', icon: FileText, target: 'cv' },
  { label: 'Contact', icon: Mail, target: 'contact' },
  { label: 'GitHub', icon: Code, target: 'socials' },
  { label: 'Socials', icon: Globe, target: 'socials' },
]

const terminalPhrases = [
  "a developer with a writer's mind",
  'git commit -m"philippa works hard"',
  'hello world, meet philippa',
  'works on philippa\'s machine',
  'philippa coded this at 3AM and it still works',
  'always learning something new',
]

function AnimatedTerminal() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const phrase = terminalPhrases[phraseIndex]
    const isPhraseComplete = displayedText === phrase
    const isTextEmpty = displayedText === ''

    let delay = isDeleting ? 28 : 65

    if (!isDeleting && isPhraseComplete) {
      delay = 1800
    } else if (isDeleting && isTextEmpty) {
      delay = 350
    }

    const timeout = window.setTimeout(() => {
      if (!isDeleting && isPhraseComplete) {
        setIsDeleting(true)
      } else if (isDeleting && isTextEmpty) {
        setIsDeleting(false)
        setPhraseIndex(
          (current) => (current + 1) % terminalPhrases.length,
        )
      } else {
        setDisplayedText(
          phrase.slice(
            0,
            displayedText.length + (isDeleting ? -1 : 1),
          ),
        )
      }
    }, delay)

    return () => window.clearTimeout(timeout)
  }, [displayedText, isDeleting, phraseIndex])

  return (
    <div className="terminal-content">
      <div className="terminal-label">A LITTLE ABOUT ME</div>

      <div className="terminal-prompt">
        <span className="terminal-prompt-symbol">&gt;</span>
        <span className="terminal-typed-text">{displayedText}</span>
        <span className="terminal-cursor" />
      </div>

      <div className="terminal-status">
        {isDeleting ? 'CLEARING LINE...' : 'PROCESS RUNNING...'}
      </div>
    </div>
  )
}

function scrollToSection(target: string) {
  document.getElementById(target)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

export default function Desktop() {
  const [selectedIcon, setSelectedIcon] = useState('')

  function openSection(label: string, target: string) {
    setSelectedIcon(label)
    scrollToSection(target)
  }

  return (
    <main className="mac-desktop">
      <MenuBar />

      <div className="portfolio-layout">
        <aside className="desktop-sidebar">
          
        <div className="sidebar-brand">
        <img
          src="/images/philippa-logo.jpg"
          alt="Philippa"
          className="sidebar-logo"
        />
      </div>


          <div className="sidebar-divider" />

          <p className="sidebar-label">FAVOURITES</p>

          {shortcuts.map(({ label, icon: Icon, target }) => (
            <button
              type="button"
              key={label}
              className={`sidebar-link ${
                selectedIcon === label ? 'sidebar-link-active' : ''
              }`}
              onClick={() => openSection(label, target)}
            >
              <Icon size={17} strokeWidth={1.7} />
              <span>{label}</span>
              <ArrowUpRight
                size={13}
                className="sidebar-link-arrow"
              />
            </button>
          ))}

          <div className="sidebar-bottom">
            <span className="sidebar-status-dot" />
            <span>All systems ready</span>
          </div>
        </aside>

        <div className="portfolio-main">
          {/* HERO */}
          <section className="desktop-hero" id="home">
            <div className="hero-copy">
              <span className="desktop-eyebrow">
                PHILIPPA'S PORTFOLIO · version 01
              </span>

              <h1>
                Hello, world.
                <br />
                <span>Coding. Learning. Solving.</span>
              </h1>

              <p>
                Software engineer, creative thinker, and aspiring game
                developer. Welcome to my corner of the internet.
              </p>

              <button
                type="button"
                className="hero-link"
                onClick={() => openSection('Projects', 'projects')}
              >
                Explore my work <ArrowDownRight size={17} />
              </button>
            </div>

            <div className="hero-computer" aria-hidden="true">
              <div className="computer-screen">
                <div className="computer-screen-top">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="computer-screen-content">
                  <AnimatedTerminal />
                </div>
              </div>

              <div className="computer-chin">
                <span className="computer-logo">◈</span>
              </div>

              <div className="computer-foot" />

              <span className="computer-caption">
                A DESKTOP OF MY OWN
              </span>
            </div>
          </section>

          {/* ABOUT */}
          <section className="workspace-section" id="about">
            <div className="section-heading">
              <div>
                <span className="section-kicker">01 / ABOUT</span>
                <h2>A little about me.</h2>
              </div>
              <span className="section-file">About Me.txt</span>
            </div>

            <div className="about-panel">
              <img
                src="/images/profile.jpg"
                alt="Portrait of me"
                className="about-photo"
              />

              <div className="about-copy">
                <h3>
                  Software engineer by training. Game developer at heart.
                </h3>

                <p>
                  I’m a Software Engineering, who specialised in FullStack Web Development. 
                  I enjoy creating useful
                  applications and exploring the intersection of technology,
                  design, and interactive experiences.
                </p>

                <p>
                  Outside traditional software projects, I’m interested in
                  building games and digital experiences that feel
                  thoughtful, engaging, and distinctly their own.
                </p>
              </div>
            </div>

            <div className="fact-grid">
              <article className="fact-card">
                <GraduationCap size={20} />
                <span>EDUCATION</span>
                <strong>BSc Software Engineering</strong>
              </article>

              <article className="fact-card">
                <Code2 size={20} />
                <span>FOCUS</span>
                <strong>Full-stack &amp; Mobile App development</strong>
                <p>Building from interface to backend</p>
              </article>

              <article className="fact-card">
                <Gamepad2 size={20} />
                <span>EXPLORING</span>
                <strong>Game development</strong>
                <p>Interactive worlds and experiences</p>
              </article>
            </div>
          </section>

          {/* SLICEDBREAD LABS */}
          <section
            className="workspace-section studio-section"
            id="slicedbread-labs"
          >
            <div className="section-heading">
              <div>
                <span className="section-kicker">02 / THE STUDIO</span>
                <h2>Something is cooking.</h2>
              </div>
              <span className="section-file">Slicedbread Labs.exe</span>
            </div>

            <div className="studio-panel">
              <div className="studio-art">
                <div className="studio-icon">
                  <Gamepad2 size={42} strokeWidth={1.3} />
                </div>

                <span className="studio-art-label">
                  SL / GAME STUDIO
                </span>

                <span className="studio-decoration studio-decoration-one" />
                <span className="studio-decoration studio-decoration-two" />
              </div>

              <div className="studio-copy">
                <div className="studio-status">
                  <span className="studio-status-dot" />
                  IN THE WORKS
                </div>

                <h3>Slicedbread Labs</h3>

                <p className="studio-tagline">
                  Small studio. Big ideas.
                </p>

                <p>
                  My independent gaming studio; a home for imaginative
                  games, experimental ideas, and interactive worlds.
                  I'm building something of my own, one game at a time.
                </p>

                <p>
                  The studio website is still in development, but there's
                  more to come. Stay tuned.
                </p>

                <a
                  href="#slicedbread-labs"
                  className="studio-sneak-peek"
                  title="The Slicedbread Labs website is coming soon"
                >
                  Sneak Peek <ArrowUpRight size={16} />
                </a>

                <span className="studio-coming-soon">
                  OFFICIAL STUDIO WEBSITE · COMING SOON
                </span>
              </div>
            </div>
          </section>

          {/* PROJECTS */}
          <section className="workspace-section" id="projects">
            <div className="section-heading">
              <div>
                <span className="section-kicker">03 / PROJECTS</span>
                <h2>Things I’ve been building.</h2>
              </div>
              <span className="section-file">projects.folder</span>
            </div>

            <p className="section-intro">
              A collection of academic, personal, and hackathon projects,
              organised from newest to oldest.
            </p>

            <div className="projects-grid">
              {/* PROJECT 001 — NOW PLAYING */}
              <article className="portfolio-project project-featured">
                <div className="project-preview preview-music">
                  <span className="project-status-ribbon">
                    WORK IN PROGRESS
                  </span>

                  <span className="preview-index">PROJECT 001 · 2026</span>
                  <Music2 size={43} strokeWidth={1.2} />
                  <span className="preview-wordmark">NOW PLAYING</span>

                  <span className="preview-subtitle">
                    YOU HEARD IT. NOW PROVE IT.
                  </span>
                </div>

                <div className="project-details">
                  <div className="project-meta">
                    <span>MUSIC GAME</span>
                    <span>2026</span>
                  </div>

                  <h3>Now Playing</h3>

                  <p>
                    A music guessing game featuring artist, era, genre, and
                    album-cover challenges, with progressive audio reveals
                    and scoring.
                  </p>

                  <div className="tech-tags">
                    <span>React</span>
                    <span>TypeScript</span>
                    <span>Vite</span>
                    <span>Firebase</span>
                  </div>

                  <div className="project-links">
                    <a
                      href="https://github.com/PhiLouGii/now-playing"
                      target="_blank"
                      rel="noreferrer"
                      className="project-action"
                      aria-label="View Now Playing on GitHub"
                      title="View source on GitHub"
                    >
                      <Code size={16} />
                    </a>

                    <a
                      href="#"
                      className="project-action project-live"
                      aria-label="View Now Playing live demo"
                    >
                      Live <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>

              {/* PROJECT 002 — GRANDMA MODE */}
              <article className="portfolio-project">
                <div className="project-preview preview-grandma">
                  <img
                    src="/images/grandma-mode.png"
                    alt="Screenshot of the Grandma Mode game"
                    className="project-screenshot"
                  />
                </div>

                <div className="project-details">
                  <div className="project-meta">
                    <span>HACKATHON</span>
                    <span>2026</span>
                  </div>

                  <h3>Grandma Mode</h3>

                  <p>
                    Grandma Mode is your personal AI web navigator. 
                    It watches your screen, understands any website, speaks instructions clearly, and gets things done for you.
                  </p>

                  <div className="tech-tags">
                    <span>HTML</span>
                    <span>TypeScript</span>
                    <span>JavaScript</span>
                    <span>CSS</span>
                  </div>

                  <div className="project-links">
                    <a
                      href="https://github.com/PhiLouGii/Gemini-Live-Agent-Challenge"
                      target="_blank"
                      rel="noreferrer"
                      className="project-action"
                      aria-label="View Grandma Mode on GitHub"
                      title="View source on GitHub"
                    >
                      <Code size={16} />
                    </a>

                    <a
                      href="https://grandma-mode.netlify.app"
                      target="_blank"
                      rel="noreferrer"
                      className="project-action project-live"
                      aria-label="View Grandma Mode live demo"
                    >
                      Live <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>

              {/* PROJECT 003 — JUNK & GEMS */}
              <article className="portfolio-project">
                <div className="project-preview preview-gems">
                  <span className="preview-index">PROJECT 003 · 2025</span>
                  <Layers3 size={42} strokeWidth={1.2} />
                  <span className="preview-wordmark">junk &amp; gems</span>

                  <span className="preview-subtitle">
                    GIVE THINGS A SECOND LIFE
                  </span>
                </div>

                <div className="project-details">
                  <div className="project-meta">
                    <span>MARKETPLACE</span>
                    <span>CAPSTONE · 2025</span>
                  </div>

                  <h3>Junk &amp; Gems Lesotho</h3>

                  <p>
                    A cross-platform mobile app connecting waste donors, artisans, and creators in Lesotho. 
                    It promotes upcycling and sustainable entrepreneurship by turning waste into valuable 
                    products, reducing environmental pollution, and empowering communities.
                  </p>

                  <div className="tech-tags">
                    <span>Flutter</span>
                    <span>React</span>
                    <span>TypeScript</span>
                    <span>Node.js</span>
                    <span>PostgreSQL</span>
                  </div>

                  <div className="project-links">
                    <a
                      href="https://github.com/PhiLouGii/junk_and_gems_capstone"
                      target="_blank"
                      rel="noreferrer"
                      className="project-action"
                      aria-label="View Junk & Gems on GitHub"
                      title="View source on GitHub"
                    >
                      <Code size={16} />
                    </a>

                    <a
                      href="https://junk-and-gems-web.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                      className="project-action project-live"
                      aria-label="View Junk & Gems live demo"
                    >
                      Live <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            </div>

            <div className="projects-more">
              <span>MORE WORK · MORE THINGS TO BUILD</span>

              <a href="#socials" className="projects-more-link">
                View more projects <ArrowUpRight size={16} />
              </a>
            </div>
          </section>

          
{/* SKILLS */}
<section className="workspace-section" id="skills">
  <div className="section-heading">
    <div>
      <span className="section-kicker">04 / TOOLBOX</span>
      <h2>My technical toolkit.</h2>
    </div>
    <span className="section-file">Skills.folder</span>
  </div>

  <p className="section-intro toolkit-intro">
    The languages, frameworks, and tools I use to bring ideas to life.
  </p>

  <div className="toolkit-grid">
    {/* LANGUAGES */}
    <article className="toolkit-card toolkit-lavender">
      <div className="toolkit-card-heading">
        <span className="toolkit-number">01</span>
        <span className="toolkit-category-icon"><Code2 size={18} /></span>
      </div>

      <span className="toolkit-label">THE FOUNDATIONS</span>
      <h3>Languages</h3>
      <p className="toolkit-description">
        The building blocks behind my projects.
      </p>

      <div className="toolkit-tags">
        <span className="toolkit-tag"><SiTypescript /> TypeScript</span>
        <span className="toolkit-tag"><SiJavascript /> JavaScript</span>
        <span className="toolkit-tag"><SiPython /> Python</span>
        <span className="toolkit-tag"><SiDart /> Dart</span>
        <span className="toolkit-tag"><Database /> SQL</span>
      </div>
    </article>

    {/* FRONTEND */}
    <article className="toolkit-card toolkit-blue">
      <div className="toolkit-card-heading">
        <span className="toolkit-number">02</span>
        <span className="toolkit-category-icon"><Monitor size={18} /></span>
      </div>

      <span className="toolkit-label">THE INTERFACE</span>
      <h3>Frontend &amp; mobile</h3>
      <p className="toolkit-description">
        Turning ideas into interactive experiences.
      </p>

      <div className="toolkit-tags">
        <span className="toolkit-tag"><SiReact /> React</span>
        <span className="toolkit-tag"><SiHtml5 /> HTML</span>
        <span className="toolkit-tag"><SiCss /> CSS</span>
        <span className="toolkit-tag"><SiFlutter /> Flutter</span>
      </div>
    </article>

    {/* BACKEND */}
    <article className="toolkit-card toolkit-green">
      <div className="toolkit-card-heading">
        <span className="toolkit-number">03</span>
        <span className="toolkit-category-icon"><Layers3 size={18} /></span>
      </div>

      <span className="toolkit-label">BEHIND THE SCENES</span>
      <h3>Backend &amp; data</h3>
      <p className="toolkit-description">
        APIs, application logic, and data storage.
      </p>

      <div className="toolkit-tags">
        <span className="toolkit-tag"><SiNodedotjs /> Node.js</span>
        <span className="toolkit-tag"><SiExpress /> Express</span>
        <span className="toolkit-tag"><SiPostgresql /> PostgreSQL</span>
        <span className="toolkit-tag"><SiFirebase /> Firebase</span>
        <span className="toolkit-tag"><SiMongodb /> MongoDB</span>
      </div>
    </article>

    {/* TOOLS */}
    <article className="toolkit-card toolkit-rose">
      <div className="toolkit-card-heading">
        <span className="toolkit-number">04</span>
        <span className="toolkit-category-icon"><Folder size={18} /></span>
      </div>

      <span className="toolkit-label">MY WORKBENCH</span>
      <h3>Tools &amp; platforms</h3>
      <p className="toolkit-description">
        The tools that keep my workflow moving.
      </p>

      <div className="toolkit-tags">
        <span className="toolkit-tag"><SiGit /> Git</span>
        <span className="toolkit-tag"><SiGithub /> GitHub</span>
        <span className="toolkit-tag"><SiUnity /> Unity</span>
        <span className="toolkit-tag"><SiFigma /> Figma</span>
        <span className="toolkit-tag"><Network /> REST APIs</span>
        <span className="toolkit-tag"><SiCloudinary /> Cloudinary</span>
      </div>
    </article>
  </div>

  <div className="toolkit-footer">
    <span className="toolkit-footer-dot" />
    <span>ALWAYS LEARNING · ALWAYS BUILDING</span>
    <span className="toolkit-footer-symbol">✳</span>
  </div>
</section>


          {/* CV */}
          <section className="workspace-section" id="cv">
            <div className="section-heading">
              <div>
                <span className="section-kicker">05 / DOCUMENTS</span>
                <h2>Curriculum vitae.</h2>
              </div>
              <span className="section-file">CV.pdf</span>
            </div>

            <div className="document-panel">
              <div className="document-icon">
                <FileText size={28} strokeWidth={1.4} />
              </div>

              <div className="document-copy">
                <h3>My professional background</h3>
                <p>
                  My CV will be available here as a PDF. Add your final
                  document to the public folder when you're ready.
                </p>
              </div>

              <span className="document-status">PDF TO BE ADDED</span>
            </div>
          </section>

          {/* CONTACT */}
          <section className="workspace-section" id="contact">
            <div className="section-heading">
              <div>
                <span className="section-kicker">06 / GET IN TOUCH</span>
                <h2>Have something in mind?</h2>
              </div>
              <span className="section-file">Contact.txt</span>
            </div>

            <div className="contact-panel">
              <div>
                <h3>Let’s make something meaningful.</h3>
                <p>
                  I’m interested in software engineering opportunities,
                  creative collaborations, and game development.
                </p>
              </div>

              <Mail size={27} strokeWidth={1.3} />
            </div>
          </section>

          {/* SOCIALS */}
          <section
            className="workspace-section socials-section"
            id="socials"
          >
            <div className="section-heading">
              <div>
                <span className="section-kicker">07 / ELSEWHERE</span>
                <h2>Find me online.</h2>
              </div>
              <span className="section-file">socials.folder</span>
            </div>
          <div className="social-icons">
          <a href="https://github.com/PhiLouGii" aria-label="GitHub" title="GitHub">
              <SiGithub />
          </a>
        <a href="https://www.linkedin.com/in/philippa-giibwa-38886824a" aria-label="LinkedIn" title="LinkedIn">
    <span className="linkedin-lettermark">in</span>
  </a>

  <a href="#" aria-label="itch.io" title="itch.io">
    <SiItchdotio />
  </a>

  <a href="#" aria-label="Writing page coming soon" title="Writing">
    <BookOpen />
  </a>
</div>


          </section>

          {/* FOOTER */}
          <footer className="portfolio-footer">
            <span>Designed and built with care.</span>
            <span>
              © {new Date().getFullYear()} · PERSONAL PORTFOLIO
            </span>
          </footer>
        </div>
      </div>

      <AppDock
        activeApp={selectedIcon}
        onOpen={(label) => {
          const shortcut = shortcuts.find((item) => item.label === label)

          if (shortcut) {
            openSection(shortcut.label, shortcut.target)
          } else if (label === 'LinkedIn') {
            openSection('Socials', 'socials')
          }
        }}
      />
    </main>
  )
}
