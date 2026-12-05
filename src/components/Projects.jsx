import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import TiltCard from './TiltCard'
import { Bug, Code2, ExternalLink, Flame, TerminalSquare } from 'lucide-react'
import { GithubIcon } from './Icons'

const projects = [
  {
    title: 'Scorch',
    tech: ['C++20', 'CMake', 'Autograd', 'Neural Networks'],
    description:
      'A lightweight, PyTorch-equivalent C++20 tensor library and dynamic automatic differentiation (autograd) engine.',
    highlights: [
      'Dynamic reverse-mode autograd with tensor->backward()',
      'PyTorch-style neural-network layers and optimizers',
      'N-dimensional strided tensors, views, and matrix operations',
    ],
    github: 'https://github.com/nageshnnazare/scorch',
    art: Flame,
    isContribution: false,
  },
  {
    title: 'cynide',
    tech: ['C++', 'LLVM'],
    description:
      'Designed and developed cylang, an ahead-of-time (AoT) compiler for cynide, a language with Python-like syntax. Implemented the full pipeline: custom lexer, parser, semantic analyzer, and an LLVM-based code generation backend.',
    github: 'https://github.com/nageshnnazare/cynide',
    isContribution: false,
    art: TerminalSquare,
  },
  {
    title: 'Gzip Text Classifier (k-NN + NCD)',
    tech: ['C++17', 'zlib', 'k-NN', 'Python', 'GitHub Actions'],
    description:
      'Ultralightweight, parameter-free text classifier using DEFLATE compression and Normalized Compression Distance, after Jiang et al. 2022 ("Less is More").',
    highlights: [
      'Raw-DEFLATE streams + empty-string calibration for accurate short-text distances',
      'Multi-threaded C++17 evaluation across all cores',
      'Python F1 / precision-recall + confusion-matrix reporting, wired into CI',
    ],
    github: 'https://github.com/nageshnnazare/gzip-knn-classifier',
    demo: 'https://nageshnnazare.github.io/gzip-knn-classifier/',
    art: Code2,
    isContribution: false,
  },
  {
    title: 'LLVM Debugger (lldb)',
    tech: ['C++', 'LLVM'],
    description:
      'Designed and integrated a dedicated console pane in the LLDB (LLVM) debugger, enabling real-time capture and logging of stdout/stderr streams for improved visibility.',
    github: 'https://github.com/llvm/llvm-project/pull/177160',
    isContribution: true,
    art: Bug,
  },
]

export default function Projects() {
  return (
    <SectionWrapper id="projects" title="Projects & Open Source">
      <div className="bento project-bento">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            className={`project-card project-card--${idx + 1}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <TiltCard className="project-tilt" tiltIntensity={0}>
              <article className="group card project-surface">
                <div className="card-top">
                  <div>
                    <h3 className="card-title">
                      {project.title}
                    </h3>
                    {project.isContribution && (
                      <span className="sticker">
                        Open Source
                      </span>
                    )}
                  </div>
                  <div className="project-links">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} — live demo`}
                        className="btn btn--white project-link"
                      >
                        <ExternalLink size={17} /> Demo
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} — source on GitHub`}
                      className="btn project-link"
                    >
                      <GithubIcon size={17} /> GitHub
                    </a>
                  </div>
                </div>

                <div className={`project-art project-art--${idx + 1}`} aria-hidden="true">
                  <ArtIcon project={project} />
                </div>

                <div className="card-body">
                  <p>{project.description}</p>

                  {project.highlights && (
                    <ul className="project-highlights">
                      {project.highlights.map((h) => (
                        <li key={h}><span aria-hidden="true">▹</span>{h}</li>
                      ))}
                    </ul>
                  )}

                  <ul className="tags" aria-label="Technologies">
                    {project.tech.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              </article>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}

function ArtIcon({ project }) {
  const Icon = project.art
  return <Icon size={64} strokeWidth={1.6} />
}
