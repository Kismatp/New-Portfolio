import React from 'react'
import { DownloadIcon, ArrowRightIcon } from './icons'

const skills = [
  { category: 'Languages', items: ['Python', 'JavaScript', 'C', 'C++', 'SQL'] },
  { category: 'AI / ML', items: ['Scikit-learn', 'PyTorch', 'Pandas', 'NumPy', 'OpenCV', 'LangChain'] },
  { category: 'Web', items: ['React', 'Node.js', 'Express', 'Socket.IO', 'Flask', 'HTML', 'CSS', 'Tailwind CSS'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'MySQL', 'Jupyter Notebook', 'VS Code'] },
]

const stats = [
  { value: '7', label: 'Projects' },
  { value: '4', label: 'Live demos' },
  { value: '2', label: 'ML systems' },
  { value: '3', label: 'Achievements' },
]

function About() {
  return (
    <section id='about' className='section bg-[var(--color-bg)] border-t border-[var(--color-border)]' aria-labelledby='about-heading'>
      <div className='container'>

        <header className='section-header animate-in'>
          <p className='section-label'>About</p>
          <h2 id='about-heading' className='section-title text-balance'>
            A little<br/>about me.
          </h2>
          <p className='section-desc'>
            I&apos;m a computer engineer from Nepal. Most of my work sits somewhere between
            machine learning and web development.
          </p>
        </header>

        {/* Stats row */}
        <dl className='grid grid-cols-2 md:grid-cols-4 border border-[var(--color-border)] rounded-2xl overflow-hidden bg-[var(--color-bg-elevated)] mb-16 md:mb-20 animate-in'>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse px-6 py-6 md:py-8 border-[var(--color-border)]
                ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} ${i === 1 ? 'md:border-r' : ''}`}
            >
              <dt className='font-mono text-label text-fg-subtle uppercase tracking-wider mt-2'>{stat.label}</dt>
              <dd className='text-display-sm font-display text-fg'>
                {stat.value}<span className='text-accent'>.</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className='grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-12 md:gap-20 items-start'>

          {/* Story */}
          <div className='animate-in space-y-6'>
            <p className='text-body-lg text-fg-muted leading-relaxed'>
              I enjoy seeing a project all the way through. Cleaning up the data, training a model,
              checking whether the results actually hold up, and then building something simple on
              top so people can use it.
            </p>
            <p className='text-body text-fg-subtle leading-relaxed'>
              When I&apos;m not working on models, I like making small web apps and games. It&apos;s
              usually how I pick up something new.
            </p>

            <div className='flex flex-wrap gap-3 pt-4'>
              <a href='#contact' className='btn-primary group/btn'>
                Let&apos;s work together
                <ArrowRightIcon className='w-4 h-4 transition-transform duration-fast group-hover/btn:translate-x-0.5' />
              </a>
              <a href='/CV_Kismat_Poudel.pdf' download className='btn-secondary'>
                <DownloadIcon />
                Download CV
              </a>
            </div>
          </div>

          {/* Skills */}
          <div className='animate-in animate-in-delay-1'>
            <p className='section-label mb-2'>Skills</p>
            <div className='divide-y divide-[var(--color-border)]'>
              {skills.map((group) => (
                <div key={group.category} className='py-5 grid sm:grid-cols-[120px_1fr] gap-3 sm:gap-6 items-start'>
                  <h3 className='text-body font-semibold font-display text-fg pt-1'>{group.category}</h3>
                  <ul className='flex flex-wrap gap-2'>
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className='px-3 py-1.5 text-caption font-medium text-fg-muted bg-[var(--color-bg-muted)] border border-[var(--color-border)] rounded-md
                                   transition-colors duration-fast hover:border-[var(--color-accent)] hover:text-accent'
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
