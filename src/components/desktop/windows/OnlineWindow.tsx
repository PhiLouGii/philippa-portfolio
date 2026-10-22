
import { SiGithub, SiItchdotio } from 'react-icons/si'
import PortfolioWindow from './PortfolioWindow'
import './OnlineWindow.css'

type OnlineWindowProps = {
  onClose: () => void
}

const platforms = [
  {
    name: 'GitHub',
    description: 'Code, repositories & projects',
    href: 'https://github.com/PhiLouGii',
    icon: <SiGithub />,
    className: 'github',
    available: true,
  },
  {
    name: 'LinkedIn',
    description: 'Professional profile & career updates',
    href: 'https://www.linkedin.com/in/philippa-giibwa-38886824a',
    icon: <span className="online-lettermark">in</span>,
    className: 'linkedin',
    available: true,
  },
  {
    name: 'itch.io',
    description: 'Games & creative experiments',
    href: '',
    icon: <SiItchdotio />,
    className: 'itchio',
    available: false,
  },
  {
    name: 'Devpost',
    description: 'Hackathons & project showcases',
    href: '',
    icon: <span className="online-lettermark devpost-mark">D</span>,
    className: 'devpost',
    available: false,
  },
]

export default function OnlineWindow({ onClose }: OnlineWindowProps) {
  return (
    <PortfolioWindow title="Find Me Online" onClose={onClose} className="online-window">
      <div className="online-content">
        <p className="online-intro">
          Find my work, projects, and creative experiments around the web.
        </p>

        <div className="online-list">
          {platforms.map((platform) => (
            <a
              key={platform.name}
              className={`online-platform ${platform.className} ${
                !platform.available ? 'is-unavailable' : ''
              }`}
              href={platform.available ? platform.href : undefined}
              target={platform.available ? '_blank' : undefined}
              rel={platform.available ? 'noreferrer' : undefined}
              aria-label={`${platform.name}: ${platform.description}${
                platform.available ? '' : ' — link coming soon'
              }`}
              aria-disabled={!platform.available}
              onClick={!platform.available ? (event) => event.preventDefault() : undefined}
            >
              <span className="online-icon">{platform.icon}</span>

              <span className="online-platform-text">
                <strong>{platform.name}</strong>
                <small>{platform.description}</small>
              </span>

              <span className="online-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>

        <p className="online-footer">More corners of the internet coming soon.</p>
      </div>
    </PortfolioWindow>
  )
}
