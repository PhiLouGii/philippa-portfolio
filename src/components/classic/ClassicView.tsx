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
      "A music recognition game where players identify songs as quickly as possible. Explore guessing the artist, album, genre, and decade.",
    stack: ["React", "TypeScript", "Firebase"],
    image: "/images/now-playing.jpg",
    github: "https://github.com/PhiLouGii/now-playing",
    live: "https://now-playing-2lw.pages.dev/",
  },
  {
    name: "Grandma Mode",
    type: "HACKATHON PROJECT · 2026",
    description:
      "A browser extension powered by Gemini 2.0 Flash. It understands webpages, gives clear spoken instructions, detects scams, and can complete tasks automatically.",
    stack: ["HTML", "TypeScript", "CSS", "Gemini 2.0"],
    image: "/images/grandma-mode.png",
    github:
      "https://github.com/PhiLouGii/Gemini-Live-Agent-Challenge",
    live: "https://grandma-mode.netlify.app",
  },
  {
    name: "Junk & Gems Lesotho",
    type: "CAPSTONE PROJECT · 2025",
    description:
      "A cross-platform mobile app connecting waste donors, artisans, and creators in Lesotho. It encourages upcycling and sustainable entrepreneurship by turning waste into valuable products.",
    stack: ["Flutter", "React", "Node.js", "PostgreSQL"],
    image: "/images/junk-and-gems.png",
    github:
      "https://github.com/PhiLouGii/junk_and_gems_capstone",
    live: "https://junk-and-gems-web.vercel.app",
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
    items: ["TypeScript", "JavaScript", "Dart", "Python"],
  },
  {
    title: "FRONTEND & MOBILE",
    items: ["React", "HTML5", "CSS", "Flutter"],
  },
  {
    title: "BACKEND & DATA",
    items: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Firebase",
      "MongoDB",
      "Cloudinary",
    ],
  },
  {
    title: "TOOLS & PLATFORMS",
    items: ["Git", "GitHub", "Unity", "Figma", "itch.io"],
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
          <a href="#projects">Projects</a>
          <a href="#studio">Studio</a>
          <a href="#toolkit">Toolkit</a>
          <a href="#writing">Writing</a>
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
        </div>

        <div className="hero-image-wrap">
          <div className="image-frame">
            <img
              src="/images/profile.jpg"
              alt="Philippa's profile"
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
            working with UI/UX design to create functional products
            with strong aesthetics, and solving problems in
            practical, engaging ways.
          </p>

          <p>
            Software engineer by training. Game developer at heart.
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
            Things I've
            <br />
            <em>made.</em>
          </h2>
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
        <div className="section-heading">
          <p className="eyebrow">04 / MY TOOLKIT</p>
          <h2>
            Tools of
            <br />
            <em>the trade.</em>
          </h2>
        </div>

        <div className="toolkit-grid">
          {toolkit.map((group) => (
            <article
              className="toolkit-card"
              key={group.title}
            >
              <p className="project-meta">{group.title}</p>

              <div className="tag-list">
                {group.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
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

        <div className="writing-grid">
          {writing.map((entry) => (
            <article
              className="writing-card"
              key={entry.name}
            >
              <div className="writing-image">
                <img
                  src={entry.image}
                  alt={`${entry.name} cover`}
                />
              </div>

              <p className="project-meta">
                {entry.category}
              </p>

              <h3>{entry.name}</h3>

              <p>{entry.description}</p>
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
              Take a look at my CV for more about my experience
              and background.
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
              rows={5}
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