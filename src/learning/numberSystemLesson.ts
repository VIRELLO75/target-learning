import type { LessonContent } from './types'

export const numberSystemLesson: LessonContent = {
  slug: 'number-system',
  title: 'Number System',
  description: 'Understand how natural numbers, whole numbers, integers, rational numbers, irrational numbers and real numbers are related.',
  objectives: [
    'Distinguish the six major number sets.',
    'Classify a given number into the appropriate set.',
    'Explain the relationship between number sets.',
    'Use examples to justify number classification.',
  ],
  explanation: [
    { title: 'Natural Numbers', text: 'Natural numbers are the counting numbers: 1, 2, 3, 4, and so on. They begin at 1 and continue without end.' },
    { title: 'Whole Numbers', text: 'Whole numbers contain all natural numbers and zero: 0, 1, 2, 3, and so on.' },
    { title: 'Integers', text: 'Integers include positive whole numbers, negative whole numbers and zero: …, −3, −2, −1, 0, 1, 2, 3, …' },
    { title: 'Rational Numbers', text: 'Rational numbers can be written as a fraction p/q, where p and q are integers and q is not zero. Terminating and repeating decimals are rational.' },
    { title: 'Irrational Numbers', text: 'Irrational numbers cannot be written as a fraction of two integers. Their decimal representations neither terminate nor repeat.' },
    { title: 'Real Numbers', text: 'Real numbers include both rational and irrational numbers. They form the number line used throughout real-world measurement and school mathematics.' },
  ],
  examples: [
    { prompt: 'Which number set does 7 belong to?', solution: 'Natural, whole, integer, rational and real. It is not irrational.' },
    { prompt: 'Is −4 a whole number?', solution: 'No. −4 is an integer, rational number and real number, but it is not a whole number.' },
    { prompt: 'Where does √2 belong?', solution: '√2 is an irrational number and therefore also a real number.' },
  ],
  practice: [
    { id: 'p1', prompt: 'Which number is a natural number?', options: ['0', '7', '−3', '1/2'], answer: 1, explanation: '7 is a positive counting number, so it is natural.' },
    { id: 'p2', prompt: 'Which number is an integer but not a whole number?', options: ['6', '−2', '0', '3.5'], answer: 1, explanation: '−2 is negative, so it is an integer but not a whole number.' },
    { id: 'p3', prompt: 'Which number is rational?', options: ['√3', 'π', '0.25', '√5'], answer: 2, explanation: '0.25 = 1/4, so it can be written as a fraction of integers.' },
  ],
  quiz: [
    { id: 'q1', prompt: 'Which set contains −8?', options: ['Only natural numbers', 'Only whole numbers', 'Integers', 'Irrational numbers'], answer: 2, explanation: '−8 is negative, so it belongs to integers and is also rational and real.' },
    { id: 'q2', prompt: 'Which number is irrational?', options: ['0.75', '3/4', '√7', '−12'], answer: 2, explanation: '√7 has a non-terminating, non-repeating decimal and cannot be written as a fraction of integers.' },
    { id: 'q3', prompt: 'Which statement is true?', options: ['Every whole number is natural', 'Every integer is whole', 'Every irrational number is real', 'Every rational number is irrational'], answer: 2, explanation: 'Irrational numbers are included in the set of real numbers.' },
    { id: 'q4', prompt: 'What is 0?', options: ['Natural only', 'Whole, integer, rational and real', 'Irrational', 'Not a real number'], answer: 1, explanation: 'Zero is a whole number, integer, rational number and real number, but it is not natural in the standard counting-number definition.' },
  ],
}
