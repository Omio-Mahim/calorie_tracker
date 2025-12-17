import React, { useEffect, useState } from 'react'
import styles from './CalorieProgress.module.css'

// Shows a compact progress bar with a clear numeric summary.
export default function CalorieProgress({ total, goal }) {
  const percent = goal > 0 ? Math.min((total / goal) * 100, 200) : 0
  const remaining = goal - total
  const isOver = remaining < 0
  const percentClamped = Math.max(0, percent)

  const ariaText = isOver ? `Exceeded by ${Math.abs(remaining)} kilocalories` : `${remaining} kilocalories remaining`

  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    // Pulse animation when total updates
    setPulse(true)
    const t = setTimeout(() => setPulse(false), 650)
    return () => clearTimeout(t)
  }, [total])

  return (
    <div className={styles.wrapper} role="region" aria-label="Daily calorie progress">
      <div className={styles.info}>
        <div className={styles.totals}>
          <strong>{total} kcal</strong>
          <span> / {goal} goal</span>
        </div>
        <div className={styles.state} aria-live="polite">{isOver ? `Exceeded by ${Math.abs(remaining)} kcal` : `${remaining} kcal remaining`}</div>
      </div>

      <div className={styles.barBackground} role="progressbar" aria-valuenow={total} aria-valuemin={0} aria-valuemax={goal} aria-valuetext={ariaText}>
        <div className={`${styles.bar} ${pulse ? styles.pulse : ''}`} style={{ width: `${percentClamped}%`, background: isOver ? '#e24b4b' : '' }} />
        {!isOver && <div className={styles.barOverlay} style={{ width: `${percentClamped}%` }} />}
      </div>
    </div>
  )
}
