import React from 'react'
import { DownloadIcon, ArrowRightIcon } from './icons'
import { socialLinks } from '../data/links'

// Profile photo with offset frame and status badge. Used twice: under the name on phones, on the right on desktop.
function ProfilePhoto({ className }) {
  return (
    <div className={`relative ${className} mx-auto group`}>
      {/* Offset accent frame */}
      <div className='absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-[var(--color-accent)] opacity-40 transition-transform duration-slow group-hover:translate-x-2 group-hover:translate-y-2' aria-hidden='true' />

      {/* Image container */}
      <div className='relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--color-bg-muted)] shadow-elevation-4'>
        <img
          src='/images/Image.jpg'
          alt='Kismat Poudel'
          className='w-full h-full object-cover object-top transition-transform duration-slower group-hover:scale-[1.03]'
          loading='eager'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent' />
      </div>

      {/* Status badge */}
      {/* outer div centers, inner div floats (the float animation would override the centering transform) */}
      <div className='absolute -bottom-5 left-1/2 -translate-x-1/2 z-10'>
      <div className='w-fit flex items-center gap-2.5 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] px-4 py-2.5 rounded-full shadow-xl animate-float'>
        <span className='relative flex items-center justify-center w-3 h-3' aria-hidden='true'>
          <span className='animate-ping absolute inset-0 rounded-full bg-success opacity-50'/>
          <span className='relative inline-flex rounded-full w-2 h-2 bg-success'/>
        </span>
        <span className='font-mono text-label text-fg uppercase tracking-wider whitespace-nowrap font-medium'>Open to work</span>
      </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section
      id='home'
      className='relative min-h-screen flex items-center bg-[var(--color-bg-elevated)] overflow-hidden'
      aria-labelledby='hero-heading'
    >
      {/* Dot grid background */}
      <div className='dot-grid' aria-hidden='true' />

      {/* Accent gradient orbs */}
      <div className='absolute inset-0 pointer-events-none overflow-hidden' aria-hidden='true'>
        <div className='absolute top-1/4 right-1/4 w-[420px] h-[420px] rounded-full blur-3xl opacity-[0.14]'
          style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }} />
        <div className='absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full blur-3xl opacity-10'
          style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }} />
      </div>

      <div className='container relative z-10 pt-28 pb-20 md:pt-32 md:pb-28 w-full'>
        <div className='grid md:grid-cols-[1fr_auto] gap-14 md:gap-16 lg:gap-24 items-center'>

          {/* Text content */}
          <div className='animate-in'>
            <p className='section-label'>Computer Engineer &middot; ML &amp; Web Developer</p>
            <h1 id='hero-heading' className='text-display-xl font-display text-fg mb-8 text-balance leading-[0.95]'>
              Kismat<br/>
              <span className='gradient-text-accent'>Poudel</span>
            </h1>

            {/* Profile photo (phones): name, then photo, then intro */}
            <div className='md:hidden mb-14'>
              <ProfilePhoto className='w-[220px] sm:w-[260px]' />
            </div>

            <p className='text-body-lg text-fg-muted max-w-[42ch] mb-10 leading-relaxed'>
              I&apos;m a computer engineer who works with machine learning and builds
              web apps. I like turning an idea into something people can actually use.
            </p>

            <div className='flex flex-wrap gap-3'>
              <a href='#projects' className='btn-primary group/btn'>
                See my work
                <ArrowRightIcon className='w-4 h-4 transition-transform duration-fast group-hover/btn:translate-x-0.5' />
              </a>
              <a href='/CV_Kismat_Poudel.pdf' download className='btn-secondary'>
                <DownloadIcon />
                Download CV
              </a>
            </div>

            {/* Social links */}
            <div className='mt-10 flex items-center gap-2'>
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={label}
                  title={label}
                  className='w-10 h-10 flex items-center justify-center rounded-full border border-[var(--color-border)] text-fg-subtle
                             hover:text-accent hover:border-[var(--color-accent)] hover:-translate-y-0.5 transition-all duration-fast focus-ring'
                >
                  <Icon className='w-4 h-4' />
                </a>
              ))}
              <span className='ml-2 h-px w-10 bg-[var(--color-border-strong)]' aria-hidden='true' />
              <span className='font-mono text-label text-fg-subtle uppercase tracking-wider'>Nepal</span>
            </div>
          </div>

          {/* Profile photo (desktop) */}
          <div className='hidden md:block animate-in animate-in-delay-1'>
            <ProfilePhoto className='w-[300px] lg:w-[360px]' />
          </div>

        </div>
      </div>

      {/* Scroll cue */}
      <div className='hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-in animate-in-delay-2' aria-hidden='true'>
        <span className='font-mono text-label text-fg-disabled uppercase tracking-wider'>Scroll</span>
        <div className='relative w-px h-12'>
          <div className='absolute inset-0 bg-gradient-to-b from-[var(--color-border-strong)] to-transparent' />
          <div className='absolute left-1/2 top-0 -translate-x-1/2 w-1 h-1 rounded-full bg-accent animate-pulse' style={{ animationDuration: '1.5s' }} />
        </div>
      </div>
    </section>
  )
}

export default Hero
