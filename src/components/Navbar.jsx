import React from 'react'
import { navLinks } from '../data/portfolio.js'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>NR_PORTFOLIO.EXE</div>
      <ul className={styles.links}>
        {navLinks.map(({ label, href }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}