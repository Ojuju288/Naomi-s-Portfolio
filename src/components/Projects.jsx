import React from 'react'
import { projects } from '../data/portfolio.js'
import styles from './Projects.module.css'

function ProjectCard({ name, desc, tags, color, link }) {
  return (
    <div className={styles.card} style={{ '--accent': color }}>
      <div className={styles.cardTop}>
        <div className={styles.dots}>
          <span /><span /><span />
        </div>
        <div className={styles.cardLabel}>// PROJECT</div>
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.desc}>{desc}</p>
        <div className={styles.tags}>
          {tags.map((t) => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
        </div>
      </div>
      <div className={styles.cardFooter}>
        <button
          className={styles.viewBtn}
          onClick={() => window.open(link, '_blank')}
        >
          VIEW CODE ↗
        </button>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <p className="section-label">// PROJECTS</p>
      <h2 className="section-title">Completed Quests</h2>
      <div className={styles.grid}>
        {projects.map((p) => (
          <ProjectCard key={p.name} {...p} />
        ))}
      </div>
    </section>
  )
}