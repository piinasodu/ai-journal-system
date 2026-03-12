import { useEffect, useState } from "react"
import { getEntries } from "./api/api"
import JournalForm from "./components/JournalForm"
import JournalList from "./components/JounalList"
import Insights from "./components/JournalInsights"

export default function App() {

  const [entries, setEntries] = useState([])

  const loadEntries = async () => {
    const data = await getEntries("123")
    setEntries(data)
  }

  useEffect(() => {
    loadEntries()
  }, [])

  return (
    <div>

      <h1>AI Journal</h1>

      <JournalForm refresh={loadEntries} />

      <JournalList entries={entries} />

      <Insights />

    </div>
  )
}