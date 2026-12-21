import { codingProfiles } from '../../data/codingProfiles'
import styles from './CodingProfilesSection.module.css'

export default function CodingProfilesSection() {
  return (
    <section id="coding-profiles" tabIndex={-1} className={`section ${styles.codingProfiles}`}>
      <div className="container">
        <p className="section-title">Coding Profiles</p>
        <div className={styles.grid}>
          {codingProfiles.map((item) =>
            item.href ? (
              <a
                key={item.platform}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={styles.card}
              >
                <div className={styles.cardTop}>
                  <h3 className={styles.platform}>{item.platform}</h3>
                  <span className={styles.linkText}>Profile ↗</span>
                </div>
                <p className={styles.stat}>{item.stat}</p>
                {item.detail && <p className={styles.detail}>{item.detail}</p>}
              </a>
            ) : (
              <div key={item.platform} className={styles.card}>
                <div className={styles.cardTop}>
                  <h3 className={styles.platform}>{item.platform}</h3>
                </div>
                <p className={styles.stat}>{item.stat}</p>
                {item.detail && <p className={styles.detail}>{item.detail}</p>}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}
