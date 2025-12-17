import React, { useMemo } from 'react'
import CalorieProgress from './CalorieProgress'
import { totalCalories, totalMacros } from '../utils/calorieCalculations'
import FoodList from './FoodList'
import styles from './DailySummary.module.css'

export default function DailySummary({ entries = [], goal = 2000, onDelete, date, displayEntries }) {
  // totals always reflect the full day entries; displayEntries can be used to filter what is shown in the list
  const total = useMemo(() => totalCalories(entries), [entries])
  const macros = useMemo(() => totalMacros(entries), [entries])

  return (
    <div className={styles.container}>
      <CalorieProgress total={total} goal={goal} />

      <div className={styles.totalsRow}>
        <div className={styles.macroItem}><strong>{macros.protein}g</strong><div className={styles.label}>Protein</div></div>
        <div className={styles.macroItem}><strong>{macros.carbs}g</strong><div className={styles.label}>Carbs</div></div>
        <div className={styles.macroItem}><strong>{macros.fat}g</strong><div className={styles.label}>Fat</div></div>
      </div>

      <FoodList entries={displayEntries || entries} onDelete={onDelete} date={date} />
    </div>
  )
}
