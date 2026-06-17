import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copy}>
        © 2026 NAOMI RAYMOND — ALL RIGHTS RESERVED
      </span>
      <span className={styles.ref}>
        REF: <span className={styles.name}>MERCY ADAOBI</span> — adaobimercychioma@gmail.com
      </span>
    </footer>
  )
}