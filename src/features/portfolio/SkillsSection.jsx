import { skills } from '../../data/skills'
import styles from './SkillsSection.module.css'

export default function SkillsSection() {
  return (
    <section id="skills" tabIndex={-1} className={`section ${styles.skills}`}>
      <div className="container">
        <p className="section-title">Technical Skills</p>
        <div className={styles.grid}>
          {skills.map((s) => (
            <div key={s.category} className={styles.group}>
              <p className={styles.category}>{s.category}</p>
              <div className={styles.tags}>
                {s.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
