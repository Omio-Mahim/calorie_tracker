import React from 'react'
import { groupByMeal } from '../utils/calorieCalculations'
import styles from './FoodList.module.css'
import { friendlyDateLabel } from '../utils/dateHelpers'
import { useToasts } from '../hooks/useToasts'
import { useCalories } from '../hooks/useCalories'

const MEAL_COLORS = {
  breakfast: '#FFB474',
  lunch: '#FFD27F',
  dinner: '#A0D995',
  snack: '#9ED3FF',
}

export default function FoodList({ entries = [], onDelete, date }) {
  const groups = groupByMeal(entries)
  const { addToast } = useToasts()
  const { requestDeleteEntry, undoDeleteEntry } = useCalories()

  const handleDelete = (entry) => {
    const removed = requestDeleteEntry(entry.id)
    if (!removed) return

    addToast({
      message: `Deleted ${removed.name} (${removed.calories} kcal)`,
      duration: 6000,
      actionLabel: 'Undo',
      action: () => undoDeleteEntry(removed.id),
    })
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>{friendlyDateLabel(date)}</div>
      {Object.keys(groups).length === 0 && <div className={styles.empty}>No entries for this day</div>}

      {['breakfast', 'lunch', 'dinner', 'snack'].map((meal) => (
        <div key={meal} className={styles.mealSection}>
          <div className={styles.mealTitle}>{meal}</div>
          {(groups[meal] || []).map((e) => (
            <div key={e.id} className={styles.entryRow}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className={styles.accent} style={{ background: MEAL_COLORS[meal] }} />
                <div>
                  <div className={styles.name}>{e.name}</div>
                  <div className={styles.meta}>{e.calories} kcal · P{e.protein}g C{e.carbs}g F{e.fat}g</div>
                </div>
              </div>

              <button
                className={styles.del}
                aria-label={`Delete ${e.name}`}
                onClick={() => handleDelete(e)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
