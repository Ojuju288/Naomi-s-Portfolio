import React from 'react'
import { education } from '../data/portfolio.js'
import styles from './LoreKnowledge.module.css'

export default function LoreKnowledge() {
  return (
    <section id="education" className={styles.section}>
      <p className="section-label">// LORE_KNOWLEDGE</p>
      <h2 className="section-title">Unlocked Knowledge</h2>
      <div className={styles.grid}>
        {education.map(({ icon, school, degree, year }) => (
          <div key={school} className={styles.card}>
            <div className={styles.icon}>{icon}</div>
            <div className={styles.school}>{school}</div>
            <div className={styles.degree}>{degree}</div>
            <div className={styles.year}>{year}</div>
          </div>
        ))}
      </div>
    </section>
  )
}