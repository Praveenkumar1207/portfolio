import { jobs } from '../../data/experience'
import styles from './ExperienceSection.module.css'

export default function ExperienceSection() {
  return (
    <section id="experience" tabIndex={-1} className={`section ${styles.experience}`}>
      <div className="container">
        <p className="section-title">Experience</p>
        {jobs.map((job) => (
          <div key={`${job.company}-${job.period}`} className={styles.job}>
            <div className={styles.jobHeader}>
              <div>
                <h3 className={styles.jobTitle}>{job.title}</h3>
                <p className={styles.company}>{job.company}</p>
              </div>
              <div className={styles.meta}>
                <span className={styles.period}>{job.period}</span>
                <span className={styles.location}>{job.location}</span>
              </div>
            </div>
            <ul className={styles.bullets}>
              {job.bullets.map((b, j) => (
                <li key={j} className={styles.bullet}>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
