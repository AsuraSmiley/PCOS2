"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { UserPlus } from "lucide-react"

const CATEGORIES = ["Talent Show", "Robotics", "Quiz Bee", "Other"]

export default function RegisterPage() {
  const [name, setName] = useState("")
  const [studentId, setStudentId] = useState("")
  const [course, setCourse] = useState("")
  const [campus, setCampus] = useState("")
  const [talent, setTalent] = useState("")
  const [category, setCategory] = useState("") // Added category state
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()

    try {
      const { error: insertError } = await supabase.from("contestants").insert([
        {
          name,
          student_id: studentId,
          course,
          campus,
          talent,
          category, // Added category to submission
        },
      ])

      if (insertError) throw insertError

      // Success - redirect to results page
      router.push("/results")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to register")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-2">Contestant Registration</h1>
          <p className="text-muted-foreground">Sign up to showcase your talent</p>
        </div>

        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <UserPlus className="h-6 w-6 text-primary" />
              Register Now
            </CardTitle>
            <CardDescription>Enter your details to participate in the competition</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-medium">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="border-input focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="studentId" className="text-foreground font-medium">
                  Student ID Number
                </Label>
                <Input
                  id="studentId"
                  type="text"
                  placeholder="Enter your student ID"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                  className="border-input focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="course" className="text-foreground font-medium">
                  Course
                </Label>
                <Input
                  id="course"
                  type="text"
                  placeholder="Enter your course (e.g., Computer Science, Business)"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  required
                  className="border-input focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="campus" className="text-foreground font-medium">
                  Campus
                </Label>
                <Input
                  id="campus"
                  type="text"
                  placeholder="Enter your campus location"
                  value={campus}
                  onChange={(e) => setCampus(e.target.value)}
                  required
                  className="border-input focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category" className="text-foreground font-medium">
                  Event Category
                </Label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select a category</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <p className="text-sm text-muted-foreground">Choose the event category you're competing in</p>
              </div>

              {category === "Talent Show" && (
                <div className="space-y-2">
                  <Label htmlFor="talent" className="text-foreground font-medium">
                    Your Talent
                  </Label>
                  <Textarea
                    id="talent"
                    placeholder="Describe what you will perform (e.g., singing, dancing, magic, comedy)"
                    value={talent}
                    onChange={(e) => setTalent(e.target.value)}
                    required
                    rows={4}
                    className="border-input focus:border-primary resize-none"
                  />
                  <p className="text-sm text-muted-foreground">Tell us about your performance or talent</p>
                </div>
              )}

              {error && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-6 text-lg"
              >
                {isLoading ? "Registering..." : "Register as Contestant"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
