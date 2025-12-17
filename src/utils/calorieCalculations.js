// Nutrition calculation helpers

// Sum calories across entries array
export function totalCalories(entries = []) {
  return entries.reduce((s, e) => s + (Number(e.calories) || 0), 0)
}

// Sum macros across entries array
export function totalMacros(entries = []) {
  return entries.reduce(
    (acc, e) => {
      acc.protein += Number(e.protein) || 0
      acc.carbs += Number(e.carbs) || 0
      acc.fat += Number(e.fat) || 0
      return acc
    },
    { protein: 0, carbs: 0, fat: 0 },
  )
}

// Group entries by meal type
export function groupByMeal(entries = []) {
  return entries.reduce((acc, e) => {
    acc[e.mealType] = acc[e.mealType] || []
    acc[e.mealType].push(e)
    return acc
  }, {})
}
