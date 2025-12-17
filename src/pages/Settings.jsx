import React, { useState } from 'react'
import { useCalories } from '../hooks/useCalories'

export default function Settings() {
  const { settings, updateDailyGoal } = useCalories()
  const [goal, setGoal] = useState(settings.dailyGoal || 2000)

  const save = () => {
    const g = Number(goal)
    if (!Number.isFinite(g) || g <= 0) return alert('Please enter a positive number')
    updateDailyGoal(g)
    alert('Daily goal updated')
  }

  return (
    <div>
      <h2>Settings</h2>
      <div style={{ maxWidth: 420 }}>
        <label style={{ display: 'block', marginBottom: 8 }}>
          Daily calorie goal
          <input value={goal} onChange={(e) => setGoal(e.target.value)} style={{ marginLeft: 8, padding: 6, width: 120 }} inputMode="numeric" />
        </label>
        <div>
          <button onClick={save} style={{ background: '#2d9cdb', color: '#fff', padding: '8px 12px', border: 'none', borderRadius: 6 }}>Save</button>
        </div>
      </div>
    </div>
  )
}
