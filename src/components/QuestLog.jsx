import React from 'react'
import { experience } from '../data/portfolio.js'
import styles from './QuestLog.module.css'

function QuestItem({ role, company, period, color, points, isLast }) {
  return (
    <div className={styles.item}>
      <div className={styles.marker}>
        <div
          className={styles.dot}
          style={{
            background: color,
            boxShadow: color !== '#3d4460' ? `0 0 8px ${color}` : 'none'
          }}
        />
        {!isLast && <div className={styles.line} />}
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.role}>{role}</div>
          <div className={styles.period}>{period}</div>
        </div>
        <div className={styles.company}>▶ {company}</div>
        <ul className={styles.points}>
          {points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function QuestLog() {
  return (
    <section id="experience" className={styles.section}>
      <p className="section-label">// QUEST_LOG</p>
      <h2 className="section-title">Experience Gained</h2>
      <div className={styles.list}>
        {experience.map((exp, i) => (
          <QuestItem
            key={exp.role}
            {...exp}
            isLast={i === experience.length - 1}
          />
        ))}
      </div>
    </section>
  )
}