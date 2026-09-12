import React from 'react'
import styles from './PlayerStats.module.css'

const stats = [
  { label: '// CLASS',        value: 'Full-Stack Dev',  sub: 'Full-Stack Capable'  },
  { label: '// YEARS_ACTIVE', value: '3+',             sub: 'In the field'        },
  { label: '// GUILD',        value: 'Software Dev',   sub: 'OnlyDust / Freelance'},
  { label: '// SERVER',       value: 'Lagos, Nigeria', sub: 'Remote Ready'        },
]

export default function PlayerStats() {
  return (
    <div className={styles.wrap}>
      <div className={styles.grid}>
        {stats.map(({ label, value, sub }) => (
          <div key={label} className={styles.cell}>
            <div className={styles.label}>{label}</div>
            <div className={styles.value}>{value}</div>
            <div className={styles.sub}>{sub}</div>
          </div>
        ))}
      </div>
    </div>
  )
}