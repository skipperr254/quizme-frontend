import { CheckIcon, StarIcon } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const OPTIONS = [
  { label: "Carbon dioxide", correct: true },
  { label: "Oxygen", correct: false },
  { label: "Nitrogen", correct: false },
  { label: "Hydrogen", correct: false },
]

function QuizCardMock() {
  return (
    <div className="relative mx-auto w-full max-w-xs -rotate-2">
      <Card className="shadow-xl">
        <CardHeader>
          <p className="font-mono text-xs tracking-wide text-muted-foreground">
            QUESTION 4 OF 10
          </p>
          <p className="pt-1 font-heading text-lg leading-snug">
            Which gas do plants absorb from the air to photosynthesize?
          </p>
        </CardHeader>
        <CardContent className="space-y-2">
          {OPTIONS.map((option) => (
            <div
              key={option.label}
              className={
                option.correct
                  ? "flex items-center justify-between rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-sm font-medium text-primary"
                  : "flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm text-foreground"
              }
            >
              {option.label}
              {option.correct && <CheckIcon className="size-4" />}
            </div>
          ))}
        </CardContent>
      </Card>
      <div className="absolute -right-4 -top-4 flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground shadow-md">
        <StarIcon className="size-3.5 fill-current" />6 in a row
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:py-28">
      <div className="space-y-6">
        <h1 className="text-balance font-heading text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
          Know it. <span className="text-primary">Prove it.</span>
        </h1>
        <p className="max-w-md text-lg text-muted-foreground">
          QuizMe turns what you're learning into quizzes you can actually test
          yourself with — so you find out what stuck before it counts.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link to="/sign-up" />}
          >
            Get started
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link to="/sign-in" />}
          >
            Sign in
          </Button>
        </div>
      </div>
      <QuizCardMock />
    </section>
  )
}
