export type PracticeQuestion = {
  id: string
  prompt: string
  options: string[]
  answer: number
  explanation: string
}

export type QuizQuestion = PracticeQuestion

export type LessonContent = {
  slug: string
  title: string
  description: string
  objectives: string[]
  explanation: { title: string; text: string }[]
  examples: { prompt: string; solution: string }[]
  practice: PracticeQuestion[]
  quiz: QuizQuestion[]
  summary?: string[]
  exercises?: VocabularyExercise[]
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced'
  formulas?: string[]
  realWorldApplications?: string[]
  commonMistakes?: string[]
}

export type LessonProgress = {
  lesson_id: string
  status: 'not_started' | 'in_progress' | 'completed'
  completed_at: string | null
}

export type QuizAttempt = {
  lesson_id: string
  score: number
  total_questions: number
  submitted_at: string
}

export type VocabularyItem = {
  word: string
  partOfSpeech: string
  cefr: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  pronunciation: string
  definition: string
  examples: string[]
  synonyms: string[]
  antonyms: string[]
  wordForms: string[]
  collocations: string[]
  commonMistakes: string
}

export type VocabularyExercise = {
  id: string
  kind: 'multiple-choice' | 'fill-in-the-blank'
  prompt: string
  options?: string[]
  answer: number | string
  explanation: string
}
