"use client"

import React from "react"
import ReactDOM from "react-dom"

const { useState } = React

// Sample contestant data
const SAMPLE_CONTESTANTS = [
  { id: 1, number: 1, name: "Sarah Johnson", category: "Vocal Performance" },
  { id: 2, number: 2, name: "Michael Chen", category: "Dance" },
  { id: 3, number: 3, name: "Emma Rodriguez", category: "Instrumental" },
  { id: 4, number: 4, name: "James Williams", category: "Vocal Performance" },
  { id: 5, number: 5, name: "Olivia Brown", category: "Dance" },
  { id: 6, number: 6, name: "Daniel Martinez", category: "Comedy" },
  { id: 7, number: 7, name: "Sophia Davis", category: "Vocal Performance" },
  { id: 8, number: 8, name: "Ethan Wilson", category: "Magic" },
  { id: 9, number: 9, name: "Ava Taylor", category: "Dance" },
  { id: 10, number: 10, name: "Noah Anderson", category: "Instrumental" },
]

function App() {
  const [contestants] = useState(SAMPLE_CONTESTANTS)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [judgeName, setJudgeName] = useState("")
  const [scores, setScores] = useState({})
  const [message, setMessage] = useState(null)

  const currentContestant = contestants[currentIndex]
  const currentScore = currentContestant ? scores[currentContestant.id] : undefined

  function handleScoreSelect(scoreValue) {
    if (!judgeName.trim()) {
      setMessage({ type: "error", text: "Please enter your judge name first" })
      return
    }

    setScores((prev) => ({ ...prev, [currentContestant.id]: scoreValue }))
    setMessage({ type: "success", text: `Score ${scoreValue} submitted for ${currentContestant.name}!` })

    setTimeout(() => {
      if (currentIndex < contestants.length - 1) {
        setCurrentIndex(currentIndex + 1)
        setMessage(null)
      }
    }, 800)
  }

  function goToPrevious() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setMessage(null)
    }
  }

  function goToNext() {
    if (currentIndex < contestants.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setMessage(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Judge Scoring</h1>
          <p className="text-slate-600">Use arrow buttons to navigate, tap a score to submit</p>
        </div>

        <div className="card shadow-lg mb-6">
          <div className="card-content">
            <div className="space-y-2">
              <label htmlFor="judge-name" className="block text-lg font-medium text-slate-900">
                Judge Name
              </label>
              <input
                id="judge-name"
                type="text"
                placeholder="Enter your name"
                value={judgeName}
                onChange={(e) => setJudgeName(e.target.value)}
                className="input text-lg"
              />
            </div>
          </div>
        </div>

        <div className="card shadow-lg">
          <div className="card-header bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <div className="flex items-center justify-between">
              <button
                onClick={goToPrevious}
                disabled={currentIndex === 0}
                className="button button-ghost text-white"
                style={{ padding: "0.5rem" }}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <div className="text-center flex-1">
                <h2 className="text-3xl font-bold mb-1">Contestant #{currentContestant?.number}</h2>
                <p className="text-blue-50 text-xl">{currentContestant?.name}</p>
                {currentContestant?.category && (
                  <p className="text-blue-100 text-sm mt-1">{currentContestant.category}</p>
                )}
              </div>

              <button
                onClick={goToNext}
                disabled={currentIndex === contestants.length - 1}
                className="button button-ghost text-white"
                style={{ padding: "0.5rem" }}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <div className="text-center mt-2">
              <p className="text-blue-100 text-sm">
                Contestant {currentIndex + 1} of {contestants.length}
              </p>
            </div>
          </div>

          <div className="card-content">
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-semibold text-slate-900">Select Score</h3>
                {currentScore !== undefined && (
                  <p className="text-green-600 mt-2 font-medium">Current score: {currentScore}</p>
                )}
              </div>

              <div className="grid grid-cols-6 gap-3">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((scoreValue) => (
                  <button
                    key={scoreValue}
                    onClick={() => handleScoreSelect(scoreValue)}
                    disabled={!judgeName.trim()}
                    className={`score-button ${currentScore === scoreValue ? "selected" : ""}`}
                  >
                    {scoreValue}
                  </button>
                ))}
              </div>

              {message && (
                <div className={`alert ${message.type === "error" ? "alert-error" : "alert-success"}`}>
                  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    {message.type === "success" ? (
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    ) : (
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    )}
                  </svg>
                  <div>{message.text}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex gap-2 justify-center flex-wrap">
            {contestants.map((contestant, index) => (
              <button
                key={contestant.id}
                onClick={() => {
                  setCurrentIndex(index)
                  setMessage(null)
                }}
                className={`contestant-dot ${
                  index === currentIndex ? "active" : scores[contestant.id] !== undefined ? "scored" : "unscored"
                }`}
                title={`${contestant.name}${scores[contestant.id] !== undefined ? ` - Score: ${scores[contestant.id]}` : ""}`}
              >
                {contestant.number}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

ReactDOM.render(<App />, document.getElementById("root"))
