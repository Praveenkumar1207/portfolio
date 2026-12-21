import { education } from '../../data/education'
import styles from './EducationSection.module.css'

export default function EducationSection() {
  return (
    <section id="education" tabIndex={-1} className={`section ${styles.education}`}>
      <div className="container">
        <p className="section-title">Education</p>
        <div className={styles.list}>
          {education.map((edu) => (
            <div key={edu.degree} className={styles.item}>
              <div className={styles.header}>
                <div>
                  <h3 className={styles.degree}>{edu.degree}</h3>
                  <p className={styles.school}>{edu.school}</p>
                </div>
                <div className={styles.meta}>
                  <span className={styles.period}>{edu.period}</span>
                  <span className={styles.score}>{edu.score}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
