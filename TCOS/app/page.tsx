import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ClipboardList, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="mx-auto max-w-5xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-foreground mb-4">TALENT CRITERIA ONLINE SYSTEM</h1>
          <p className="text-xl text-muted-foreground">Professional competition management and scoring</p>
        </div>

        <div className="max-w-2xl mx-auto mb-6">
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="bg-primary text-primary-foreground">
              <div className="flex items-center gap-3">
                <ClipboardList className="h-8 w-8" />
                <div>
                  <CardTitle className="text-2xl">Judge Scoring</CardTitle>
                  <CardDescription className="text-primary-foreground/90">Login and score contestants</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-muted-foreground mb-6">
                Access the judge interface to score contestants. Login with your credentials, select scores, and lock
                them in when ready.
              </p>
              <Link href="/judge">
                <Button className="w-full text-lg py-6 bg-primary hover:bg-primary/90 text-primary-foreground">
                  Go to Judge Scoring
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-lg">
          <CardHeader className="bg-secondary text-secondary-foreground">
            <div className="flex items-center gap-3">
              <Users className="h-6 w-6" />
              <CardTitle>How It Works</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="bg-primary/20 text-primary rounded-full w-10 h-10 flex items-center justify-center font-bold mb-3">
                  1
                </div>
                <h3 className="font-semibold text-foreground mb-2">Judges Login</h3>
                <p className="text-sm text-muted-foreground">
                  Judges login with their credentials to access the scoring interface
                </p>
              </div>
              <div>
                <div className="bg-accent/60 text-primary rounded-full w-10 h-10 flex items-center justify-center font-bold mb-3">
                  2
                </div>
                <h3 className="font-semibold text-foreground mb-2">Select & Lock Scores</h3>
                <p className="text-sm text-muted-foreground">
                  Judges select scores for each contestant and lock them in when ready
                </p>
              </div>
              <div>
                <div className="bg-secondary text-secondary-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold mb-3">
                  3
                </div>
                <h3 className="font-semibold text-foreground mb-2">Scores Are Final</h3>
                <p className="text-sm text-muted-foreground">
                  Once locked, scores cannot be changed and are permanently recorded
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
