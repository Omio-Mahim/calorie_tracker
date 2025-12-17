import React, { useState, useMemo } from 'react'
import { useCalories } from '../hooks/useCalories'
import DailySummary from '../components/DailySummary'
import { friendlyDateLabel, getTodayYMD } from '../utils/dateHelpers'
import { totalCalories } from '../utils/calorieCalculations'

export default function History() {
  const { dates, getEntriesForDate, deleteEntry, settings } = useCalories()
  const [selectedDate, setSelectedDate] = useState(dates[0] || getTodayYMD())
  const [pickedDate, setPickedDate] = useState(selectedDate)
  const [search, setSearch] = useState('')

  // when dates change, ensure selectedDate remains valid
  React.useEffect(() => {
    if (!selectedDate && dates[0]) setSelectedDate(dates[0])
  }, [dates, selectedDate])

  // the full entries for the selected date (used for totals)
  const fullEntries = getEntriesForDate(selectedDate)

  // filtered entries for the list view based on search
  const filteredEntries = useMemo(() => {
    const q = (search || '').trim().toLowerCase()
    if (!q) return fullEntries
    return fullEntries.filter((e) => (e.name || '').toLowerCase().includes(q))
  }, [fullEntries, search])

  // Compute weekly aggregates (Mon-Sun for the week containing selectedDate)
  const weeklyData = useMemo(() => {
    const d = new Date(selectedDate.split('-').map(Number))
    const dayOfWeek = d.getDay() || 7 // 0=Sunday -> 7, 1=Monday -> 1
    const monday = new Date(d)
    monday.setDate(d.getDate() - (dayOfWeek - 1))

    const week = []
    for (let i = 0; i < 7; i++) {
      const date = new Date(monday)
      date.setDate(monday.getDate() + i)
      const ymd = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-')
      const dayEntries = getEntriesForDate(ymd)
      const cals = totalCalories(dayEntries)
      week.push({ ymd, cals, label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i] })
    }
    return week
  }, [selectedDate, getEntriesForDate])

  const onPickDate = (d) => {
    setPickedDate(d)
    setSelectedDate(d)
  }

  const maxWeeklyCal = Math.max(...weeklyData.map((w) => w.cals), settings.dailyGoal)

  return (
    <div>
      <h2>History</h2>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ minWidth: 200 }}>
          <div style={{ marginBottom: 10 }}>
            <input type="date" value={pickedDate} onChange={(e) => onPickDate(e.target.value)} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #ddd', color: '#062028' }} />
          </div>

          {dates.length === 0 && <div>No history yet</div>}
          {dates.map((d) => (
            <button key={d} style={{ display: 'block', width: '100%', textAlign: 'left', padding: 8, marginBottom: 6, borderRadius: 8, background: d === selectedDate ? '#c3f0ff' : '#fff', border: '1px solid #ddd', cursor: 'pointer', fontWeight: d === selectedDate ? 600 : 400, color: d === selectedDate ? '#123b3b' : '#666' }} onClick={() => { setSelectedDate(d); setPickedDate(d) }}>
              {friendlyDateLabel(d)}
            </button>
          ))}
        </div>

        <div style={{ flex: 1, minWidth: 300 }}>
          <div style={{ marginBottom: 12 }}>
            <input placeholder="Search food..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #ddd', color: '#062028' }} />
          </div>

          {selectedDate ? (
            <>
              <div className="card">
                <DailySummary entries={fullEntries} goal={settings.dailyGoal} onDelete={deleteEntry} date={selectedDate} displayEntries={filteredEntries} />
              </div>

              <div className="card" style={{ marginTop: 16, padding: '14px' }}>
                <h3 style={{ marginTop: 0, marginBottom: 12, color: '#123b3b' }}>Weekly trend</h3>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between', alignItems: 'flex-end', height: 140, marginBottom: 12 }}>
                  {weeklyData.map((w) => {
                    const barHeight = (w.cals / maxWeeklyCal) * 100
                    return (
                      <div key={w.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                        <div style={{ fontSize: '11px', fontWeight: 600, color: '#062028', minHeight: '14px' }}>{w.cals}</div>
                        <div style={{ width: '100%', height: 100, background: '#f0f6f4', borderRadius: '6px', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', boxShadow: 'inset 0 1px 0 #e0e0e0' }}>
                          <div style={{ width: '100%', height: `${barHeight}%`, background: barHeight > 85 ? 'linear-gradient(180deg,#e24b4b,#c21313)' : 'linear-gradient(180deg,#6f9cff,#1aa3a8)', borderRadius: '2px', transition: 'height 0.3s ease' }} />
                        </div>
                        <div style={{ fontSize: '11px', color: '#666', fontWeight: 600 }}>{w.label}</div>
                      </div>
                    )
                  })}
                </div>
                <div style={{ fontSize: '12px', color: '#666', textAlign: 'center' }}>Daily totals (kcal)</div>
              </div>
            </>
          ) : (
            <div>Select a date to review</div>
          )}
        </div>
      </div>
    </div>
  )
}
