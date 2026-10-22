
import PortfolioWindow from './PortfolioWindow'

type AboutWindowProps = {
  onClose: () => void
}

export default function AboutWindow({ onClose }: AboutWindowProps) {
  return (
    <PortfolioWindow title="About Me" onClose={onClose} className="about-window">
      <section className="about-window-body">
        <div className="about-window-portrait">
          <img src="/images/profile.jpg" alt="Portrait of Philippa" />
        </div>

        <div className="about-window-text">
          <p className="section-eyebrow">A LITTLE ABOUT ME</p>
          <h2>Hello, I'm Philippa.</h2>
            <p> A developer, writer, and artist who builds worlds with both code and creativity.</p>
            <p> I'm a software engineer specialising in full-stack and mobile app development, currently exploring game development.</p>
            <p> I also work with UI/UX design to create functional products with strong aesthetics, and I enjoy solving problems in practical, engaging ways.</p>
          {/* Move your existing About Me paragraphs and details here. */}
        </div>
      </section>
    </PortfolioWindow>
  )
}
