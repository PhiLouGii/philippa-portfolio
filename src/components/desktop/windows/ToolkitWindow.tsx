
import {
  Code2,
  Layers3,
  Database,
  Network,
} from 'lucide-react'
import {
  SiTypescript,
  SiJavascript,
  SiDart,
  SiPython,
  SiReact,
  SiHtml5,
  SiCss,
  SiFlutter,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiFirebase,
  SiMongodb,
  SiCloudinary,
  SiGit,
  SiGithub,
  SiUnity,
  SiFigma,
  SiItchdotio,
} from 'react-icons/si'
import PortfolioWindow from './PortfolioWindow'

type ToolkitWindowProps = {
  onClose: () => void
}

const toolkitGroups = [
  {
    title: 'Languages',
    description: 'The languages I work with',
    icon: Code2,
    className: 'toolkit-languages',
    skills: [
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Dart', icon: SiDart },
      { name: 'Python', icon: SiPython },
    ],
  },
  {
    title: 'Frontend & Mobile',
    description: 'Interfaces and applications',
    icon: Layers3,
    className: 'toolkit-frontend',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss },
      { name: 'Flutter', icon: SiFlutter },
    ],
  },
  {
    title: 'Backend & Data',
    description: 'Services, storage and infrastructure',
    icon: Database,
    className: 'toolkit-backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'Firebase', icon: SiFirebase },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Cloudinary', icon: SiCloudinary },
    ],
  },
  {
    title: 'Tools & Platforms',
    description: 'My creative and development toolkit',
    icon: Network,
    className: 'toolkit-tools',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Unity', icon: SiUnity },
      { name: 'Figma', icon: SiFigma },
      { name: 'itch.io', icon: SiItchdotio },
    ],
  },
]

export default function ToolkitWindow({ onClose }: ToolkitWindowProps) {
  return (
    <PortfolioWindow
      title="Technical Toolkit"
      onClose={onClose}
      className="toolkit-window"
    >
      <div className="toolkit-window-intro">
        <p className="section-kicker">03 / TECHNICAL TOOLKIT</p>
        <h2>Tools of the trade.</h2>
        <p>
          Technologies I use to turn ideas into working software
          and interactive experiences.
        </p>
      </div>

      <div className="toolkit-window-groups">
        {toolkitGroups.map((group, index) => {
          const GroupIcon = group.icon

          return (
            <article
              className={`toolkit-window-group ${group.className}`}
              key={group.title}
            >
              <div className="toolkit-window-group-heading">
                <div className="toolkit-window-group-icon">
                  <GroupIcon size={20} strokeWidth={1.7} />
                </div>

                <div>
                  <span className="toolkit-group-number">
                    CATEGORY 0{index + 1}
                  </span>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
              </div>

              <div className="toolkit-window-skills">
                {group.skills.map(({ name, icon: Icon }) => (
                  <div className="toolkit-skill" key={name}>
                    <Icon size={19} aria-hidden="true" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </article>
          )
        })}
      </div>

      <div className="toolkit-window-note">
        <span className="toolkit-note-dot" />
        <p>
          Always learning, always experimenting.
        </p>
      </div>
    </PortfolioWindow>
  )
}
