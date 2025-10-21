export interface Contestant {
  id: string
  name: string
  number: number
  category: string | null
  created_at: string
}

export interface Score {
  id: string
  contestant_id: string
  judge_name: string
  score: number
  criteria: string | null
  notes: string | null
  created_at: string
}

export interface ContestantWithScores extends Contestant {
  scores: Score[]
  average_score: number
  total_scores: number
}
