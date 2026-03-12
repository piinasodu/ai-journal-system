import { useEffect, useState } from "react"
import { getInsights } from "../api/api"

export default function Insights() {

  const [insights, setInsights] = useState<any>(null)

  useEffect(() => {
    load()
  }, [])

  const load = async () => {
    const data = await getInsights("123")
    setInsights(data)
  }

  if (!insights) return null

  return (
    <div>

      <h2>Insights</h2>

      <p>Total Entries: {insights.totalEntries}</p>
      <p>Top Emotion: {insights.topEmotion}</p>
      <p>Most Used Ambience: {insights.mostUsedAmbience}</p>
      <p>Keywords: {insights.recentKeywords.join(", ")}</p>

    </div>
  )
}