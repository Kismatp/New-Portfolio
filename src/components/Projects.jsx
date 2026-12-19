import React from 'react'
import { GithubIcon, ExternalIcon } from './icons'

const projects = [
  {
    id: 1,
    title: 'URL Phishing Detection',
    subtitle: 'Machine Learning',
    description: 'ML system that classifies phishing vs. legitimate URLs. Trained on 88,648 URLs with 30 selected features; Random Forest reached 93.3% accuracy and 97.9% precision, served through a Flask + MySQL web app.',
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas', 'Flask', 'MySQL'],
    github: 'https://github.com/Kismatp/URL-Phising-Detection-System',
    live: null,
    image: null,
    visual: {
      type: 'metrics',
      items: [
        { value: '93.3%', label: 'Accuracy' },
        { value: '97.9%', label: 'Precision' },
        { value: '88.6K', label: 'URLs' },
      ],
    },
    team: true,
    featured: true,
  },
  {
    id: 2,
    title: 'AI Virtual Try-On',
    subtitle: 'Generative AI',
    description: 'Web-based virtual try-on that fits clothing onto user photos using CatVTON and VITON-HD, with pose estimation, segmentation and garment masking. Explored Stable Diffusion + LoRA for text-to-clothing generation.',
    tech: ['Python', 'PyTorch', 'Computer Vision', 'Diffusion Models', 'React', 'TypeScript'],
    github: 'https://github.com/Kismatp/AI-Vitrual-Tryon-System',
    live: null,
    image: null,
    visual: {
      type: 'steps',
      items: ['Photo', 'Pose', 'Segment', 'Try-on'],
    },
    team: true,
    featured: true,
  },
  {
    id: 3,
    title: 'Baagh-Chaal',
    subtitle: 'Traditional Nepali Board Game',
    description: 'Tigers-vs-goats strategy game with local play, an AI opponent (alpha-beta minimax, three difficulty levels) and online rooms over Socket.IO with server-side move validation.',
    tech: ['JavaScript', 'Node.js', 'Express', 'Socket.IO', 'HTML', 'CSS'],
    github: 'https://github.com/Kismatp/Baghchaal--Nepali-Board-Game',
    live: 'https://baghchaal.kismatpoudel.com.np/',
    image: '/images/Baghchaal.jpg',
    featured: true,
  },
  {
    id: 4,
    title: 'Book Management',
    subtitle: 'Full-Stack CRUD App',
    description: 'Node.js + Express app for managing a book inventory: REST API, add/search books, client- and server-side validation, and JSON file persistence.',
    tech: ['Node.js', 'Express', 'JavaScript', 'REST API'],
    github: 'https://github.com/Kismatp/book-management-system',
    live: null,
    image: '/images/book-management-system.png',
    featured: false,
  },
  {
    id: 5,
    title: 'Studio Terra',
    subtitle: 'Creative Agency Landing Page',
    description: 'Responsive, accessible landing page for a fictional design studio: semantic HTML, mobile-first CSS Grid/Flexbox, fluid type, keyboard-friendly navigation.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Kismatp/studio-terra-landing-page',
    live: 'https://studio-terra.kismatpoudel.com.np/',
    image: '/images/studio-terra.jpg',
    featured: false,
  },
  {
    id: 6,
    title: 'Expense Tracker',
    subtitle: 'Personal Finance Manager',
    description: 'Responsive expense tracker with running totals and Local Storage persistence, so data stays across browser sessions.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Local Storage'],
    github: 'https://github.com/Kismatp/Expense-Tracker',
    live: 'https://expense-tracker.kismatpoudel.com.np/',
    image: '/images/expense-tracker.jpg',
    featured: false,
  },
  {
    id: 7,
    title: 'Tic Tac Toe',
    subtitle: 'Two-Player Game',
    description: 'Classic two-player Tic Tac Toe with winner and draw detection, restart, and a responsive layout.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Kismatp/tic-tac-toe',
    live: 'https://tic-tac-toe.kismatpoudel.com.np/',
    image: '/images/tic-tac-toe.jpg',
    featured: false,
  },
]

