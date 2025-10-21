"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"
import { getScores } from "@/lib/scoring-storage"

interface Contestant {
  id: string
  name: string
  student_id: string
  category: string
}

interface ContestantResult {
  id: string
  name: string
  category: string
  totalScore: number
  scoreCount: number
  averageScore: number
}

interface CategoryResults {
  [key: string]: ContestantResult[]
}

export default function LiveResultsPage() {
  const [categoryResults, setCategoryResults] = useState<CategoryResults>({})
  const [lastUpdate, setLastUpdate] = useState(new Date())
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [allCategories, setAllCategories] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const updateResults = async () => {
      try {
        const supabase = createClient()

        const { data: contestants, error } = await supabase.from("contestants").select("*")

        if (error) {
          console.error("Error fetching contestants:", error)
          return
        }

        const scores = getScores()

        const grouped: CategoryResults = {}

        contestants?.forEach((contestant: Contestant) => {
          if (!grouped[contestant.category]) {
            grouped[contestant.category] = []
          }

          const totalScore = scores
            .filter((s) => s.contestant_id === contestant.id)
            .reduce((sum, s) => sum + s.score, 0)

          const scoreCount = scores.filter((s) => s.contestant_id === contestant.id).length

          grouped[contestant.category].push({
            id: contestant.id,
            name: contestant.name,
            category: contestant.category,
            totalScore,
            scoreCount,
            averageScore: scoreCount > 0 ? Math.round((totalScore / scoreCount) * 10) / 10 : 0,
          })
        })

        Object.keys(grouped).forEach((category) => {
          grouped[category].sort((a, b) => b.averageScore - a.averageScore)
        })

        setCategoryResults(grouped)
        setAllCategories(Object.keys(grouped).sort())
        setLastUpdate(new Date())
        setIsLoading(false)
      } catch (err) {
        console.error("Error updating results:", err)
        setIsLoading(false)
      }
    }

    // Initial load
    updateResults()

    // Poll for updates every 2 seconds
    const interval = setInterval(updateResults, 2000)

    // Listen for storage changes (when scores are saved)
    window.addEventListener("storage", updateResults)

    return () => {
      clearInterval(interval)
      window.removeEventListener("storage", updateResults)
    }
  }, [])

  const displayCategory = selectedCategory || (allCategories.length > 0 ? allCategories[0] : null)
  const displayResults = displayCategory ? categoryResults[displayCategory] || [] : []

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-8 max-w-5xl">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-4xl font-bold text-foreground text-balance mb-2">Competition Results</h1>
              <p className="text-muted-foreground text-lg">Live leaderboard by category</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span>Updated {lastUpdate.toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 max-w-5xl">
        {isLoading ? (
          <Card className="bg-card border border-border">
            <div className="p-6 text-center text-muted-foreground">Loading results...</div>
          </Card>
        ) : allCategories.length === 0 ? (
          <Card className="bg-card border border-border">
            <div className="p-6 text-center text-muted-foreground">No contestants registered yet. Check back soon!</div>
          </Card>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap gap-2">
              {allCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    displayCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {displayResults.length === 0 ? (
                <Card className="bg-card border border-border">
                  <div className="p-6 text-center text-muted-foreground">
                    No scores yet for {displayCategory}. Judges will start scoring soon!
                  </div>
                </Card>
              ) : (
                displayResults.map((result, index) => (
                  <Card
                    key={result.id}
                    className="bg-card border border-border hover:border-primary/40 transition-colors"
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-6 flex-wrap">
                        <div className="flex items-center gap-6">
                          <div className="flex items-center justify-center min-w-[60px]">
                            <span className="text-3xl font-bold text-muted-foreground">#{index + 1}</span>
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-foreground">{result.name}</h3>
                            <p className="text-sm text-muted-foreground">{result.category}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-3xl font-bold text-primary">{result.averageScore}</div>
                          <p className="text-xs text-muted-foreground">
                            {result.scoreCount > 0
                              ? `${result.scoreCount} judge${result.scoreCount !== 1 ? "s" : ""}`
                              : "No scores"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
