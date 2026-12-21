import { howIWork } from '../../data/howIWork'
import styles from './HowIWorkSection.module.css'

export default function HowIWorkSection() {
  return (
    <section id="how-i-work" tabIndex={-1} className={`section ${styles.howIWork}`}>
      <div className="container">
        <p className="section-title">How I work</p>
        <div className={styles.grid}>
          {howIWork.map((principle, i) => (
            <div key={principle} className={styles.card}>
              <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
              <p className={styles.text}>{principle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
