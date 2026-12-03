import { useEffect, useState } from 'react'
import { numberSystemLessons } from './numberSystemLessons'
import { vocabularyLessons, grammarLessons, type VocabularyLessonContent } from './englishLessons'
import type { LessonContent, PracticeQuestion } from './types'
import { getLessonProgress, getProgress, getQuizAttempts, saveLessonProgress, saveQuizAttempt } from './learningService'
import './Student.css'

export type StudentView = 'dashboard' | 'target-math' | 'target-english' | 'profile' | `lesson:${string}`

type StudentAppProps = {
  email: string
  onSignOut: () => void
}

const mathCategories = [
  ['Number System', 'number-system'], ['Basic Operations', 'basic-operations'],
  ['Fractions and Decimals', 'fractions-decimals'], ['Percentages', 'percentages'],
  ['Ratios and Proportions', 'ratios-proportions'], ['Pre-Algebra', 'pre-algebra'],
  ['Algebra', 'algebra'], ['Geometry', 'geometry'],
]

const englishCategories = [
  ['Vocabulary', 'vocabulary'], ['Grammar', 'grammar'], ['Reading', 'reading'],
  ['Listening', 'listening'], ['Writing', 'writing'], ['Speaking', 'speaking'],
]

function QuestionCard({ question, answer, onAnswer }: { question: PracticeQuestion; answer?: number; onAnswer: (value: number) => void }) {
  return <article className="question-card">
    <h4>{question.prompt}</h4>
    <div className="question-options">
      {question.options.map((option, index) => <button
        type="button"
        key={option}
        className={`question-option ${answer === index ? (index === question.answer ? 'correct' : 'incorrect') : ''}`}
        onClick={() => onAnswer(index)}
        disabled={answer !== undefined}
      >{String.fromCharCode(65 + index)}. {option}</button>)}
    </div>
    {answer !== undefined && <p className={`answer-feedback ${answer === question.answer ? 'correct-text' : 'incorrect-text'}`}>
      {answer === question.answer ? 'Correct. ' : 'Not quite. '}{question.explanation}
    </p>}
  </article>
}

