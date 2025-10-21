"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle2, AlertCircle, ChevronLeft, ChevronRight, Lock, LogOut } from "lucide-react"
import { saveScore, getScores, getJudgeSession, clearJudgeSession } from "@/lib/scoring-storage"
import { createClient } from "@/lib/supabase/client"

type Contestant = {
  id: string
  name: string
  category: string
  student_id: string
}

const JUDGE_CATEGORY_MAP: Record<string, string> = {
  judge1: "Talent Show",
  judge2: "Talent Show",
  judge3: "Robotics",
  judge4: "Robotics",
  judge5: "Quiz Bee",
  judge6: "Quiz Bee",
}

export default function JudgePage() {
  const router = useRouter()
  const [contestants, setContestants] = useState<Contestant[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [judgeSession, setJudgeSession] = useState<{ id: string; username: string } | null>(null)
  const [selectedScore, setSelectedScore] = useState<number | null>(null)
  const [lockedScores, setLockedScores] = useState<Record<string, { score: number; locked: boolean }>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [isLoadingContestants, setIsLoadingContestants] = useState(true)

  useEffect(() => {
    const session = getJudgeSession()
    if (!session) {
      router.push("/judge/login")
    } else {
      setJudgeSession(session)
      fetchContestants(session.username)
    }
  }, [router])

  const fetchContestants = async (judgeUsername: string) => {
    try {
      const supabase = createClient()
      const assignedCategory = JUDGE_CATEGORY_MAP[judgeUsername]

      if (!assignedCategory) {
        console.error("Judge not assigned to a category")
        setIsLoadingContestants(false)
        return
      }

      const { data, error } = await supabase.from("contestants").select("*").eq("category", assignedCategory)

      if (error) {
        console.error("Error fetching contestants:", error)
        setIsLoadingContestants(false)
        return
      }

      setContestants(data || [])
      setIsLoadingContestants(false)
    } catch (err) {
      console.error("Error fetching contestants:", err)
      setIsLoadingContestants(false)
    }
  }

  useEffect(() => {
    if (!judgeSession) return

    const allScores = getScores()
    const myScores: Record<string, { score: number; locked: boolean }> = {}

    allScores.forEach((score) => {
      if (score.judge_name === judgeSession.username) {
        myScores[score.contestant_id] = { score: score.score, locked: score.locked }
      }
    })

    setLockedScores(myScores)
  }, [judgeSession])

  useEffect(() => {
    const currentContestant = contestants[currentIndex]
    if (currentContestant && lockedScores[currentContestant.id]) {
      setSelectedScore(lockedScores[currentContestant.id].score)
    } else {
      setSelectedScore(null)
    }
    setMessage(null)
  }, [currentIndex, contestants, lockedScores])

  function handleScoreSelect(scoreValue: number) {
    const currentContestant = contestants[currentIndex]
    if (!currentContestant || !judgeSession) return

    if (lockedScores[currentContestant.id]?.locked) {
      setMessage({ type: "error", text: "Score is locked and cannot be changed" })
      return
    }

    setSelectedScore(scoreValue)
    setMessage(null)
  }

  function handleLockScore() {
    if (selectedScore === null) {
      setMessage({ type: "error", text: "Please select a score first" })
      return
    }

    const currentContestant = contestants[currentIndex]
    if (!currentContestant || !judgeSession) return

    if (lockedScores[currentContestant.id]?.locked) {
      setMessage({ type: "error", text: "Score is already locked" })
      return
    }

    setIsLoading(true)
    setMessage(null)

    setTimeout(() => {
      saveScore(currentContestant.id, judgeSession.username, selectedScore, true)

      setLockedScores((prev) => ({
        ...prev,
        [currentContestant.id]: { score: selectedScore, locked: true },
      }))

      setMessage({ type: "success", text: `Score ${selectedScore} locked for ${currentContestant.name}!` })
      setIsLoading(false)

      setTimeout(() => {
        if (currentIndex < contestants.length - 1) {
          setCurrentIndex(currentIndex + 1)
        }
      }, 1000)
    }, 300)
  }

  function handleLogout() {
    clearJudgeSession()
    router.push("/judge/login")
  }

  function goToPrevious() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  function goToNext() {
    if (currentIndex < contestants.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const currentContestant = contestants[currentIndex]
  const currentScoreData = currentContestant ? lockedScores[currentContestant.id] : undefined
  const isCurrentLocked = currentScoreData?.locked || false

  if (!judgeSession) {
    return null
  }

  if (isLoadingContestants) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <p className="text-center text-slate-600">Loading contestants...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (contestants.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <p className="text-center text-slate-600">
              No contestants registered in your assigned category yet. Check back soon!
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-700">
              Category: <span className="font-semibold text-blue-600">{JUDGE_CATEGORY_MAP[judgeSession.username]}</span>
            </span>
          </div>
          <Button onClick={handleLogout} variant="outline" size="lg">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>

        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                onClick={goToPrevious}
                disabled={currentIndex === 0}
                className="text-white hover:bg-white/20 disabled:opacity-30"
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>

              <div className="text-center flex-1">
                <CardTitle className="text-3xl mb-1">Contestant #{currentIndex + 1}</CardTitle>
                <CardDescription className="text-blue-50 text-xl">{currentContestant?.name}</CardDescription>
                {currentContestant?.category && (
                  <p className="text-blue-100 text-sm mt-1">{currentContestant.category}</p>
                )}
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={goToNext}
                disabled={currentIndex === contestants.length - 1}
                className="text-white hover:bg-white/20 disabled:opacity-30"
              >
                <ChevronRight className="h-8 w-8" />
              </Button>
            </div>

            <div className="text-center mt-2">
              <p className="text-blue-100 text-sm">
                Contestant {currentIndex + 1} of {contestants.length}
              </p>
            </div>
          </CardHeader>

          <CardContent className="pt-8 pb-8">
            <div className="space-y-4">
              {isCurrentLocked && (
                <Alert className="bg-green-50 border-green-200">
                  <Lock className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800 font-semibold">
                    Score locked: {currentScoreData.score} - Cannot be changed
                  </AlertDescription>
                </Alert>
              )}

              <div className="text-center mb-6">
                <p className="text-2xl font-semibold text-slate-900 mb-2">
                  {isCurrentLocked ? "Locked Score" : "Select Score"}
                </p>
                {selectedScore !== null && !isCurrentLocked && (
                  <p className="text-blue-600 text-lg font-medium">Selected: {selectedScore}</p>
                )}
              </div>

              <div className="grid grid-cols-6 gap-3">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((scoreValue) => (
                  <Button
                    key={scoreValue}
                    onClick={() => handleScoreSelect(scoreValue)}
                    disabled={isLoading || isCurrentLocked}
                    className={`h-20 text-2xl font-bold transition-all ${
                      selectedScore === scoreValue
                        ? "bg-blue-600 hover:bg-blue-700 ring-4 ring-blue-300"
                        : isCurrentLocked && currentScoreData.score === scoreValue
                          ? "bg-green-600 hover:bg-green-700 ring-4 ring-green-300"
                          : "bg-gradient-to-br from-slate-400 to-slate-500 hover:from-slate-500 hover:to-slate-600"
                    }`}
                  >
                    {scoreValue}
                  </Button>
                ))}
              </div>

              {!isCurrentLocked && (
                <Button
                  onClick={handleLockScore}
                  disabled={isLoading || selectedScore === null}
                  className="w-full h-16 text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  <Lock className="h-5 w-5 mr-2" />
                  Lock Score
                </Button>
              )}

              {message && (
                <Alert variant={message.type === "error" ? "destructive" : "default"} className="mt-6">
                  {message.type === "success" ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <AlertCircle className="h-4 w-4" />
                  )}
                  <AlertDescription>{message.text}</AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="mt-6">
          <div className="flex gap-2 justify-center flex-wrap">
            {contestants.map((contestant, index) => {
              const scoreData = lockedScores[contestant.id]
              const isLocked = scoreData?.locked || false

              return (
                <button
                  key={contestant.id}
                  onClick={() => {
                    setCurrentIndex(index)
                    setMessage(null)
                  }}
                  className={`w-10 h-10 rounded-full font-semibold transition-all relative ${
                    index === currentIndex
                      ? "bg-blue-600 text-white ring-4 ring-blue-300"
                      : isLocked
                        ? "bg-green-500 text-white"
                        : scoreData
                          ? "bg-yellow-400 text-slate-900"
                          : "bg-slate-300 text-slate-700 hover:bg-slate-400"
                  }`}
                  title={`${contestant.name}${scoreData ? ` - Score: ${scoreData.score}${isLocked ? " (Locked)" : " (Not Locked)"}` : ""}`}
                >
                  {index + 1}
                  {isLocked && <Lock className="h-3 w-3 absolute -top-1 -right-1 bg-white rounded-full p-0.5" />}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
