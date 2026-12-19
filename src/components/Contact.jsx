import React, { useState } from 'react'
import { MailIcon, GithubIcon, LinkedInIcon } from './icons'

const contactLinks = [
  { label: 'Email', value: 'Kismatpaudel11@gmail.com', href: 'mailto:Kismatpaudel11@gmail.com', icon: 'mail' },
  { label: 'GitHub', value: 'github.com/Kismatp', href: 'https://github.com/Kismatp', external: true, icon: 'github' },
  { label: 'LinkedIn', value: 'linkedin.com/in/kismat-poudel', href: 'https://www.linkedin.com/in/kismat-poudel-a63134284/', external: true, icon: 'linkedin' },
]

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const send = async (e) => {
    e.preventDefault()
    setSending(true)
    setStatus('')
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: 'service_6ac5ebc',
          template_id: 'template_6zd1o4b',
          user_id: 'a5lHqh3r1GcfPDmCM',
          template_params: { ...form, time: new Date().toLocaleString() },
        }),
      })
      if (res.ok) {
        setStatus('ok')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('err')
      }
    } catch {
      setStatus('err')
    } finally {
      setSending(false)
    }
  }

  const iconMap = {
    mail: <MailIcon className='w-5 h-5' />,
    github: <GithubIcon className='w-5 h-5' />,
    linkedin: <LinkedInIcon className='w-5 h-5' />,
  }

  return (
    <section id='contact' className='section bg-[var(--color-bg)] border-t border-[var(--color-border)]' aria-labelledby='contact-heading'>
      <div className='container'>

        <header className='section-header animate-in'>
          <p className='section-label'>Contact</p>
          <h2 id='contact-heading' className='section-title text-balance'>
            Say<br/>hello.
          </h2>
          <p className='section-desc'>
            I&apos;m open to jobs, internships and collaborations. If you have
            something in mind, send me a message.
          </p>
        </header>

        <div className='grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-12 md:gap-16 items-start'>

          {/* Left - Contact info */}
          <div className='animate-in space-y-8'>
            <div className='card p-6 md:p-8 bg-[var(--color-bg-elevated)] border border-[var(--color-border)]'>
              <p className='text-body text-fg-muted leading-relaxed'>
                Got a project, a job opening, or just a question? Write to me and I&apos;ll
                get back to you, usually within a day.
              </p>
            </div>

            <div className='space-y-5 stagger-in'>
              {contactLinks.map(({ label, value, href, external, icon }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className='flex items-center gap-4 p-4 card-hover bg-[var(--color-bg-elevated)] border border-[var(--color-border)] group'
                >
                  <span className='w-12 h-12 rounded-xl bg-[var(--color-bg-muted)] flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-accent-muted)] transition-colors duration-fast' aria-hidden='true'>
                    {iconMap[icon]}
                  </span>
                  <div className='flex-1 min-w-0'>
                    <p className='font-mono text-label text-fg-disabled uppercase'>{label}</p>
                    <p className='text-body font-medium text-fg truncate group-hover:text-accent transition-colors duration-fast'>{value}</p>
                  </div>
                  <svg className='w-4 h-4 text-fg-disabled group-hover:text-fg transition-colors duration-fast flex-shrink-0' fill='none' stroke='currentColor' strokeWidth={2} viewBox='0 0 24 24' aria-hidden='true'>
                    <path strokeLinecap='round' strokeLinejoin='round' d='M9 5l7 7-7 7' />
                  </svg>
                </a>
              ))}
            </div>

            {/* Social proof / availability */}
            <div className='p-4 bg-[var(--color-accent-muted)] border border-[var(--color-accent)]/30 rounded-xl'>
              <div className='flex items-center gap-3'>
                <div className='w-2 h-2 rounded-full bg-success animate-ping' aria-hidden='true' />
                <span className='font-mono text-label text-accent uppercase tracking-wider'>Open to jobs, internships & collaborations</span>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className='animate-in animate-in-delay-1'>
            <form onSubmit={send} className='card p-6 md:p-8 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] space-y-5'>
              <div className='grid sm:grid-cols-2 gap-4'>
                <div className='form-group'>
                  <label htmlFor='name' className='label'>Name</label>
                  <input
                    type='text'
                    id='name'
                    placeholder='Your name'
                    value={form.name}
                    onChange={set('name')}
                    required
                    className='input'
                    autoComplete='name'
                  />
                </div>
                <div className='form-group'>
                  <label htmlFor='email' className='label'>Email</label>
                  <input
                    type='email'
                    id='email'
                    placeholder='your@email.com'
                    value={form.email}
                    onChange={set('email')}
                    required
                    className='input'
                    autoComplete='email'
                  />
                </div>
              </div>

              <div className='form-group'>
                <label htmlFor='message' className='label'>Message</label>
                <textarea
                  id='message'
                  placeholder="What&apos;s on your mind?"
                  value={form.message}
                  onChange={set('message')}
                  rows={5}
                  required
                  className='textarea'
                />
                <p className='form-hint'>I read every message myself.</p>
              </div>

              <button
                type='submit'
                disabled={sending}
                className='btn-primary w-full sm:w-auto justify-center gap-2'
              >
                {sending ? (
                  <>
                    <svg className='w-4 h-4 animate-spin' fill='none' stroke='currentColor' strokeWidth={2.5} viewBox='0 0 24 24' aria-hidden='true'>
                      <path strokeLinecap='round' d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' />
                    </svg>
                    Sending&hellip;
                  </>
                ) : (
                  <>
                    Send Message
                    <svg className='w-4 h-4' fill='none' stroke='currentColor' strokeWidth={2.5} viewBox='0 0 24 24' aria-hidden='true'>
                      <path strokeLinecap='round' strokeLinejoin='round' d='M12 19l9 2-9-18-9 18 9-2zm0 0v-8' />
                    </svg>
                  </>
                )}
              </button>

              {status === 'ok' && (
                <p className='text-center text-sm font-medium text-success bg-[var(--color-success-bg)] border border-success/30 px-4 py-3 rounded-md animate-in' role='status'>
                  Message sent successfully! I&apos;ll be in touch soon.
                </p>
              )}
              {status === 'err' && (
                <p className='text-center text-sm font-medium text-error bg-[var(--color-error-bg)] border border-error/30 px-4 py-3 rounded-md animate-in' role='alert'>
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact