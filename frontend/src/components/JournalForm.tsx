import { useState } from "react"
import { createJournal } from "../api/api"

export default function JournalForm({ refresh }: any) {

  const [text, setText] = useState("")
  const [ambience, setAmbience] = useState("forest")

  const submit = async () => {

    await createJournal({
      userId: "123",
      ambience,
      text
    })

    setText("")
    refresh()
  }

  return (
    <div>

      <h2>Write Journal</h2>

      <select
        value={ambience}
        onChange={(e) => setAmbience(e.target.value)}
      >
        <option value="forest">Forest</option>
        <option value="ocean">Ocean</option>
        <option value="mountain">Mountain</option>
      </select>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={submit}>
        Submit
      </button>

    </div>
  )
}