// Designed visual for projects without a screenshot
function ProjectVisual({ project }) {
  const { visual } = project
  return (
    <div className='relative w-full h-full flex flex-col justify-center gap-6 p-6 overflow-hidden bg-gradient-to-br from-[var(--color-accent-muted)] via-[var(--color-bg-muted)] to-[var(--color-bg-muted)]' aria-hidden='true'>
      <div className='dot-grid opacity-30' />
      <p className='relative font-mono text-label uppercase tracking-wider text-accent'>{project.subtitle.split(' · ')[0]}</p>

      {visual?.type === 'metrics' && (
        <div className='relative grid grid-cols-3 gap-2'>
          {visual.items.map((m) => (
            <div key={m.label} className='rounded-lg bg-[var(--color-bg-elevated)] border border-[var(--color-border)] px-2 py-3 text-center shadow-elevation-1'>
              <p className='font-display text-heading-md text-fg leading-none'>{m.value}</p>
              <p className='mt-1.5 font-mono text-[0.625rem] uppercase tracking-wider text-fg-subtle mx-auto'>{m.label}</p>
            </div>
          ))}
        </div>
      )}

      {visual?.type === 'steps' && (
        <div className='relative flex items-center justify-between gap-1'>
          {visual.items.map((step, i) => (
            <React.Fragment key={step}>
              <div className='flex flex-col items-center gap-2'>
                <span className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-semibold text-sm border shadow-elevation-1
                  ${i === visual.items.length - 1
                    ? 'bg-[var(--color-accent)] text-[var(--color-bg)] border-transparent'
                    : 'bg-[var(--color-bg-elevated)] text-fg border-[var(--color-border)]'}`}>
                  {i + 1}
                </span>
                <span className='font-mono text-[0.625rem] uppercase tracking-wider text-fg-subtle'>{step}</span>
              </div>
              {i < visual.items.length - 1 && (
                <span className='flex-1 h-px bg-[var(--color-border-strong)] -mt-6' />
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      <p className='relative font-mono text-label uppercase tracking-wider text-fg-subtle'>{project.tech.slice(0, 3).join(' · ')}</p>
    </div>
  )
}

function Projects() {
  const [showAll, setShowAll] = React.useState(false)
  const visible = showAll ? projects : projects.filter(p => p.featured)

  return (
    <section id='projects' className='section bg-[var(--color-bg-alt)] border-t border-[var(--color-border)]' aria-labelledby='projects-heading'>
      <div className='container'>

        <header className='section-header animate-in'>
          <p className='section-label'>Work</p>
          <h2 id='projects-heading' className='section-title text-balance'>
            Selected<br/>Projects
          </h2>
          <p className='section-desc'>
            Some things I&apos;ve built, on my own and with my team. Each one links to
            its code, so feel free to look around.
          </p>
        </header>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in animate-in-delay-1'>
          {visible.map((project, i) => (
            <article
              key={project.id}
              className='card card-hover overflow-hidden stagger-in group flex flex-col'
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Image */}
              <div className='relative overflow-hidden aspect-[4/3] bg-[var(--color-bg-muted)] border-b border-[var(--color-border)]'>
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className='w-full h-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105'
                    loading={i < 3 ? 'eager' : 'lazy'}
                  />
                ) : (
                  <ProjectVisual project={project} />
                )}
                {/* Subtle overlay only on hover */}
                {/* Featured badge */}
                {project.featured && (
                  <span className='absolute top-3 left-3 badge-accent z-10 shadow-elevation-1' style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
                    Featured
                  </span>
                )}
              </div>

              {/* Info */}
              <div className='p-6 flex flex-col flex-1'>
                <div className='flex items-center gap-3 mb-3'>
                  <span className='font-mono text-label text-fg-disabled uppercase tracking-wider'>
                    {String(project.id).padStart(2, '0')}
                  </span>
                  {project.team && (
                    <span className='badge text-xs'>Team project</span>
                  )}
                </div>
                <h3 className='text-heading-md font-display text-fg mb-2 group-hover:text-accent transition-colors duration-fast line-clamp-2'>
                  {project.title}
                </h3>
                <p className='text-body-sm text-fg-muted mb-3 line-clamp-1'>{project.subtitle}</p>
                <p className='text-body-sm text-fg-subtle leading-relaxed mb-5 line-clamp-3'>
                  {project.description}
                </p>
                <div className='flex flex-wrap gap-1.5 mb-5'>
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className='px-2.5 py-1 text-caption font-medium text-fg-subtle bg-[var(--color-bg-muted)] border border-[var(--color-border)] rounded-md
                               transition-all duration-fast hover:border-accent hover:text-accent hover:bg-[var(--color-accent-muted)]'
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className='px-2.5 py-1 text-caption font-medium text-fg-disabled bg-[var(--color-bg-muted)] border border-[var(--color-border)] rounded-md'>
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                <div className='flex flex-wrap gap-2 pt-4 border-t border-[var(--color-border)] mt-auto'>
                  <a
                    href={project.github}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='btn-ghost text-sm gap-1.5 flex-1 justify-center min-w-0'
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    <GithubIcon />
                    <span>Code</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='btn-secondary text-sm gap-1.5 flex-1 justify-center min-w-0'
                      aria-label={`View ${project.title} live demo`}
                    >
                      <span>Live</span>
                      <ExternalIcon />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {projects.length > 3 && (
          <div className='mt-12 text-center'>
            <button
              onClick={() => setShowAll(v => !v)}
              aria-expanded={showAll}
              className='btn-secondary gap-2'
            >
              {showAll ? (
                <>
                  Show less
                  <svg className='w-4 h-4' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' d='M5 15l7-7 7 7' />
                  </svg>
                </>
              ) : (
                <>
                  View all {projects.length} projects
                  <svg className='w-4 h-4' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' d='M19 9l-7 7-7-7' />
                  </svg>
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  )
}

export default Projects