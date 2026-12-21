import { certs } from '../../data/certifications'
import styles from './CertificationsSection.module.css'

export default function CertificationsSection() {
  return (
    <section id="certifications" tabIndex={-1} className={`section ${styles.certifications}`}>
      <div className="container">
        <p className="section-title">Certifications</p>
        <div className={styles.groups}>
          {certs.map((group) => (
            <div key={group.category} className={styles.group}>
              <h3 className={styles.category}>{group.category}</h3>
              <ul className={styles.list}>
                {group.items.map((item) => (
                  <li key={item.title} className={styles.item}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.link}
                      >
                        <span>{item.title}</span>
                        <span className={styles.viewLink}>View ↗</span>
                      </a>
                    ) : (
                      <span className={styles.plainTitle}>{item.title}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
