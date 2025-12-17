import React from 'react'
import { useCalories } from '../hooks/useCalories'
import FoodEntryForm from '../components/FoodEntryForm'
import DailySummary from '../components/DailySummary'
import { getTodayYMD } from '../utils/dateHelpers'

export default function Dashboard() {
  const { addEntry, getEntriesForDate, settings, deleteEntry } = useCalories()
  const today = getTodayYMD()
  const entries = getEntriesForDate(today)

  return (
    <div>
      <h2>Dashboard</h2>

      <section style={{ marginBottom: 12 }}>
        <div className="card">
          <FoodEntryForm onAdd={addEntry} defaultDate={today} />
        </div>
      </section>

      <section>
        <h3 className="sectionTitle">Today's summary</h3>
        <div className="card">
          <DailySummary entries={entries} goal={settings.dailyGoal} onDelete={deleteEntry} date={today} />
        </div>
      </section>
    </div>
  )
}
