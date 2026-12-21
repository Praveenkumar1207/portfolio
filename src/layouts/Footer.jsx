import { profile } from '../data/profile'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.name}>{profile.name}</p>
        <p className={styles.copy}>
          © {new Date().getFullYear()} · {profile.location}
        </p>
      </div>
    </footer>
  )
}
