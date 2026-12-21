import { about } from '../../data/profile'
import styles from './AboutSection.module.css'

export default function AboutSection() {
  return (
    <section id="about" tabIndex={-1} className={`section ${styles.about}`}>
      <div className="container">
        <p className="section-title">About</p>
        <div className={styles.bio}>
          <h2 className={styles.heading}>{about.heading}</h2>
          {about.paragraphs.map((text, i) => (
            <p key={i} className={styles.text}>
              {text}
            </p>
          ))}
        </div>

        <div className={styles.metrics} aria-label="Key career highlights">
          {about.highlights.map((item) => (
            <div key={item.label} className={styles.metricCard}>
              <p className={styles.metricValue}>{item.value}</p>
              <p className={styles.metricLabel}>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
