
import { FileText, Download, ArrowUpRight } from 'lucide-react'
import PortfolioWindow from './PortfolioWindow'

type CVWindowProps = {
  onClose: () => void
}

export default function CVWindow({ onClose }: CVWindowProps) {
  return (
    <PortfolioWindow
      title="My CV"
      onClose={onClose}
      className="cv-window"
    >
      <div className="cv-window-body">
        <p className="section-kicker">DOCUMENT / 01</p>

        <div className="cv-document">
          <div className="cv-document-icon">
            <FileText size={42} strokeWidth={1.4} />
            <span>PDF</span>
          </div>

          <div className="cv-document-info">
            <h2>Curriculum Vitae</h2>
            <p>Philippa · CV</p>
            <span className="cv-document-format">
              <span className="cv-format-dot" />
              PDF DOCUMENT
            </span>
          </div>
        </div>

        <p className="cv-window-description">
          A little more about my background, education, skills,
          and experience.
        </p>

        <a
          className="cv-download-button"
          href="/files/cv.pdf"
          download="Philippa-CV.pdf"
        >
          <Download size={17} />
          Download CV
          <ArrowUpRight size={15} />
        </a>

        <a
          className="cv-preview-link"
          href="/files/cv.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Preview document
        </a>

        <div className="cv-window-footer">
          <FileText size={14} />
          <span>PDF FILE · PHILIPPA</span>
        </div>
      </div>
    </PortfolioWindow>
  )
}
