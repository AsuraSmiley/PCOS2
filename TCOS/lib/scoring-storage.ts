export interface Contestant {
  id: string
  number: number
  name: string
  category: string
}

export interface Score {
  id: string
  contestant_id: string
  judge_name: string
  score: number
  timestamp: number
  locked: boolean
}

const STORAGE_KEY = "talent_scoring_data"

export const CONTESTANTS: Contestant[] = [
  { id: "1", number: 1, name: "Sarah Johnson", category: "Talent Show" },
  { id: "2", number: 2, name: "Michael Chen", category: "Robotics" },
  { id: "3", number: 3, name: "Emma Rodriguez", category: "Talent Show" },
  { id: "4", number: 4, name: "James Williams", category: "Quiz Bee" },
  { id: "5", number: 5, name: "Olivia Brown", category: "Talent Show" },
  { id: "6", number: 6, name: "Daniel Kim", category: "Robotics" },
  { id: "7", number: 7, name: "Sophia Martinez", category: "Quiz Bee" },
  { id: "8", number: 8, name: "Ethan Davis", category: "Talent Show" },
]

interface ScoringData {
  scores: Score[]
  lastUpdated: number
}

export const JUDGES = [
  { id: "judge1", username: "judge1", password: "judge123" },
  { id: "judge2", username: "judge2", password: "judge123" },
  { id: "judge3", username: "judge3", password: "judge123" },
  { id: "judge4", username: "judge4", password: "judge123" },
  { id: "judge5", username: "judge5", password: "judge123" },
  { id: "judge6", username: "judge6", password: "judge123" },
]

export function validateJudge(username: string, password: string): { id: string; username: string } | null {
  const judge = JUDGES.find((j) => j.username === username && j.password === password)
  if (judge) {
    return { id: judge.id, username: judge.username }
  }
  return null
}

export function saveJudgeSession(judgeId: string, username: string): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem("judge_session", JSON.stringify({ id: judgeId, username }))
  } catch (error) {
    console.error("Error saving judge session:", error)
  }
}

export function getJudgeSession(): { id: string; username: string } | null {
  if (typeof window === "undefined") return null
  try {
    const session = localStorage.getItem("judge_session")
    if (!session) return null
    return JSON.parse(session)
  } catch (error) {
    console.error("Error reading judge session:", error)
    return null
  }
}

export function clearJudgeSession(): void {
  if (typeof window === "undefined") return
  try {
    localStorage.removeItem("judge_session")
  } catch (error) {
    console.error("Error clearing judge session:", error)
  }
}

export function getScores(): Score[] {
  if (typeof window === "undefined") return []

  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return []

    const parsed: ScoringData = JSON.parse(data)
    return parsed.scores || []
  } catch (error) {
    console.error("Error reading scores:", error)
    return []
  }
}

export function saveScore(contestantId: string, judgeName: string, score: number, locked = false): void {
  if (typeof window === "undefined") return

  try {
    const existingScores = getScores()

    const existingScore = existingScores.find((s) => s.contestant_id === contestantId && s.judge_name === judgeName)

    if (existingScore && existingScore.locked) {
      console.warn("Cannot update locked score")
      return
    }

    const filteredScores = existingScores.filter(
      (s) => !(s.contestant_id === contestantId && s.judge_name === judgeName),
    )

    const newScore: Score = {
      id: `${Date.now()}-${Math.random()}`,
      contestant_id: contestantId,
      judge_name: judgeName,
      score: score,
      timestamp: Date.now(),
      locked: locked,
    }

    const updatedScores = [...filteredScores, newScore]

    const data: ScoringData = {
      scores: updatedScores,
      lastUpdated: Date.now(),
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))

    window.dispatchEvent(new Event("storage"))
  } catch (error) {
    console.error("Error saving score:", error)
  }
}

export function clearAllScores(): void {
  if (typeof window === "undefined") return

  try {
    localStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new Event("storage"))
  } catch (error) {
    console.error("Error clearing scores:", error)
  }
}

export function getLastUpdated(): number {
  if (typeof window === "undefined") return 0

  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return 0

    const parsed: ScoringData = JSON.parse(data)
    return parsed.lastUpdated || 0
  } catch (error) {
    return 0
  }
}
