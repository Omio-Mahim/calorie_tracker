import React, { useState } from 'react'
import styles from './FoodEntryForm.module.css'
import { getTodayYMD } from '../utils/dateHelpers'
import { useToasts } from '../hooks/useToasts'

const MEAL_OPTIONS = ['breakfast', 'lunch', 'dinner', 'snack']

export default function FoodEntryForm({ onAdd, defaultDate }) {
  // Accessible quick logging form. Inputs use semantic attributes and simple validation.
  const { addToast } = useToasts()
  const [name, setName] = useState('')
  const [calories, setCalories] = useState('')
  const [mealType, setMealType] = useState('breakfast')
  const [protein, setProtein] = useState('')
  const [carbs, setCarbs] = useState('')
  const [fat, setFat] = useState('')
  const [date, setDate] = useState(defaultDate || getTodayYMD())
  const [error, setError] = useState(null)

  const reset = () => {
    setName('')
    setCalories('')
    setMealType('breakfast')
    setProtein('')
    setCarbs('')
    setFat('')
    setDate(defaultDate || getTodayYMD())
    setError(null)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setError(null)
    const calNum = Number(calories)
    if (!name.trim()) return setError('Please enter a food name')
    if (Number.isNaN(calNum) || calNum < 0) return setError('Calories must be a non-negative number')

    try {
      onAdd({ name, calories: calNum, mealType, protein: Number(protein) || 0, carbs: Number(carbs) || 0, fat: Number(fat) || 0, date })
      reset()
      // show a small confirmation toast
      try { addToast({ message: `Added ${name} (${calNum} kcal)`, duration: 3000 }) } catch (err) {}
    } catch (err) {
      setError(err.message || 'Failed to add entry')
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} aria-label="Add food entry">
      <div className={styles.row}>
        <input
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Food name"
          aria-label="Food name"
          autoComplete="off"
        />
        <input
          className={styles.input}
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          placeholder="Calories"
          inputMode="decimal"
          type="number"
          step="0.1"
          min="0"
          aria-label="Calories"
        />
      </div>

      <div className={styles.row}>
        <select className={styles.select} value={mealType} onChange={(e) => setMealType(e.target.value)} aria-label="Meal type">
          {MEAL_OPTIONS.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <input className={styles.input} type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Date" />
      </div>

      <div className={styles.rowSmall}>
        <input className={styles.small} value={protein} onChange={(e) => setProtein(e.target.value)} placeholder="Protein (g)" inputMode="decimal" aria-label="Protein in grams" />
        <input className={styles.small} value={carbs} onChange={(e) => setCarbs(e.target.value)} placeholder="Carbs (g)" inputMode="decimal" aria-label="Carbohydrates in grams" />
        <input className={styles.small} value={fat} onChange={(e) => setFat(e.target.value)} placeholder="Fat (g)" inputMode="decimal" aria-label="Fat in grams" />
      </div>

      {error && <div className={styles.error} role="alert">{error}</div>}

      <div className={styles.actions}>
        <button className={styles.add} type="submit" aria-label="Add food entry">Add Food</button>
      </div>
    </form>
  )
}
