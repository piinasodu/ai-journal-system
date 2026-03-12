import { useState } from "react"
import { analyzeEntry } from "../api/api"

export default function JournalList({ entries }: any) {

  const [analysis, setAnalysis] = useState<any>(null)

  const analyze = async (entry: any) => {

    const result = await analyzeEntry({
      journalId: entry.id,
      text: entry.text
    })

    setAnalysis(result)
  }

  return (
    <div>

      <h2>Previous Entries</h2>

      {entries.map((entry: any) => (

        <div key={entry.id}>

          <p>{entry.text}</p>
          <button onClick={() => analyze(entry)}>
            Analyze
          </button>

        </div>

      ))}

      {analysis && (
        <div>

          <h3>Analysis</h3>

          <p>Emotion: {analysis.emotion}</p>
          <p>Keywords: {analysis.keywords.join(", ")}</p>
          <p>{analysis.summary}</p>

        </div>
      )}

    </div>
  )
}