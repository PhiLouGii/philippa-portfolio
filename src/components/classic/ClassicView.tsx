
import { useState } from "react";
import type { FormEvent } from "react";
import "./ClassicView.css";

type ClassicViewProps = {
  onOpenDesktop: () => void;
};

type BrandIconProps = {
  platform: "github" | "linkedin" | "itch" | "devpost";
};

function BrandIcon({ platform }: BrandIconProps) {
  if (platform === "github") {
    return (
      <svg viewBox="0 0 24 24" className="brand-icon" aria-label="GitHub" role="img">
        <path
          fill="currentColor"
          d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.1 3.9 1.53.1-.7.39-1.17.71-1.44-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.51.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
        />
      </svg>
    );
  }

  if (platform === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="brand-icon" aria-label="LinkedIn" role="img">
        <path
          fill="currentColor"
          d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.46H4.98V9h2.95v9.46ZM6.46 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12 10.75h-2.95v-4.6c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.19-1.77 2.43v4.68H9.26V9h2.83v1.29h.04c.39-.74 1.36-1.53 2.8-1.53 2.99 0 3.54 1.97 3.54 4.53v5.17Z"
        />
      </svg>
    );
  }

  if (platform === "itch") {
    return (
      <svg viewBox="0 0 24 24" className="brand-icon" aria-label="itch.io" role="img">
        <rect x="2" y="4" width="20" height="16" rx="3" fill="currentColor" />
        <text
          x="12"
          y="15"
          textAnchor="middle"
          fontSize="8"
          fontWeight="bold"
          fill="var(--paper)"
        >
          itch
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="brand-icon" aria-label="Devpost" role="img">
      <path
        fill="currentColor"
        d="M12 1.5 22 7v10l-10 5.5L2 17V7l10-5.5Zm0 3.1L5.1 8.4v7.2l6.9 3.8 6.9-3.8V8.4L12 4.6Z"
      />
      <path
        fill="currentColor"
        d="M9 8h3.4a4 4 0 1 1 0 8H9V8Zm2.5 2.2v3.6h.9a1.8 1.8 0 0 0 0-3.6h-.9Z"
      />
    </svg>
  );
}

const projects = [
  {
    name: "Now Playing",
    type: "PERSONAL PROJECT · 2026",
    description:
      "You heard it. Now prove it. A music recognition game where players test their ears, identify songs, and explore music across artists, albums, genres, and decades.",
    stack: ["React", "TypeScript", "Firebase"],
    image: "/images/now-playing.jpg",
    github: "https://github.com/PhiLouGii/now-playing",
    live: "https://now-playing-2lw.pages.dev/",
    note: "A little game for people who know their music.",
  },
  {
    name: "Grandma Mode",
    type: "HACKATHON PROJECT · 2026",
    description:
      "The internet can be overwhelming. Grandma Mode makes it friendlier through spoken instructions, webpage understanding, scam detection, and task assistance.",
    stack: ["HTML", "TypeScript", "CSS", "Gemini 2.0"],
    image: "/images/grandma-mode.png",
    github:
      "https://github.com/PhiLouGii/Gemini-Live-Agent-Challenge",
    live: "https://grandma-mode.netlify.app",
    note: "Technology should feel helpful, not intimidating.",
  },
  {
    name: "Junk & Gems Lesotho",
    type: "CAPSTONE PROJECT · 2025",
    description:
      "A cross-platform platform connecting waste donors, artisans, and creators in Lesotho. An idea built around giving discarded materials a second life.",
    stack: ["Flutter", "React", "Node.js", "PostgreSQL"],
    image: "/images/junk-and-gems.png",
    github:
      "https://github.com/PhiLouGii/junk_and_gems_capstone",
    live: "https://junk-and-gems-web.vercel.app",
    note: "A little creativity can turn waste into opportunity.",
  },
];

const studioGames = [
  {
    name: "Scenes: High School Days",
    genre: "VISUAL NOVEL · LIFE SIMULATION",
    description:
      "A high school life simulation about navigating classes, friendships, and everyday choices that shape your story.",
    status: "IN DEVELOPMENT",
  },
  {
    name: "The Archives",
    genre: "MYSTERY · DETECTIVE",
    description:
      "A cozy mystery game about gathering clues and evidence to uncover the truth.",
    status: "IN DEVELOPMENT",
  },
];

