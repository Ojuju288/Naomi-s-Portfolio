import React, { useState, useRef, useEffect } from 'react'
import { useAvatarScene } from '../hooks/useAvatarScene.js'
import styles from './Hero.module.css'

const tags = ['JavaScript', 'TypeScript', 'Three.js', 'Node.js', 'Express.js']
const activeTags = new Set(['JavaScript', 'TypeScript', 'React'])

const DEMO_LINKS = [
  { label: 'KRYPT — Streetwear Store', url: 'https://krypt-7nvltrkgv-ojuju288s-projects.vercel.app/' },
  { label: 'Earthie — Realtime Chat', url: 'https://earthie.onrender.com/' },
  { label: 'Exhibit — Design Platform', url: 'https://exhibit-iota.vercel.app/' },
]

export default function Hero() {
  const canvasRef = useAvatarScene()
  const [demoOpen, setDemoOpen] = useState(false)
  const demoWrapRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (demoWrapRef.current && !demoWrapRef.current.contains(e.target)) {
        setDemoOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <section id="hero" className={styles.hero}>

      <div className={styles.text}>
        <p className="section-label">// PLAYER_PROFILE LOADED</p>

        <h1 className={`${styles.name} glitch`}>
          NAOMI<br /><span>RAYMOND</span>
        </h1>

        <p className={styles.role}>[ FULL STACK WEB DEVELOPER ]</p>

        <p className={styles.bio}>
          Years of experience crafting modern, responsive, and user-centered
          digital experiences. Specializing in React, TypeScript, Node.js and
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

          <div className={styles.demoWrap} ref={demoWrapRef}>
            <button
              className="btn-ghost"
              onClick={() => setDemoOpen((v) => !v)}
            >
              VIEW DEMO
            </button>

            {demoOpen && (
              <div className={styles.demoDropdown}>
                {DEMO_LINKS.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.demoLink}
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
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