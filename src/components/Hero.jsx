import React from 'react'
import { useAvatarScene } from '../hooks/useAvatarScene.js'
import styles from './Hero.module.css'

const tags = ['JavaScript', 'TypeScript', 'React', 'Three.js', 'Vite', 'UI/UX']
const activeTags = new Set(['JavaScript', 'TypeScript', 'React'])

export default function Hero() {
  const canvasRef = useAvatarScene()

  return (
    <section id="hero" className={styles.hero}>

      <div className={styles.text}>
        <p className="section-label">// PLAYER_PROFILE LOADED</p>

        <h1 className={`${styles.name} glitch`}>
          NAOMI<br /><span>RAYMOND</span>
        </h1>

        <p className={styles.role}>[ MID-LEVEL FRONT-END DEVELOPER ]</p>

        <p className={styles.bio}>
          Years of experience crafting modern, responsive, and user-centered
          digital experiences. Specializing in React, TypeScript, and
          interactive 3D web tech.
        </p>

        <div className={styles.tags}>
          {tags.map((tag) => (
            <span
              key={tag}
              className={`${styles.tag} ${activeTags.has(tag) ? styles.tagActive : ''}`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className={styles.btns}>
          <button
            className="btn-primary"
            onClick={() => window.open('/naomi-cv.pdf', '_blank')}
          >
            INITIATE_DOWNLOAD
          </button>
          <button
            className="btn-ghost"
            onClick={() => window.open('https://github.com/Ojuju288', '_blank')}
          >
            VIEW GITHUB
          </button>
        </div>
      </div>

      <div className={styles.canvasWrap}>
        <canvas ref={canvasRef} className={styles.canvas} />
        <div className={styles.hud}>
          <span>HP ████████ 100%</span>
          <span>[ MOUSE TO ROTATE ]</span>
          <span>LVL.9 REACT</span>
        </div>
      </div>

    </section>
  )
}