const toolkit = [
  {
    title: "LANGUAGES",
    subtitle: "LANGUAGES",
    items: ["TypeScript", "JavaScript", "Dart", "Python"],
    note: "The languages I use to turn ideas into something real.",
    decoration: "01",
  },
  {
    title: "FRONTEND & MOBILE",
    subtitle: "FRONTEND & MOBILE",
    items: ["React", "HTML5", "CSS", "Flutter"],
    note: "Where the user meets the product. I love making this part thoughtful.",
    decoration: "02",
  },
  {
    title: "BACKEND & DATA",
    subtitle: "BACKEND & DATA",
    items: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Firebase",
      "MongoDB",
      "Cloudinary",
    ],
    note: "The invisible systems that help everything work together.",
    decoration: "03",
  },
  {
    title: "TOOLS & PLATFORMS",
    subtitle: "TOOLS & PLATFORMS",
    items: ["Git", "GitHub", "Unity", "Figma", "itch.io"],
    note: "A mix of tools for building, designing, and experimenting.",
    decoration: "04",
  },
];

const writing = [
  {
    name: "Out of Bounds",
    category: "CAMPUS ROMANCE",
    hook: "Two roommates. Two very different worlds.",
    image: "/images/out-of-bounds.jpg",
    description:
      "At Calder University, Anna Graham arrives ready to embrace a new chapter, holding tightly to her faith, values, and the future she imagined. Sharing a room with Jac Morgan, a bold and unapologetic athlete, pushes Anna beyond her comfort zone. Their rocky roommate dynamic shifts into friendship and complicated feelings, leading to a journey of love, identity, and self-discovery.",
  },
  {
    name: "Beautiful Calamity",
    category: "ROMANTIC COMEDY",
    hook: "One engagement party. A spectacular unravelling.",
    image: "/images/beautiful-calamity.jpg",
    description:
      "On her engagement party night, Cassandra’s world unravels through a series of small disasters. Her fiancé’s ex-wife appears, a moment of comfort turns into scandal, and the perfect evening collapses into chaos.",
  },
  {
    name: "Back to Black",
    category: "PUBLISHED NOVEL",
    hook: "Some hearts have to break before they can open.",
    image: "/images/back-to-black.jpg",
    description:
      "Charlotte comes from a broken family and has built walls around her heart. Through love, betrayal, heartbreak, and healing, she learns about resilience, vulnerability, and trust.",
  },
];

