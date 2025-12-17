import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import { getTodayYMD, formatDateToYMD } from '../utils/dateHelpers'

const ENTRIES_KEY = 'calorie_entries_v1'
const SETTINGS_KEY = 'calorie_settings_v1'

// Seed example entries for first run
// Notes: entries are modeled per date (YYYY-MM-DD) in local time to avoid timezone drift when grouping days.
// Each entry stores simple nutrition fields (calories + optional macros) so totals can be computed efficiently.
const seedEntries = [
  {
    id: 'seed-1',
    name: 'Oatmeal with banana',
    calories: 320,
    mealType: 'breakfast',
    protein: 8,
    carbs: 54,
    fat: 6,
    date: getTodayYMD(),
    createdAt: new Date().toISOString(),
  },
  {
    id: 'seed-2',
    name: 'Grilled chicken salad',
    calories: 420,
    mealType: 'lunch',
    protein: 35,
    carbs: 12,
    fat: 20,
    date: getTodayYMD(),
    createdAt: new Date().toISOString(),
  },
]

const CaloriesContext = createContext(null)

export function CaloriesProvider({ children }) {
  const [entries, setEntries] = useState(() => {
    try {
      const raw = localStorage.getItem(ENTRIES_KEY)
      if (!raw) return seedEntries
      return JSON.parse(raw)
    } catch (err) {
      console.error('Failed to load entries', err)
      return seedEntries
    }
  })

  const [settings, setSettings] = useState(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY)
      if (!raw) return { dailyGoal: 2000 }
      return JSON.parse(raw)
    } catch (err) {
      console.error('Failed to load settings', err)
      return { dailyGoal: 2000 }
    }
  })

  // Persist entries
  useEffect(() => {
    try {
      localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries))
    } catch (err) {
      console.error('Failed to save entries', err)
    }
  }, [entries])

  // Persist settings
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    } catch (err) {
      console.error('Failed to save settings', err)
    }
  }, [settings])

  const addEntry = useCallback((data) => {
    // Basic validation: calories cannot be negative
    const calories = Number(data.calories)
    if (Number.isNaN(calories) || calories < 0) {
      throw new Error('Calories must be a non-negative number')
    }

    const entry = {
      id: String(Date.now()) + Math.random().toString(36).slice(2, 8),
      name: String(data.name || '').trim(),
      calories,
      mealType: data.mealType || 'snack',
      protein: data.protein ? Number(data.protein) : 0,
      carbs: data.carbs ? Number(data.carbs) : 0,
      fat: data.fat ? Number(data.fat) : 0,
      date: data.date || formatDateToYMD(new Date()),
      createdAt: new Date().toISOString(),
    }

    setEntries((prev) => [entry, ...prev])
  }, [])

  const deleteEntry = useCallback((id) => {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const updateDailyGoal = useCallback((goal) => {
    setSettings((s) => ({ ...s, dailyGoal: Number(goal) }))
  }, [])

  // Memoized computed maps
  const entriesByDate = useMemo(() => {
    return entries.reduce((acc, e) => {
      acc[e.date] = acc[e.date] || []
      acc[e.date].push(e)
      return acc
    }, {})
  }, [entries])

  const dates = useMemo(() => {
    // Sort dates descending
    return Object.keys(entriesByDate).sort((a, b) => (a < b ? 1 : -1))
  }, [entriesByDate])

  const getEntriesForDate = useCallback((date) => {
    return entriesByDate[date] ? [...entriesByDate[date]] : []
  }, [entriesByDate])

  const getTodayEntries = useCallback(() => getEntriesForDate(getTodayYMD()), [getEntriesForDate])

  const value = useMemo(() => ({
    entries,
    dates,
    settings,
    addEntry,
    deleteEntry,
    updateDailyGoal,
    getEntriesForDate,
    getTodayEntries,
  }), [entries, dates, settings, addEntry, deleteEntry, updateDailyGoal, getEntriesForDate, getTodayEntries])

  return <CaloriesContext.Provider value={value}>{children}</CaloriesContext.Provider>
}

export function useCalories() {
  const ctx = useContext(CaloriesContext)
  if (!ctx) throw new Error('useCalories must be used within CaloriesProvider')
  return ctx
}
