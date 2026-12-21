import { motion, useReducedMotion } from 'motion/react'
import { profile } from '../../data/profile'
import styles from './HeroSection.module.css'

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="top" tabIndex={-1} className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          {profile.status && (
            <motion.div
              className={styles.status}
              animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className={styles.statusDot} aria-hidden="true" />
              <span>{profile.status}</span>
            </motion.div>
          )}
          <p className={styles.greeting}>HELLO, I&apos;M</p>
          <h1 className={styles.name}>{profile.name}</h1>
          <p className={styles.title}>{profile.title}</p>
          <p className={styles.intro}>{profile.intro}</p>
          <div className={styles.cta}>
            <a href="#projects" className={styles.btnPrimary}>
              View Projects
            </a>
            {(profile.resumeDownloadUrl || profile.resumeUrl) && (
              <div className={styles.resumeGroup}>
                {profile.resumeDownloadUrl && (
                  <a
                    href={profile.resumeDownloadUrl}
                    download="Praveen_Kumar_V_Resume.pdf"
                    className={styles.resumeDownload}
                  >
                    Download Resume
                  </a>
                )}
                {profile.resumeUrl && (
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.resumeView}
                    aria-label="View Resume"
                    title="View Resume"
                  >
                    <EyeIcon />
                  </a>
                )}
              </div>
            )}
            <a href="#contact" className={styles.btnSecondary}>
              Contact
            </a>
          </div>
        </div>

        <div className={styles.photoWrap}>
          <img
            src="/photo.jpg"
            alt="Praveen Kumar V, Software Developer"
            width={360}
            height={360}
            loading="lazy"
            className={styles.photo}
          />
        </div>
      </div>
    </section>
  )
}
