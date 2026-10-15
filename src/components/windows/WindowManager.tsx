
type WindowManagerProps = {
  app: string
  onClose: () => void
}

function AboutContent() {
  return (
    <div className="app-content">
      <p className="content-eyebrow">A LITTLE INTRODUCTION</p>
      <h2>Hi, I'm a software engineer.</h2>
      <p>
        I’m a software engineering graduate with a First Class Honours degree
        from African Leadership University.
      </p>
      <p>
        I enjoy building applications, exploring creative ideas, and turning
        concepts into interactive experiences. I’m also an aspiring game
        developer.
      </p>
      <div className="info-paper">
        <span>Currently exploring</span>
        <strong>Full-stack development · Game development · Creative coding</strong>
      </div>
    </div>
  )
}

function ProjectsContent() {
  return (
    <div className="app-content">
      <p className="content-eyebrow">MY WORK</p>
      <h2>Project folder</h2>
      <p>A few things I’ve built or am currently working on.</p>

      <article className="project-entry">
        <span className="project-file-icon">01</span>
        <div>
          <h3>Junk &amp; Gems Lesotho</h3>
          <p>
            An upcycling marketplace created as my software engineering
            capstone project.
          </p>
          <span className="project-tech">
            Flutter · React · TypeScript · Node.js · PostgreSQL
          </span>
        </div>
      </article>

      <article className="project-entry">
        <span className="project-file-icon">02</span>
        <div>
          <h3>Now Playing</h3>
          <p>
            A music guessing game with artist, era, genre, and album-cover
            game modes. Currently in development.
          </p>
          <span className="project-tech">
            React · TypeScript · Vite · Firebase
          </span>
        </div>
      </article>

      <article className="project-entry">
        <span className="project-file-icon">03</span>
        <div>
          <h3>Dress-Up Game</h3>
          <p>
            A game development project exploring interactive dress-up
            experiences.
          </p>
          <span className="project-tech">Web development · Game development</span>
        </div>
      </article>

      <p className="content-footnote">
        Project screenshots and repository links can be added in the next
        refinement stage.
      </p>
    </div>
  )
}

function SkillsContent() {
  const groups = [
    {
      title: 'Languages',
      skills: 'TypeScript · JavaScript · Dart · SQL',
    },
    {
      title: 'Frontend',
      skills: 'React · HTML · CSS · Flutter',
    },
    {
      title: 'Backend & data',
      skills: 'Node.js · Express · PostgreSQL · Firebase',
    },
    {
      title: 'Tools & platforms',
      skills: 'Git · GitHub · Cloudinary · REST APIs',
    },
  ]

  return (
    <div className="app-content">
      <p className="content-eyebrow">TOOLBOX</p>
      <h2>Skills &amp; technologies</h2>
      <p>
        Technologies I’ve used across academic, personal, and ongoing projects.
      </p>

      <div className="skill-list">
        {groups.map((group) => (
          <div className="skill-row" key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.skills}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function ResumeContent() {
  return (
    <div className="app-content">
      <p className="content-eyebrow">DOCUMENTS</p>
      <h2>Curriculum vitae</h2>
      <p>
        My CV will be available here as a PDF document.
      </p>
      <div className="info-paper">
        <span>CV.pdf</span>
        <strong>
          Add your final CV PDF to the public folder when you’re ready.
        </strong>
      </div>
      <p className="content-footnote">
        We’ll connect the download button once your PDF is in place.
      </p>
    </div>
  )
}

function ContactContent() {
  return (
    <div className="app-content">
      <p className="content-eyebrow">SAY HELLO</p>
      <h2>Let’s connect.</h2>
      <p>
        Interested in software development, creative projects, or game
        development collaborations? I’d love to hear from you.
      </p>
      <div className="info-paper">
        <span>Contact details</span>
        <strong>
          Your preferred professional email address will go here.
        </strong>
      </div>
      <p className="content-footnote">
        We’ll add a working email link after you choose the address you want
        to publish.
      </p>
    </div>
  )
}

function SocialsContent() {
  return (
    <div className="app-content">
      <p className="content-eyebrow">AROUND THE WEB</p>
      <h2>Find me online.</h2>
      <p>
        These shortcuts will connect visitors to your professional profiles.
      </p>
      <div className="social-entry">
        <strong>GitHub</strong>
        <span>Code, repositories, and projects</span>
      </div>
      <div className="social-entry">
        <strong>LinkedIn</strong>
        <span>Professional background and connections</span>
      </div>
      <p className="content-footnote">
        Your profile URLs will be connected here once they’re confirmed.
      </p>
    </div>
  )
}

function WindowContent({ app }: { app: string }) {
  switch (app) {
    case 'About Me':
      return <AboutContent />
    case 'Projects':
      return <ProjectsContent />
    case 'Skills':
      return <SkillsContent />
    case 'My CV':
      return <ResumeContent />
    case 'Contact':
      return <ContactContent />
    case 'GitHub':
    case 'LinkedIn':
    case 'Socials':
      return <SocialsContent />
    default:
      return (
        <div className="app-content">
          <h2>{app}</h2>
          <p>This window is ready for your content.</p>
        </div>
      )
  }
}

export default function WindowManager({
  app,
  onClose,
}: WindowManagerProps) {
  return (
    <section
      className="app-window"
      role="dialog"
      aria-modal="false"
      aria-label={`${app} window`}
    >
      <div className="app-window-titlebar">
        <button
          type="button"
          className="window-close"
          onClick={onClose}
          aria-label={`Close ${app} window`}
          title="Close window"
        >
          ×
        </button>

        <span className="app-window-title">{app}</span>

        <span className="window-title-decoration" aria-hidden="true" />
      </div>

      <div className="app-window-body">
        <WindowContent app={app} />
      </div>

      <div className="app-window-footer">
        <span>NOW PLAYING? No — this is my portfolio.</span>
        <span>{app}</span>
      </div>
    </section>
  )
}
