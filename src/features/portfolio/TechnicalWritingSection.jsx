import { technicalWriting } from '../../data/writing'
import styles from './TechnicalWritingSection.module.css'

export default function TechnicalWritingSection() {
  return (
    <section id={technicalWriting.id} tabIndex={-1} className={`section ${styles.writing}`}>
      <div className="container">
        <p className="section-title">{technicalWriting.title}</p>
        <p className={styles.subtitle}>{technicalWriting.subtitle}</p>
        <div className={styles.subsections}>
          {technicalWriting.subsections.map((sub) => (
            <div key={sub.title} className={styles.subsection}>
              <h3 className={styles.subHeading}>{sub.title}</h3>
              <div className={styles.list}>
                {sub.items.map((item) => (
                  <article key={item.title} className={styles.card}>
                    <h4 className={styles.title}>{item.title}</h4>
                    <p className={styles.description}>{item.description}</p>
                    <div className={styles.cardLinks}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.cardLink}
                      >
                        {item.linkLabel} ↗
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
