const API = "http://localhost:5000/api/journal"

export const createJournal = async (data: any) => {
  const res = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

  return res.json()
}

export const getEntries = async (userId: string) => {
  const res = await fetch(`${API}/${userId}`)
  return res.json()
}

export const analyzeEntry = async (data: any) => {
  const res = await fetch(`${API}/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

  return res.json()
}

export const getInsights = async (userId: string) => {
  const res = await fetch(`${API}/insights/${userId}`)
  return res.json()
}