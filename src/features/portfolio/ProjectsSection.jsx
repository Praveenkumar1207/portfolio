import { projects } from '../../data/projects'
import styles from './ProjectsSection.module.css'

export default function ProjectsSection() {
  return (
    <section id="projects" tabIndex={-1} className={`section ${styles.projects}`}>
      <div className="container">
        <p className="section-title">Projects</p>
        <div className={styles.list}>
          {projects.map((p) => (
            <article key={p.name} className={styles.card}>
              <div className={styles.cardHeader}>
                <div>
                  <h3 className={styles.projName}>
                    {p.name}
                    {p.subtitle && <span className={styles.subtitle}> — {p.subtitle}</span>}
                  </h3>
                  {p.period && <p className={styles.period}>{p.period}</p>}
                </div>
                {(p.live || p.github) && (
                  <div className={styles.cardLinks}>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className={styles.cardLink}>
                        Live Demo ↗
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" className={styles.cardLink}>
                        GitHub ↗
                      </a>
                    )}
                  </div>
                )}
              </div>

              <p className={styles.description}>{p.description}</p>

              <div className={styles.tags}>
                {p.stack.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