export default function StudentApp({ email, onSignOut }: StudentAppProps) {
  const [view, setView] = useState<StudentView>('dashboard')
  const [menuOpen, setMenuOpen] = useState(false)
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({})
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [completedCount, setCompletedCount] = useState(0)
  const [quizCount, setQuizCount] = useState(0)

  const allLessons: LessonContent[] = [...numberSystemLessons, ...vocabularyLessons, ...grammarLessons]
  const activeLesson = view.startsWith('lesson:')
    ? allLessons.find(lesson => lesson.slug === view.slice(7))
    : undefined

  const navigate = (next: StudentView) => {
    setView(next)
    setPracticeAnswers({})
    setQuizAnswers({})
    setQuizSubmitted(false)
    setCompleted(false)
    setSaveMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const submitQuiz = async () => {
    if (!activeLesson) return
    const score = activeLesson.quiz.reduce((total, question) => total + (quizAnswers[question.id] === question.answer ? 1 : 0), 0)
    setQuizSubmitted(true)

    try {
      const orderedAnswers = activeLesson.quiz.map(question => quizAnswers[question.id] ?? -1)
      await saveQuizAttempt(activeLesson.slug, orderedAnswers, score, activeLesson.quiz.length)
      await saveLessonProgress(activeLesson.slug, 'completed')
      setCompleted(true)
      setSaveMessage(`Quiz score: ${score}/${activeLesson.quiz.length}. Your result has been saved.`)
    } catch (error) {
      setSaveMessage(error instanceof Error ? error.message : 'Unable to save your lesson result.')
    }
  }

  const completeLesson = async () => {
    if (!activeLesson) return
    try {
      await saveLessonProgress(activeLesson.slug, 'completed')
      setCompleted(true)
      setSaveMessage('Lesson marked as completed.')
    } catch (error) {
      setSaveMessage(error instanceof Error ? error.message : 'Unable to save lesson progress.')
    }
  }

  useEffect(() => {
    Promise.all([getProgress(), getQuizAttempts()]).then(([progress, attempts]) => {
      setCompletedCount(progress.filter(item => item.status === 'completed').length)
      setQuizCount(attempts.length)
    }).catch(() => {
      setCompletedCount(0)
      setQuizCount(0)
    })
  }, [])

  useEffect(() => {
    if (!activeLesson) return
    saveLessonProgress(activeLesson.slug, 'in_progress').catch(() => undefined)
    getLessonProgress(activeLesson.slug).then(progress => {
      setCompleted(progress?.status === 'completed')
    }).catch(() => setCompleted(false))
  }, [activeLesson?.slug])

  return <div className="student-shell">
    <aside className={`student-sidebar ${menuOpen ? 'open' : ''}`}>
      <button className="student-brand" type="button" onClick={() => navigate('dashboard')}><span className="brand-mark">TL</span><strong>Target <b>Learning</b></strong></button>
      <nav className="student-nav" aria-label="Student navigation">
        <button className={view === 'dashboard' ? 'active' : ''} onClick={() => navigate('dashboard')}><span>⌂</span>Dashboard</button>
        <button className={view === 'target-math' || view.startsWith('lesson:') ? 'active' : ''} onClick={() => navigate('target-math')}><span>∑</span>Target Math</button>
        <button className={view === 'target-english' ? 'active' : ''} onClick={() => navigate('target-english')}><span>A</span>Target English</button>
        <button className={view === 'profile' ? 'active' : ''} onClick={() => navigate('profile')}><span>◎</span>Profile</button>
      </nav>
      <button className="student-signout" type="button" onClick={onSignOut}>Log out</button>
    </aside>

    <main className="student-main">
      <header className="student-topbar">
        <button type="button" className="student-menu" aria-label="Toggle student navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <span>Student workspace</span>
      </header>

      {view === 'dashboard' && <div className="workspace-content">
        <div className="workspace-heading"><div><span>Dashboard</span><h1>Continue learning</h1></div><p>{email}</p></div>
        <div className="student-course-grid">
          <article className="student-course-card"><div className="course-symbol">Σ</div><div><span>Mathematics</span><h2>Target Math</h2><p>8 learning categories</p></div><button type="button" onClick={() => navigate('target-math')}>Open course</button></article>
          <article className="student-course-card english"><div className="course-symbol">EN</div><div><span>Language</span><h2>Target English</h2><p>6 learning categories</p></div><button type="button" onClick={() => navigate('target-english')}>Open course</button></article>
        </div>
        <section className="student-section"><div className="student-section-heading"><h2>Learning overview</h2></div><div className="overview-grid"><article><span>Available courses</span><strong>2</strong></article><article><span>Lessons completed</span><strong>{completedCount}</strong></article><article><span>Quiz attempts</span><strong>{quizCount}</strong></article></div></section>
      </div>}

      {view === 'target-math' && <div className="workspace-content">
        <div className="workspace-heading"><div><span>Target Math</span><h1>Mathematics course</h1></div></div>
        <div className="category-grid"><article className="category-card number-system-card"><span>NS</span><div><h2>Number System</h2><p>7 beginner lessons available</p></div><div className="lesson-list-links">{numberSystemLessons.map(lesson => <button type="button" key={lesson.slug} onClick={() => navigate(`lesson:${lesson.slug}`)}>Open: {lesson.title}</button>)}</div></article>{mathCategories.filter(([,slug]) => slug !== 'number-system').map(([title]) => <article className="category-card locked-category" key={title}><span>{title.slice(0,2)}</span><div><h2>{title}</h2><p>Lesson content coming soon</p></div><button type="button" className="locked" disabled>Unavailable</button></article>)}</div>
      </div>}

      {view === 'target-english' && <div className="workspace-content">
        <div className="workspace-heading"><div><span>Target English</span><h1>English course</h1></div></div>
        <div className="category-grid"><article className="category-card"><span>VO</span><div><h2>Vocabulary</h2><p>3 lessons available</p></div><div className="lesson-list-links">{vocabularyLessons.map(lesson => <button type="button" key={lesson.slug} onClick={() => navigate(`lesson:${lesson.slug}`)}>Open: {lesson.title}</button>)}</div></article><article className="category-card"><span>GR</span><div><h2>Grammar</h2><p>6 lessons available</p></div><div className="lesson-list-links">{grammarLessons.map(lesson => <button type="button" key={lesson.slug} onClick={() => navigate(`lesson:${lesson.slug}`)}>Open: {lesson.title}</button>)}</div></article>{englishCategories.filter(([,slug]) => slug !== 'vocabulary' && slug !== 'grammar').map(([title]) => <article className="category-card locked-category" key={title}><span>{title.slice(0,2)}</span><div><h2>{title}</h2><p>Lesson content coming soon</p></div><button type="button" className="locked" disabled>Unavailable</button></article>)}</div>
      </div>}

      {view === 'profile' && <div className="workspace-content">
        <div className="workspace-heading"><div><span>Profile</span><h1>Student account</h1></div></div>
        <section className="profile-card"><div className="profile-avatar">{email.charAt(0).toUpperCase()}</div><div><span>Email address</span><strong>{email}</strong></div><button type="button" className="btn outline" onClick={onSignOut}>Log out</button></section>
      </div>}

      {activeLesson && <div className="lesson-layout">
        <aside className="lesson-sidebar"><button type="button" onClick={() => navigate(numberSystemLessons.includes(activeLesson) ? 'target-math' : 'target-english')}>← Course categories</button><span>{activeLesson.title}</span><strong>{completed ? 'Completed' : 'In progress'}</strong></aside>
        <article className="lesson-content">
          <header><span>{numberSystemLessons.includes(activeLesson) ? 'Target Math' : 'Target English'} · Beginner</span><h1>{activeLesson.title}</h1><p>{activeLesson.description}</p></header>
          <section><h2>Learning objectives</h2><ul className="objective-list">{activeLesson.objectives.map(objective => <li key={objective}>✓ {objective}</li>)}</ul></section>
          {'vocabulary' in activeLesson && <section><h2>Vocabulary words</h2><div className="vocabulary-grid">{(activeLesson as VocabularyLessonContent).vocabulary.map((item: {word:string;cefr:string;partOfSpeech:string;pronunciation:string;definition:string;examples:string[];synonyms:string[];antonyms:string[];wordForms:string[];collocations:string[];commonMistakes:string}) => <article className="vocabulary-card" key={item.word}><div><h3>{item.word}</h3><span>{item.cefr} · {item.partOfSpeech} · {item.pronunciation}</span></div><p><strong>Definition:</strong> {item.definition}</p><p><strong>Examples:</strong></p><ul>{item.examples.map((example:string) => <li key={example}>{example}</li>)}</ul><p><strong>Synonyms:</strong> {item.synonyms.join(', ') || 'None listed'}</p>{item.antonyms.length > 0 && <p><strong>Antonyms:</strong> {item.antonyms.join(', ')}</p>}<p><strong>Word forms:</strong> {item.wordForms.join(', ') || 'No additional forms listed'}</p><p><strong>Common collocations:</strong> {item.collocations.join(', ') || 'No specific collocation listed'}</p>{item.commonMistakes && <p><strong>Usage guidance:</strong> {item.commonMistakes}</p>}</article>)}</div></section>}
          {'exercises' in activeLesson && activeLesson.exercises && <section><h2>Vocabulary exercises</h2>{activeLesson.exercises.map((exercise,index) => <article className="question-card vocabulary-exercise" key={exercise.id}><h4>{index+1}. {exercise.prompt}</h4>{exercise.kind==='multiple-choice' ? <div className="question-options">{exercise.options?.map((option,optionIndex)=><button type="button" className="question-option" key={option} onClick={(event)=>{const isCorrect=optionIndex===exercise.answer;event.currentTarget.classList.toggle('correct',isCorrect);event.currentTarget.classList.toggle('incorrect',!isCorrect);const feedback=event.currentTarget.parentElement?.nextElementSibling as HTMLElement|null;if(feedback)feedback.textContent=`${isCorrect?'Correct. ':'Not quite. '}${exercise.explanation}`}}>{option}</button>)}</div> : <form className="fill-exercise" onSubmit={(event)=>{event.preventDefault();const input=event.currentTarget.elements.namedItem('answer') as HTMLInputElement;const normalized=input.value.trim().toLowerCase();const correct=String(exercise.answer).toLowerCase();const feedback=event.currentTarget.querySelector('.fill-feedback');if(feedback)feedback.textContent=`${normalized===correct?'Correct. ':'Not quite. '}${exercise.explanation}`}}><label><span>Answer</span><input name="answer" type="text" aria-label="Exercise answer" /></label><button type="submit" className="btn outline">Check answer</button></form>}<p className="answer-feedback fill-feedback"></p></article>)}</section>}
          <section><h2>Explanation</h2>{activeLesson.explanation.map(section => <div className="explanation-block" key={section.title}><h3>{section.title}</h3><p>{section.text}</p></div>)}</section>
          <section><h2>Examples</h2><div className="example-grid">{activeLesson.examples.map(example => <article key={example.prompt}><strong>{example.prompt}</strong><p>{example.solution}</p></article>)}</div></section>
          <section><h2>Practice</h2>{activeLesson.practice.map(question => <QuestionCard key={question.id} question={question} answer={practiceAnswers[question.id]} onAnswer={value => setPracticeAnswers(previous => ({...previous,[question.id]:value}))}/>)}</section>
          <section><h2>Quiz</h2>{activeLesson.quiz.map(question => <QuestionCard key={question.id} question={question} answer={quizSubmitted ? quizAnswers[question.id] : undefined} onAnswer={value => setQuizAnswers(previous => ({...previous,[question.id]:value}))}/>)}</section>
          {activeLesson.summary && <section><h2>Lesson summary</h2><ul className="objective-list">{activeLesson.summary.map(item => <li key={item}>✓ {item}</li>)}</ul></section>}
          <div className="lesson-actions">{!quizSubmitted ? <button type="button" className="btn primary" onClick={submitQuiz} disabled={Object.keys(quizAnswers).length !== activeLesson.quiz.length}>Submit quiz</button> : <button type="button" className="btn primary" onClick={completeLesson}>{completed ? 'Completed' : 'Mark lesson complete'}</button>}</div>
          {saveMessage && <p className="save-message" role="status">{saveMessage}</p>}
        </article>
      </div>}
    </main>
  </div>
}
