import type { LessonContent, PracticeQuestion, QuizQuestion } from './types'

export type EnglishVocabularyItem = {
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

const word = (
  word: string,
  partOfSpeech: string,
  cefr: EnglishVocabularyItem['cefr'],
  pronunciation: string,
  definition: string,
  examples: string[],
  synonyms: string[],
  antonyms: string[] = [],
  wordForms: string[] = [],
  collocations: string[] = [],
  commonMistakes = ''
): EnglishVocabularyItem => ({ word, partOfSpeech, cefr, pronunciation, definition, examples, synonyms, antonyms, wordForms, collocations, commonMistakes })

export const everydayVocabulary: EnglishVocabularyItem[] = [
  word('morning','noun','A1','/ˈmɔːrnɪŋ/','the early part of the day, from sunrise until noon',['I go jogging in the morning.','The meeting is scheduled for Monday morning.','She has a quiet morning routine.'],['dawn','daybreak'],['evening','night'],['mornings'],['early morning','every morning'],'Do not say “in the mornings” when referring to one specific morning.'),
  word('evening','noun','A1','/ˈiːvnɪŋ/','the part of the day after afternoon and before night',['We eat dinner in the evening.','The evening was warm and peaceful.','Are you free this evening?'],['nightfall','dusk'],['morning'],['evenings'],['this evening','every evening']),
  word('breakfast','noun','A1','/ˈbrekfəst/','the first meal eaten in the morning',['Breakfast is served at seven.','She skipped breakfast and felt hungry.','We had fruit for breakfast.'],['morning meal'],[],['breakfasts','breakfasted'],['have breakfast','eat breakfast'],'Breakfast is an uncountable and a countable noun in context.'),
  word('neighbor','noun','A1','/ˈneɪbə(r)/','a person who lives near your home',['Our neighbor helps care for the garden.','I introduced myself to a new neighbor.','The neighbors held a street party.'],['resident','local'],[],['neighbors','neighborhood'],['next-door neighbor','friendly neighbor'],'Do not confuse neighbor with neighborhood.'),
  word('family','noun','A1','/ˈfæməli/','a group of people connected by birth, marriage or family relationships',['My family eats together on Sundays.','The family moved to a new city.','They have a large extended family.'],['household','relatives'],[],['families','family member'],['family member','family gathering'],'Family is singular when referring to the group as one unit.'),
  word('home','noun','A1','/hoʊm/','the place where a person lives',['They made their new house feel like home.','I walk home after class.','He works from home.'],['house','residence'],[],['homes','homelike','homeless'],['at home','go home','feel at home'],'Home does not usually need a preposition: say “go home,” not “go to home.”'),
  word('water','noun','A1','/ˈwɔːtə(r)/','a clear liquid that people, animals and plants need',['Please drink more water.','The children played near the water.','This glass is full of clean water.'],['liquid','aqua'],[],[],['drink water','cold water','tap water'],'Water is usually uncountable, but “waters” can mean areas of water.'),
  word('food','noun','A1','/fuːd/','material that people or animals eat',['The restaurant serves healthy food.','We bought food for the trip.','Fresh food costs more in winter.'],['meal','nourishment'],[],['foods','foodie'],['fast food','healthy food','prepare food'],'Use “food” for the general category; use “meal” for a particular eating occasion.'),
  word('work','noun','A1','/wɜːk/','activity done to achieve a purpose or earn money',['My work begins at nine.','She has too much work today.','The builders finished the work.'],['job','task','employment'],['rest','leisure'],['works','worked','working'],['go to work','start work','finish work'],'Work is commonly uncountable as a general concept.'),
  word('school','noun','A1','/skuːl/','a place where children receive education',['The school opens at eight.','He walked to school.','The school library has many books.'],['academy','institution'],[],['schools','schooling','scholar'],['after school','school day','go to school'],'Do not usually say “go to the school” when you mean the normal activity.'),
  word('shop','noun','A1','/ʃɑp/','a place where goods or services are sold',['We bought bread at the shop.','The shop closes at six.','A new coffee shop opened nearby.'],['store','market'],[],['shops','shopped','shopper','shopping'],['open a shop','go to the shop','shop online'],'In British English, shop is common; in American English, store is also common.'),
  word('street','noun','A1','/striːt/','a public road between buildings',['The street is quiet at night.','A café stands across the street.','Children should look both ways before crossing the street.'],['road','avenue'],[],['streets'],['busy street','across the street','street corner']),
  word('weather','noun','A1','/ˈweðə(r)/','the conditions of the atmosphere at a particular time',['The weather is unusually warm.','Bad weather delayed the flight.','We checked the weather before hiking.'],['climate','atmospheric conditions'],[],[],['weather forecast','bad weather','nice weather'],'Weather is usually uncountable.'),
  word('happy','adjective','A1','/ˈhæpi/','feeling or showing pleasure and satisfaction',['She was happy with the result.','They looked happy together.','A happy surprise awaited the children.'],['pleased','cheerful','content'],['sad','unhappy'],['happiness','happily','happier','happiest'],['happy with','happy to','happy about'],'Use “happy to” before an infinitive and “happy with” before a result or object.'),
  word('busy','adjective','A1','/ˈbɪzi/','having a lot to do; active',['The café is busy at lunch.','I am busy preparing for my exam.','He has a busy schedule.'],['occupied','active'],['free','available'],['busyness','busier','busiest','busybody'],['busy morning','busy street','keep busy'],'Do not confuse busy with business.'),
  word('clean','adjective','A1','/kliːn/','free from dirt or unwanted marks',['Keep the kitchen clean.','She wore clean clothes.','The room was clean and bright.'],['tidy','spotless'],['dirty','messy'],['cleanliness','cleaning','cleaner','cleanest'],['clean water','clean clothes','clean room'],'Clean can also be a verb: “clean the table.”'),
  word('slow','adjective','A1','/sloʊ/','moving or happening at a low speed',['The traffic is slow in the morning.','He gave a slow answer.','My internet connection is slow.'],['gradual','unhurried'],['fast','quick','rapid'],['slowness','slowly','slower','slowest'],['slow pace','slow train','slow down'],'Use slowly for an adverb: “walk slowly.”'),
  word('quick','adjective','A1','/kwɪk/','done or happening in a short time',['It was a quick meeting.','He gave a quick answer.','Take the quick route home.'],['fast','rapid','swift'],['slow','gradual'],['quickly','quickness','quicker','quickest'],['quick answer','quick meal','quick look'],'Use quickly as an adverb: “answer quickly.”'),
  word('useful','adjective','A1','/ˈjuːsfəl/','helping someone to achieve a purpose',['This tool is useful for repairing bikes.','The advice was useful.','A dictionary is useful for language learners.'],['helpful','practical'],['useless','unhelpful'],['use','usefully','useless','usefulness'],['useful advice','useful tool','useful information'],'Useful is often followed by “for” plus a purpose.'),
  word('comfortable','adjective','A2','/ˈkʌmfətəbl/','physically relaxed or feeling at ease',['The chair is comfortable.','I felt comfortable asking questions.','The hotel room was comfortable.'],['cozy','relaxing','at ease'],['uncomfortable','awkward'],['comfort','comfortably','comforting','uncomfortable'],['comfortable chair','feel comfortable','comfortable with'],'“Comfortable with” means feeling relaxed or confident about a person or situation.'),
]

export const educationVocabulary: EnglishVocabularyItem[] = [
  word('student','noun','A1','/ˈstuːdənt/','a person who studies at a school or another learning institution',['A student asked the teacher a question.','The students completed the assignment.','Every student needs time for revision.'],['pupil','learner'],['teacher'],['studentship','studenthood','students'],['new student','student life','student record'],'Student is for a person; study is the activity.'),
  word('teacher','noun','A1','/ˈtiːtʃə(r)/','a person whose job is to help students learn',['The teacher explained the rule.','Our teacher gave clear feedback.','A teacher prepares lessons.'],['instructor','educator','tutor'],['student','pupil'],['teach','taught','teaching','teachers'],['experienced teacher','teacher’s advice','class teacher'],'Do not confuse teach, teacher and teaching.'),
  word('lesson','noun','A1','/ˈlesən/','a period of teaching or a subject to learn',['Today’s lesson is about verbs.','We learned an important lesson from the mistake.','The lesson lasts forty minutes.'],['class','session','instruction'],[],['lessons','lesson learned'],['take a lesson','learn a lesson','English lesson']),
  word('classroom','noun','A1','/ˈklɑːsrʊm/','a room where a teacher and students meet for learning',['The classroom is on the first floor.','They cleaned the classroom together.','Classroom language should be clear.'],['study room','schoolroom'],[],['classrooms'],['classroom activity','online classroom','enter a classroom']),
  word('book','noun','A1','/bʊk/','a set of written or printed pages used for reading or study',['She opened the book at page ten.','This book explains mathematics clearly.','The library lent me a useful book.'],['volume','text'],[],['books','bookish','booking','booklet'],['open a book','textbook','read a book'],'Book can be a verb meaning “reserve”: book a room.'),
  word('notebook','noun','A1','/ˈnoʊtbʊk/','a book of blank or ruled pages used for writing notes',['Write the new word in your notebook.','I keep lecture notes in one notebook.','A notebook helps organize ideas.'],['notepad','exercise book'],[],['notebooks'],['open a notebook','notebook page','take notes in a notebook']),
  word('exercise','noun','A1','/ˈeksərsaɪz/','a task designed to practice a skill',['Complete exercise four.','Daily practice exercises improve accuracy.','The exercise checks grammar understanding.'],['practice','activity','task'],[],['exercise','exercised','exercises','exercise book'],['complete an exercise','practice exercise','written exercise'],'Exercise can also mean physical activity.'),
  word('question','noun','A1','/ˈkwestʃən/','a sentence or phrase that asks for information',['Read each question carefully.','The teacher answered every question.','There is one difficult question.'],['query','inquiry'],['answer'],['questions','questioning','questionable'],['ask a question','answer a question','exam question'],'The verb is to question, while the noun is question.'),
  word('answer','noun','A1','/ˈɑːnsə(r)/','a response to a question or problem',['Check your answer with the key.','There may be more than one answer.','Explain how you found the answer.'],['response','solution'],['question'],['answers','answered','answering'],['give an answer','correct answer','answer key'],'Answer can be a noun or verb.'),
  word('exam','noun','A1','/ɪgˈzæm/','a formal test of knowledge or ability',['The exam starts at nine.','She studied for the final exam.','His exam result was excellent.'],['test','assessment','evaluation'],[],['exams','examination','examiner'],['take an exam','pass an exam','exam result'],'Examination is more formal and can be longer.'),
  word('study','verb','A1','/ˈstʌdi/','to learn about a subject by reading or practice',['I study English every day.','They studied the evidence carefully.','Students study in the library.'],['learn','revise','research'],[],['studies','studied','studying','student'],['study English','study for an exam','study hard'],'Study can be countable as a research project.'),
  word('learn','verb','A1','/lɜːn/','to gain knowledge or develop a skill',['Children learn quickly through play.','She learned to drive last year.','I want to learn English.'],['discover','master','acquire'],['forget','ignore'],['learns','learned','learnt','learning'],['learn a language','learn to','learn about'],'Learned is common in American English; learnt is also correct in British English.'),
  word('homework','noun','A1','/ˈhoʊmwɜːk/','work assigned to a student to complete outside class',['Finish your homework before dinner.','The homework was due on Friday.','She received feedback on her homework.'],['assignment','practice work'],[],[],['do homework','submit homework','homework assignment'],'Homework is usually uncountable.'),
  word('subject','noun','A1','/ˈsʌbdʒekt/','an area of knowledge studied at school',['Math is one of my favorite subjects.','History is a broad subject.','She changed her university subject.'],['topic','field','discipline'],[],['subjects','subjective'],['school subject','subject teacher','subject area'],'Subject can also mean the topic of a discussion.'),
  word('knowledge','noun','A1','/ˈnɑlɪdʒ/','information and understanding gained through learning or experience',['Knowledge grows through practice.','The course increases practical knowledge.','He shares his knowledge generously.'],['understanding','awareness','information'],['ignorance'],[],['knowledge of','gain knowledge','share knowledge'],'Knowledge is usually uncountable.'),
  word('assignment','noun','A2','/əˈsaɪnmənt/','a task given to someone, especially a student',['We received a writing assignment.','Submit the assignment before Friday.','This assignment has two parts.'],['task','project','exercise'],[],['assign','assigned','assignments'],['complete an assignment','submit an assignment','assignment deadline']),
  word('feedback','noun','A2','/ˈfiːdbæk/','information or advice about someone’s performance',['The teacher gave useful feedback.','Students used the feedback to revise.','Feedback should explain what to improve.'],['assessment','comment','response'],[],[],['give feedback','receive feedback','useful feedback'],'Feedback is usually uncountable.'),
  word('revision','noun','A2','/rɪˈvɪʒən/','the process of reviewing material before a test',['Revision helped the students remember the rules.','I made a revision plan.','He completed a revision exercise.'],['review','practice','editing'],[],['revise','revised','revisionary'],['exam revision','revision session','revision notes']),
  word('curriculum','noun','B1','/kəˈrɪkjələm/','the subjects and learning activities used in a course or school',['The curriculum includes math and English.','Teachers help students follow the curriculum.','The school revised its curriculum.'],['course plan','program of study'],[],['curricula','curriculums'],['national curriculum','school curriculum','follow the curriculum']),
  word('assessment','noun','B1','/əˈsesmənt/','the process of judging knowledge or ability',['The assessment contains a quiz and an essay.','Assessment should support learning.','They received assessment results.'],['evaluation','test','review'],[],['assess','assessed','assessing'],['formal assessment','assessment criteria','assessment result'],'Avoid using assessment only when test would be more natural.'),
]

export const technologyVocabulary: EnglishVocabularyItem[] = [
  word('computer','noun','A1','/kəmˈpjuːtə(r)/','an electronic machine that stores and processes information',['I use a computer for research.','The computer started quickly.','A laptop is a portable computer.'],['PC','machine','device'],[],['computers','computerize','computerized'],['personal computer','computer screen','computer program']),
  word('phone','noun','A1','/fəʊn/','a device used to make calls or send messages',['My phone is on the desk.','Call me on my phone.','The phone battery is low.'],['telephone','mobile','smartphone'],[],['phones','phoned','phone call'],['mobile phone','answer the phone','phone number'],'Phone can be a noun or a verb.'),
  word('internet','noun','A1','/ˈɪntənet/','the global system that connects computers and allows communication',['The internet connects people worldwide.','The internet is unavailable.','Find reliable sources on the internet.'],['web','network'],[],['internet-based','Internet'],['access the internet','internet connection','internet user'],'Internet is usually used without “the” in some fixed expressions, but “the internet” is also standard.'),
  word('website','noun','A1','/ˈwebsaɪt/','a collection of pages containing information on the internet',['Visit the school website.','The website has a useful search tool.','I could not load the website.'],['web page','site','portal'],[],['websites'],['official website','website address','create a website']),
  word('screen','noun','A1','/skriːn/','the flat surface on a device that shows information',['The screen is clear.','Do not stare at the screen for hours.','She checked the map on the screen.'],['display','monitor'],[],['screens','screened','screening'],['computer screen','touch screen','lock screen'],'Screen can also mean to examine or evaluate.'),
  word('keyboard','noun','A1','/ˈkiːbɔːd/','a set of keys used to enter information into a device',['Use the keyboard to type.','The keyboard is wireless.','Clean the keyboard carefully.'],['keypad','typing panel'],[],['keyboards'],['wireless keyboard','keyboard shortcut','keyboard layout']),
  word('app','noun','A1','/æp/','a software program designed for use on a phone or computer',['This app teaches vocabulary.','The app needs an update.','I downloaded a travel app.'],['application','program','software'],[],['apps'],['mobile app','download an app','app store']),
  word('email','noun','A1','/ˈiːmeɪl/','a message sent electronically through a computer network',['Send me an email.','An email arrived this morning.','Check your email for the confirmation.'],['electronic mail','message'],[],['emails','emailed','emailing'],['send an email','email address','reply to an email'],'Email can be countable or uncountable depending on context.'),
  word('password','noun','A1','/ˈpɑːswɜːd/','a secret word or phrase used to access an account',['Choose a strong password.','Never share your password.','The password contains symbols.'],['passcode','security code'],[],['passwords','passwordless'],['create a password','change a password','strong password'],'Do not say “give me your password” casually or in insecure settings.'),
  word('file','noun','A1','/faɪl/','information stored on a computer under a name',['Open the file.','The file is too large.','Save the file in the shared folder.'],['document','record','data'],[],['files','filed','filing'],['open a file','save a file','upload a file'],'File can also be a verb.'),
  word('upload','verb','A2','/ˌʌpˈləʊd/','to send information from a device to a system or the internet',['Upload the document.','The user uploaded a video.','Do not upload private information.'],['post','send','submit'],['download'],['uploads','uploaded','uploading'],['upload a file','upload speed','upload data']),
  word('download','verb','A2','/ˌdaʊnˈləʊd/','to copy information from a system or the internet onto a device',['Download the lesson.','The software is downloaded automatically.','He downloaded the attachment.'],['install','save'],['upload'],['downloads','downloaded','downloading'],['download a file','download speed','download software']),
  word('device','noun','A2','/dɪˈvaɪs/','an electronic machine made for a particular purpose',['Charge the device.','All devices need regular updates.','A phone is a portable device.'],['tool','machine','gadget'],[],['devices'],['smart device','electronic device','connect a device']),
  word('online','adjective','A1','/ˈɑnlaɪn/','connected to or available through the internet',['The class is online.','The shop has an online catalogue.','Are you online now?'],['connected','internet-based'],['offline'],[],['go online','online course','online payment'],'Use on or via the internet for some contexts.'),
  word('digital','adjective','A2','/ˈdɪdʒɪtəl/','using electronic technology to store or show information',['A digital book opens on a screen.','The school uses digital assessments.','Keep a digital copy.'],['electronic','computerized'],['analog','physical'],['digit','digitize','digitally'],['digital file','digital device','digital literacy']),
  word('network','noun','A2','/ˈnetwɜːk/','a group of connected people or systems',['The office network is slow.','Social networks help people communicate.','A network shares information.'],['system','grid','connection'],[],['networks','networked','networking'],['network connection','join a network','computer network']),
  word('data','noun','A2','/ˈdeɪtə/','information stored or processed by a computer',['The program analyzes student data.','Protect personal data.','The device collected sensor data.'],['information','facts','statistics'],[],[],['collect data','protect data','data file'],'Data is usually uncountable in modern technical use.'),
  word('software','noun','A2','/ˈsɔftweə(r)/','programs used by computers or devices',['Install the software.','The software is easy to use.','Software updates improve security.'],['program','application','system'],['hardware'],[],['software update','software program','install software'],'Software is usually uncountable.'),
  word('security','noun','B1','/sɪˈkjʊərəti/','measures that protect people, data or systems',['Strong passwords improve account security.','Cybersecurity protects online systems.','Airport security checked the bag.'],['protection','safety'],['danger','risk'],['secure','securely','insecurity'],['data security','security system','security risk'],'Do not confuse security with safety in every context.'),
  word('update','noun','A2','/ˈʌpdeɪt/','new information or a newer version of something',['Install the latest update.','Give us an update before Friday.','The app has a software update.'],['revision','upgrade','news'],[],['updated','updating','updates'],['software update','give an update','latest update'],'Update can also be a verb.'),
]

export type VocabularyExercise = {
  id: string
  kind: 'multiple-choice' | 'fill-in-the-blank'
  prompt: string
  options?: string[]
  answer: number | string
  explanation: string
}

export type VocabularyLessonContent = LessonContent & {
  vocabulary: EnglishVocabularyItem[]
  exercises: VocabularyExercise[]
}

const makeQuestions = (prefix:string, items:[string,string[],number,string][]) : PracticeQuestion[] => items.map(([prompt,options,answer,explanation],i)=>({id:`${prefix}-p${i+1}`,prompt,options,answer,explanation}))
const makeQuiz = (prefix:string, items:[string,string[],number,string][]) : QuizQuestion[] => items.map(([prompt,options,answer,explanation],i)=>({id:`${prefix}-q${i+1}`,prompt,options,answer,explanation}))

function createVocabularyLesson(slug:string,title:string,level:string,items:EnglishVocabularyItem[]):VocabularyLessonContent{
  const exercises:VocabularyExercise[]=[
    {id:`${slug}-e1`,kind:'fill-in-the-blank',prompt:`Complete the sentence: “We check the _____ before travelling.”`,answer:items.find(item=>item.word==='weather')?.word ?? items[0].word,explanation:'The weather is the set of atmospheric conditions, so this is the correct word.'},
    {id:`${slug}-e2`,kind:'multiple-choice',prompt:'Which word is the best synonym for “useful”?',options:['helpful','useless','busy','slow'],answer:0,explanation:'Useful and helpful describe something that helps achieve a purpose.'},
    {id:`${slug}-e3`,kind:'fill-in-the-blank',prompt:'Complete the sentence with a word from this lesson: “A strong _____ protects an account.”',answer:items.find(item=>item.word==='password')?.word ?? items[0].word,explanation:'A password is used to control access to an account.'},
  ]
  return {
    slug,title,description:`A ${level} CEFR-organized vocabulary lesson on ${title.toLowerCase()}, with definitions, examples, word forms and natural usage.`,
    objectives:[`Recognize at least 20 ${title.toLowerCase()} words`,`Use each word in a natural English context`,`Explain differences between synonyms and antonyms`,`Choose accurate words in contextual exercises`],
    explanation:[{title:'How to study the words',text:'Read the definition, say the pronunciation, examine all examples, and notice the word’s part of speech, collocations and common mistakes.'},{title:'Learn words in context',text:'A single example is not enough for permanent understanding. Compare the examples and use the word in a sentence about your own experience.'}],
    examples:items.slice(0,5).map(item=>({prompt:item.word,solution:`${item.definition}. Example: ${item.examples[0]} Synonyms: ${item.synonyms.join(', ') || 'none listed'}.`})),
    practice:makeQuestions(slug,[
      ['Choose the correct word: “Please _____ the document before the class.”',['upload','weather','family','slow'],0,'Upload means to send a file or document to a system.'],
      ['Which word means “having much to do”?',['busy','clean','digital','early'],0,'Busy describes a person or schedule with many activities.'],
      ['Choose the correct word: “She gave the class useful _____.”',['feedback','water','street','phone'],0,'Feedback means information or advice about performance.'],
      ['Complete the context: “This _____ is for learning mathematics.”',['curriculum','weather','breakfast','neighbor'],0,'A curriculum contains the subjects and activities of a course.'],
      ['Which word is a verb: “The students _____ for the exam.”',['study','student','study hall','subject'],0,'Study means to learn about a subject.'],
    ]),
    quiz:makeQuiz(slug,[
      ['Which word describes a strong protected account?',['password','lesson','screen','street'],0,'A password protects access to an account.'],
      ['Which word means information gained through learning?',['knowledge','weather','network','device'],0,'Knowledge is understanding gained through learning or experience.'],
      ['Which option is a synonym for useful?',['helpful','useless','slow','dirty'],0,'Helpful and useful both describe something that helps.'],
      ['Which word means to copy information from the internet to a device?',['download','upload','clean','teach'],0,'Download means to receive and save data.'],
      ['Which word is an adjective?',['comfortable','comfortably','comfort','comfortable’s'],0,'Comfortable describes a state or physical quality.'],
    ]),
    summary:[`Review the 20-plus ${title.toLowerCase()} words and their parts of speech.`,`Use collocations and natural example sentences to build accuracy.`,`Check synonyms, antonyms and word forms before using a new word.`,`Record questions and mistakes from the exercises.`],
    vocabulary:items,
    exercises,
  }
}

export const vocabularyLessons:VocabularyLessonContent[]=[
  createVocabularyLesson('everyday-vocabulary','Everyday Vocabulary','A1–A2',everydayVocabulary),
  createVocabularyLesson('education-vocabulary','Education Vocabulary','A1–B1',educationVocabulary),
  createVocabularyLesson('technology-vocabulary','Technology Vocabulary','A1–B1',technologyVocabulary),
]
