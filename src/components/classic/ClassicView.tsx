
import { FormEvent, useState } from "react";
import "./ClassicView.css";

type ClassicViewProps = {
  onOpenDesktop: () => void;
};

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
    subtitle: "My vocabulary",
    items: ["TypeScript", "JavaScript", "Dart", "Python"],
    note: "The languages I use to turn ideas into something real.",
    decoration: "01",
  },
  {
    title: "FRONTEND & MOBILE",
    subtitle: "The front of the house",
    items: ["React", "HTML5", "CSS", "Flutter"],
    note: "Where the user meets the product. I love making this part thoughtful.",
    decoration: "02",
  },
  {
    title: "BACKEND & DATA",
    subtitle: "Behind the scenes",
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
    subtitle: "My creative desk",
    items: ["Git", "GitHub", "Unity", "Figma", "itch.io"],
    note: "A mix of tools for building, designing, and experimenting.",
    decoration: "04",
  },
];

const writing = [
  {
    name: "Out of Bounds",
    category: "FICTION",
    image: "/images/out-of-bounds.jpg",
    description:
      "At Calder University, Anna Graham arrives ready to embrace a new chapter, holding tightly to her faith, values, and the future she imagined. Sharing a room with Jac Morgan, a bold and unapologetic athlete, pushes Anna beyond her comfort zone. Their rocky roommate dynamic shifts into friendship and complicated feelings, leading to a journey of love, identity, and self-discovery.",
  },
  {
    name: "Beautiful Calamity",
    category: "FICTION",
    image: "/images/beautiful-calamity.jpg",
    description:
      "On her engagement party night, Cassandra’s world unravels through a series of small disasters. Her fiancé’s ex-wife appears, a moment of comfort turns into scandal, and the perfect evening collapses into chaos.",
  },
  {
    name: "Back to Black",
    category: "PUBLISHED NOVEL",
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
          OPEN DESKTOP ↗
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
          {toolkit.map((group, index) => (
            <details className="toolkit-item" key={group.title}>
              <summary>
                <span className="toolkit-number">
                  {group.decoration}
                </span>

                <span className="toolkit-category">
                  {group.subtitle}
                </span>

                <span className="toolkit-count">
                  {group.items.length} little tools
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
        <div className="section-heading">
          <p className="eyebrow">05 / STORIES & WORDS</p>
          <h2>
            Worlds beyond
            <br />
            <em>the screen.</em>
          </h2>
        </div>

        <div className="writing-intro">
          <p className="writing-lead">
            When I’m not coding or programming, I enjoy diving into
            a world of fictional writing.
          </p>

          <p>
            I love creating characters with complicated hearts,
            weaving stories around unexpected moments, and building
            fictional worlds that feel just as alive as the real one.
            From romance and self-discovery to chaos and heartbreak,
            storytelling is another way I bring my imagination to life.
          </p>

          <span className="writing-signature">
            Turns out, I have quite a few stories to tell. ✳
          </span>
        </div>

        <div className="writing-grid">
          {writing.map((entry, index) => (
            <article
              className="writing-card"
              key={entry.name}
            >
              <div className="writing-image">
                <img
                  src={entry.image}
                  alt={`${entry.name} cover`}
                />

                <span className="writing-number">
                  0{index + 1}
                </span>
              </div>

              <p className="project-meta">
                {entry.category}
              </p>

              <h3>{entry.name}</h3>

              <details className="writing-details">
                <summary>
                  READ THE BLURB <span>＋</span>
                </summary>

                <p>{entry.description}</p>
              </details>
            </article>
          ))}
        </div>
      </section>

      {/* CV */}
      <section className="classic-section cv-section" id="cv">
        <div className="cv-panel">
          <div>
            <p className="eyebrow">06 / THE FORMALITIES</p>

            <h2>
              Want the
              <br />
              <em>full picture?</em>
            </h2>

            <p>
              A little more about my experience, education,
              and professional background.
            </p>
          </div>

          <a
            className="button-primary"
            href="/files/cv.pdf"
            target="_blank"
            rel="noreferrer"
          >
            VIEW MY CV ↗
          </a>
        </div>
      </section>

      {/* ONLINE */}
      <section
        className="classic-section online-section"
        id="online"
      >
        <div className="section-heading">
          <p className="eyebrow">07 / FIND ME ONLINE</p>
          <h2>
            Elsewhere
            <br />
            <em>on the internet.</em>
          </h2>
        </div>

        <div className="online-links">
          <a
            href="https://github.com/PhiLouGii"
            target="_blank"
            rel="noreferrer"
          >
            <span>GitHub</span>
            <span>CODE & PROJECTS ↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/philippa-giibwa-38886824a"
            target="_blank"
            rel="noreferrer"
          >
            <span>LinkedIn</span>
            <span>PROFESSIONAL PROFILE ↗</span>
          </a>

          <div className="online-coming-soon">
            <span>itch.io</span>
            <span>COMING SOON</span>
          </div>

          <div className="online-coming-soon">
            <span>Devpost</span>
            <span>COMING SOON</span>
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
