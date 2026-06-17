import React from 'react'
import { skills } from '../data/portfolio.js'
import { useInView } from '../hooks/useInView.js'
import styles from './SkillTree.module.css'

function SkillCard({ name, level, pct, animate }) {
  return (
    <div className={styles.card}>
      <div className={styles.skillName}>{name}</div>
      <div className={styles.barWrap}>
        <div className={styles.bar}>
          <div
            className={styles.fill}
            style={{ width: animate ? `${pct}%` : '0%' }}
          />
        </div>
        <div className={styles.level}>{level}</div>
      </div>
    </div>
  )
}

export default function SkillTree() {
  const { ref, inView } = useInView(0.2)

  return (
    <section id="skills" className={styles.section} ref={ref}>
      <p className="section-label">// SKILL_TREE</p>
      <h2 className="section-title">Abilities Unlocked</h2>
      <div className={styles.grid}>
        {skills.map((s) => (
          <SkillCard key={s.name} {...s} animate={inView} />
        ))}
      </div>
    </section>
  )
}