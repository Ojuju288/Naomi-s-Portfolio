import React from 'react'
import { useRobotScene } from '../hooks/useRobotScene.js'
import styles from './Contact.module.css'

export default function Contact() {
  const canvasRef = useRobotScene()

  return (
    <section id="contact" className={styles.section}>
      <p className="section-label">// INITIATE_CONTACT</p>
      <h2 className="section-title">Open to Quests</h2>

      <div className={styles.wrap}>
        <div className={styles.robotWrap}>
          <canvas ref={canvasRef} className={styles.robotCanvas} />
        </div>

        <div className={styles.info}>
          <p className={styles.desc}>
            Available for freelance projects, collaborations,
            and full-time opportunities. Let's build something great.
          </p>
          <div className={styles.links}>
            <button
              className="btn-primary"
              onClick={() => window.open('/naomi-cv.pdf', '_blank')}
            >
              VIEW MY CV
            </button>
            <button
              className="btn-ghost"
              onClick={() => window.open('https://github.com/Ojuju288', '_blank')}
            >
              GitHub ↗
            </button>
          </div>
          <div className={styles.contactDetails}>
            <p className={styles.contactItem}>
              <span className={styles.contactLabel}>// PHONE</span>
              +234 815 462 1765
            </p>
            <p className={styles.contactItem}>
              <span className={styles.contactLabel}>// LOCATION</span>
              Lagos, Nigeria
            </p>
            <p className={styles.contactItem}>
              <span className={styles.contactLabel}>// STATUS</span>
              <span className={styles.available}>● Available for hire</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}