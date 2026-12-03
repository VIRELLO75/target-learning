import { supabase } from '../lib/supabase'
import type { LessonProgress, QuizAttempt } from './types'

export async function getLessonBySlug(slug: string) {
  if (!supabase) return null

  const { data, error } = await supabase
    .from('lessons')
    .select('id, slug, title, description, learning_objectives, explanation, examples, practice_questions, quiz_questions')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle()

  if (error) throw error
  return data
}

export async function getProgress(): Promise<LessonProgress[]> {
  if (!supabase) return []

  const { data, error } = await supabase
    .from('lesson_progress')
    .select('lesson_id,status,completed_at')

  if (error) throw error
  return data ?? []
}

export async function getQuizAttempts(): Promise<QuizAttempt[]> {
  if (!supabase) return []

  const { data, error } = await supabase
    .from('quiz_attempts')
    .select('lesson_id,score,total_questions,submitted_at')
    .order('submitted_at', { ascending: false })

  if (error) throw error
  return data ?? []
}

async function getLessonId(slug: string) {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { data, error } = await supabase.from('lessons').select('id').eq('slug', slug).maybeSingle()
  if (error) throw error
  if (!data) throw new Error('This lesson is not available yet.')
  return data.id
}

export async function saveLessonProgress(lessonSlug: string, status: 'in_progress' | 'completed') {
  if (!supabase) return

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('You must be signed in.')

  const lessonId = await getLessonId(lessonSlug)
  const { error } = await supabase.from('lesson_progress').upsert({
    user_id: user.id,
    lesson_id: lessonId,
    status,
    completed_at: status === 'completed' ? new Date().toISOString() : null,
    updated_at: new Date().toISOString(),
  }, { onConflict: 'user_id,lesson_id' })

  if (error) throw error
}

export async function saveQuizAttempt(lessonSlug: string, answers: number[], score: number, total: number) {
  if (!supabase) return

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('You must be signed in.')

  const lessonId = await getLessonId(lessonSlug)

  const { error } = await supabase.from('quiz_attempts').insert({
    user_id: user.id,
    lesson_id: lessonId,
    answers,
    score,
    total_questions: total,
  })

  if (error) throw error
}

export async function getLessonProgress(slug: string): Promise<LessonProgress | null> {
  if (!supabase) return null

  const lessonId = await getLessonId(slug)
  const { data, error } = await supabase
    .from('lesson_progress')
    .select('lesson_id,status,completed_at')
    .eq('lesson_id', lessonId)
    .maybeSingle()

  if (error) throw error
  return data
}