export default function ClassicView({
  onOpenDesktop,
}: ClassicViewProps) {
  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleContactSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setFormStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(
        "https://formspree.io/f/xaeewyyj",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.ok) {
        form.reset();
        setFormStatus("success");
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <main className="classic-page">
      {/* NAVIGATION */}
      <header className="classic-header">
        <a className="classic-brand" href="#top">
          <span className="brand-mark">P.</span>
          <span>PHILIPPA GIIBWA</span>
        </a>

        <nav className="classic-nav">
          <a href="#about">About</a>
          <a href="#projects">Work</a>
          <a href="#studio">Studio</a>
          <a href="#toolkit">Toolkit</a>
          <a href="#writing">Stories</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          className="desktop-link"
          type="button"
          onClick={onOpenDesktop}
        >
          OPEN ROOM EXPRIENCE ↗
        </button>
      </header>

      {/* HERO */}
      <section className="classic-hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            PORTFOLIO HD / PERSONAL COMPUTER
          </p>

          <h1>
            Software engineer
            <br />
            by training.
            <br />
            <em>Game developer</em>
            <br />
            at heart.
          </h1>

          <p className="hero-intro">
            I build thoughtful digital products and imaginative
            worlds with code and creativity.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              EXPLORE MY WORK ↓
            </a>

            <a className="button-secondary" href="#contact">
              GET IN TOUCH ↗
            </a>
          </div>

          <div className="hero-mini-note">
            <span>✳</span>
            A developer with a creative streak.
          </div>
        </div>

        <div className="hero-image-wrap">
          <div className="image-frame">
            <img
              src="/images/profile-real.jpg"
              alt="Philippa Giibwa"
            />
          </div>

          <div className="image-caption">
            <span>FIG. 01 — THE DEVELOPER</span>
            <span>ALWAYS IN PROGRESS</span>
          </div>

          <div className="hero-sticker">
            CODE
            <br />
            & CREATE
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="classic-marquee">
        <span>
          SOFTWARE ENGINEERING ✳ FULL-STACK DEVELOPMENT ✳
          MOBILE APPS ✳ GAME DEVELOPMENT ✳ CREATIVE TECHNOLOGY ✳
        </span>
      </div>

      {/* ABOUT */}
      <section className="classic-section about-section" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
          <h2>
            Building things
            <br />
            <em>with purpose.</em>
          </h2>
        </div>

        <div className="section-body">
          <p className="large-copy">
            I'm a software engineer, writer, and artist who builds
            worlds with both code and creativity.
          </p>

          <p>
            I specialise in full-stack and mobile app development,
            and I’m currently exploring game development. I enjoy
            creating functional products with strong aesthetics,
            thoughtful UI/UX, and practical solutions.
          </p>

          <p className="about-signature">
            Software engineer by training.
            <br />
            Game developer at heart.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        className="classic-section projects-section"
        id="projects"
      >
        <div className="section-heading">
          <p className="eyebrow">02 / SELECTED WORK</p>
          <h2>
            A few things
            <br />
            <em>I've brought to life.</em>
          </h2>
          <p className="section-caption">
            A small collection of ideas, experiments, and products.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.name}>
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.name} project preview`}
                />

                <span className="project-number">
                  0{index + 1}
                </span>
              </div>

              <div className="project-meta">{project.type}</div>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <p className="project-note">
                <span>✳</span> {project.note}
              </p>

              <details className="project-details">
                <summary>
                  EXPLORE PROJECT <span>＋</span>
                </summary>

                <div className="project-details-content">
                  <div className="tag-list">
                    {project.stack.map((item) => (
                      <span className="tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      SOURCE ↗
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      LIVE PROJECT ↗
                    </a>
                  </div>
                </div>
              </details>
            </article>
          ))}
        </div>
      </section>

      {/* SLICEDBREAD LABS */}
      <section
        className="classic-section studio-section"
        id="studio"
      >
        <div className="section-heading">
          <p className="eyebrow">03 / MY INDIE GAME STUDIO</p>
          <h2>
            Small studio.
            <br />
            <em>Big ideas.</em>
          </h2>
        </div>

        <div className="studio-content">
          <div className="studio-brand-panel">
            <img
              src="/images/slicedbread-labs-logo.png"
              alt="SlicedBread Labs logo"
            />

            <p>
              Independent game studio creating imaginative games,
              interactive experiences, and worlds worth getting
              lost in.
            </p>

            <span className="studio-status">
              STUDIO / WORK IN PROGRESS
            </span>
          </div>

          <div className="studio-games">
            {studioGames.map((game, index) => (
              <article className="studio-game" key={game.name}>
                <span className="studio-game-number">
                  0{index + 1}
                </span>

                <div>
                  <p className="project-meta">{game.genre}</p>

                  <h3>{game.name}</h3>

                  <p>{game.description}</p>

                  <span className="studio-status">
                    {game.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLKIT */}
      <section
        className="classic-section toolkit-section"
        id="toolkit"
      >
        <div className="toolkit-intro">
          <div>
            <p className="eyebrow">04 / MY CREATIVE DESK</p>
            <h2>
              A little bit
              <br />
              <em>of everything.</em>
            </h2>
          </div>

          <p>
            Every idea needs its own set of tools. Here are a few
            of the things I reach for when building, designing,
            and bringing ideas to life.
          </p>
        </div>

        <div className="toolkit-list">
          {toolkit.map((group) => (
            <details className="toolkit-item" key={group.title}>
              <summary>
                <span className="toolkit-number">
                  {group.decoration}
                </span>

                <span className="toolkit-category">
                  {group.subtitle}
                </span>

                <span className="toolkit-count">
                  {group.items.length} tools
                </span>

                <span className="toolkit-toggle">＋</span>
              </summary>

              <div className="toolkit-item-content">
                <p>{group.note}</p>

                <div className="toolkit-tags">
                  {group.items.map((item, itemIndex) => (
                    <span
                      className="toolkit-chip"
                      key={item}
                      style={{
                        transform: `rotate(${itemIndex % 2 === 0 ? "-1deg" : "1deg"})`,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>

        <div className="toolkit-footnote">
          <span>✳</span>
          Always learning. Always experimenting.
        </div>
      </section>

      {/* WRITING */}
      <section
        className="classic-section writing-section"
        id="writing"
      >
        <div className="writing-masthead">
          <div>
            <p className="eyebrow">05 / THE WRITER'S ROOM</p>
            <h2>
              Fiction, <em>with feeling.</em>
            </h2>
          </div>

          <div className="writing-edition">
            <span>THE STORY COLLECTION</span>
            <strong>VOL. 01</strong>
            <span>THREE WORLDS. THREE STORIES.</span>
          </div>
        </div>

        <div className="writing-grid">
          {writing.map((entry, index) => (
            <article className="writing-card" key={entry.name}>
              <div className="writing-image">
                <img
                  src={entry.image}
                  alt={`${entry.name} book cover`}
                />

                <span className="writing-number">
                  0{index + 1}
                </span>

                <span className="writing-cover-label">
                  PHILIPPA GIIBWA
                </span>
              </div>

              <div className="writing-card-info">
                <p className="project-meta">
                  {entry.category}
                </p>

                <h3>{entry.name}</h3>

                <p className="writing-hook">{entry.hook}</p>

                <details className="writing-details">
                  <summary>
                    <span>DISCOVER THE STORY</span>
                    <span className="writing-read-icon">↗</span>
                  </summary>

                  <p>{entry.description}</p>
                </details>
              </div>
            </article>
          ))}
        </div>

        <div className="writing-colophon">
          <span>✳ FICTION / IMAGINATION / EVERYTHING IN BETWEEN</span>
          <span>MORE STORIES IN THE MAKING</span>
        </div>
      </section>

      {/* CV */}
      <section className="classic-section cv-section" id="cv">
        <div className="cv-panel">
          <div className="cv-index">
            <span>06</span>
            <span>THE PROFESSIONAL FILE</span>
          </div>

          <div className="cv-main">
            <p className="eyebrow">BEYOND THE PORTFOLIO</p>

            <h2>
              The work
              <br />
              <em>behind the work.</em>
            </h2>

            <div className="cv-bottom">
              <p>
                Education, experience, skills and the journey so far.
                All in one place.
              </p>

              <a
                className="cv-open-link"
                href="/files/cv.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <span className="cv-file-icon">PDF</span>

                <span className="cv-link-text">
                  <strong>OPEN MY CV</strong>
                  <small>VIEW DOCUMENT ↗</small>
                </span>

                <span className="cv-arrow">↗</span>
              </a>
            </div>
          </div>

          <div className="cv-watermark">CV.</div>
        </div>
      </section>

      {/* ONLINE */}
      <section
        className="classic-section online-section"
        id="online"
      >
        <div className="online-heading">
          <span className="eyebrow">ELSEWHERE ON THE INTERNET</span>
          <h2>Find me online.</h2>
        </div>

        <div className="online-grid">
          <a
            href="https://github.com/PhiLouGii"
            target="_blank"
            rel="noreferrer"
            className="online-link"
          >
            <BrandIcon platform="github" />
            <span>
              <strong>GitHub</strong>
              <small>Code, projects & experiments</small>
            </span>
            <span className="online-arrow">↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/philippa-giibwa-38886824a"
            target="_blank"
            rel="noreferrer"
            className="online-link"
          >
            <BrandIcon platform="linkedin" />
            <span>
              <strong>LinkedIn</strong>
              <small>Professional profile</small>
            </span>
            <span className="online-arrow">↗</span>
          </a>

          <div className="online-link coming-soon">
            <BrandIcon platform="itch" />
            <span>
              <strong>itch.io</strong>
              <small>Games & interactive projects</small>
            </span>
            <span className="online-status">SOON</span>
          </div>

          <div className="online-link coming-soon">
            <BrandIcon platform="devpost" />
            <span>
              <strong>Devpost</strong>
              <small>Hackathons & builds</small>
            </span>
            <span className="online-status">SOON</span>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        className="classic-section contact-section"
        id="contact"
      >
        <div className="section-heading">
          <p className="eyebrow">08 / SAY HELLO</p>

          <h2>
            Have something
            <br />
            <em>in mind?</em>
          </h2>

          <p>
            For collaborations, opportunities, or just a hello.
          </p>
        </div>

        <form
          className="contact-form"
          onSubmit={handleContactSubmit}
        >
          <label>
            YOUR NAME
            <input
              name="name"
              type="text"
              placeholder="Name"
              required
            />
          </label>

          <label>
            YOUR EMAIL
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            SUBJECT
            <input
              name="subject"
              type="text"
              placeholder="What's this about?"
              required
            />
          </label>

          <label>
            MESSAGE
            <textarea
              name="message"
              rows={4}
              placeholder="Write your message..."
              required
            />
          </label>

          <input
            name="_gotcha"
            className="form-honeypot"
            tabIndex={-1}
            autoComplete="off"
          />

          <button
            className="button-primary"
            type="submit"
            disabled={formStatus === "sending"}
          >
            {formStatus === "sending"
              ? "SENDING..."
              : "SEND MESSAGE ↗"}
          </button>

          {formStatus === "success" && (
            <p className="form-message success">
              Message sent. Thank you!
            </p>
          )}

          {formStatus === "error" && (
            <p className="form-message error">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </section>

      {/* FOOTER */}
      <footer className="classic-footer">
        <a className="classic-brand" href="#top">
          <span className="brand-mark">P.</span>
          <span>PHILIPPA GIIBWA</span>
        </a>

        <p>DESIGNED & BUILT WITH CODE AND CREATIVITY.</p>

        <a href="#top">BACK TO TOP ↑</a>

        <span>
          © {new Date().getFullYear()} — ALL SYSTEMS READY
        </span>
      </footer>
    </main>
  );
}
