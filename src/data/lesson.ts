export type Slide = {
  id: number
  title: string
  shortTitle: string
  kind: string
  description: string
  icon: string
}

export const slides: Slide[] = [
  { id: 1, title: 'Restaurant Complaints', shortTitle: 'Start here', kind: 'Introduction', description: 'Handle a problem politely and confidently.', icon: 'BookOpenCheck' },
  { id: 2, title: 'Warm-up: neighbour complaints', shortTitle: 'Warm-up', kind: 'Match-up', description: 'Match a complaint with a helpful response.', icon: 'MessageCircle' },
  { id: 3, title: 'A complaint at the restaurant', shortTitle: 'The dialogue', kind: 'Listen & read', description: 'Follow a real-life conversation from problem to solution.', icon: 'Utensils' },
  { id: 4, title: 'How did the waiter help?', shortTitle: 'Video quiz', kind: 'Comprehension', description: 'Check what you understood from the conversation.', icon: 'CircleHelp' },
  { id: 5, title: 'Words that make things better', shortTitle: 'Vocabulary', kind: 'New words', description: 'Learn ten useful restaurant words and phrases.', icon: 'BookOpen' },
  { id: 6, title: 'Say sorry — and respond', shortTitle: 'Polite language', kind: 'Useful phrases', description: 'Apologize, accept an apology, or ask for a better solution.', icon: 'HeartHandshake' },
  { id: 7, title: 'Put the words in order', shortTitle: 'Sentence practice', kind: 'Practice', description: 'Build clear sentences for common food problems.', icon: 'Puzzle' },
  { id: 8, title: 'Thank you!', shortTitle: 'Thank you', kind: 'Wrap-up', description: 'Review what you learned and find your next lesson.', icon: 'PartyPopper' },
]

export const warmUpPairs = [
  {
    complaint: 'Your neighbour’s music is very loud at night. Could you turn it down?',
    response: 'Sorry! I’m having a small party tonight, but I’ll lower the music.',
  },
  {
    complaint: 'Your neighbour’s dog keeps barking early in the morning. You can’t sleep well.',
    response: 'I’m sorry about that. I’ll try to keep the dog inside at night.',
  },
  {
    complaint: 'There is a bad smell coming from your neighbour’s apartment sometimes.',
    response: 'Oh, I didn’t realize that. I’ll check the problem.',
  },
  {
    complaint: 'Could you stop parking in front of my garage?',
    response: 'I’m really sorry. I’ll park somewhere else from now on.',
  },
  {
    complaint: 'Your washing machine is very loud every evening. Can you do the laundry earlier?',
    response: 'Of course. That is a good idea. I’ll try to finish before 8 p.m.',
  },
]

export const dialogueLines = [
  { speaker: 'Customer', text: 'Excuse me. Could I tell you something about my food?', tone: 'customer' },
  { speaker: 'Waiter', text: 'Of course. What’s the problem?', tone: 'staff' },
  { speaker: 'Customer', text: 'My chicken pasta is cold and the chicken looks a little undercooked.', tone: 'customer' },
  { speaker: 'Waiter', text: 'I’m very sorry about that. That shouldn’t happen. Let me take it back to the kitchen.', tone: 'staff' },
  { speaker: 'Customer', text: 'Thank you.', tone: 'customer' },
  { speaker: 'Waiter', text: 'Would you like the same dish again or something different?', tone: 'staff' },
  { speaker: 'Customer', text: 'The same dish is fine, but please make sure it’s cooked well.', tone: 'customer' },
  { speaker: 'Waiter', text: 'No problem. I’ll tell the chef. Thank you for your patience.', tone: 'staff' },
  { speaker: 'Customer', text: 'Thanks for helping.', tone: 'customer' },
  { speaker: 'Waiter', text: 'While you wait, can I offer you a free drink? Maybe a soft drink or some water?', tone: 'staff' },
  { speaker: 'Customer', text: 'A glass of water would be great. Thank you.', tone: 'customer' },
  { speaker: 'Waiter', text: 'Of course. I’ll bring that right away.', tone: 'staff' },
  { speaker: 'Waiter', text: 'Here is your new chicken pasta. Could you check if it’s okay now?', tone: 'staff' },
  { speaker: 'Customer', text: 'Yes, it’s hot and tastes good now.', tone: 'customer' },
  { speaker: 'Waiter', text: 'Wonderful. We also removed it from your bill.', tone: 'staff' },
  { speaker: 'Customer', text: 'Oh, thank you very much.', tone: 'customer' },
  { speaker: 'Waiter', text: 'You’re welcome. Enjoy the rest of your meal.', tone: 'staff' },
] as const

export type QuizQuestion = {
  prompt: string
  options: string[]
  answer: number
  explanation: string
  kind: 'multiple choice' | 'complete the sentence' | 'true or false'
}

export const quizQuestions: QuizQuestion[] = [
  {
    kind: 'multiple choice',
    prompt: 'What was wrong with the pasta?',
    options: ['It was too spicy.', 'It was cold.', 'It was too expensive.'],
    answer: 1,
    explanation: 'The customer said the chicken pasta was cold.',
  },
  {
    kind: 'multiple choice',
    prompt: 'What did the waiter offer the customer?',
    options: ['A dessert', 'A free drink', 'Another table'],
    answer: 1,
    explanation: 'The waiter offered a free drink while the kitchen prepared a new dish.',
  },
  {
    kind: 'multiple choice',
    prompt: 'What happened at the end?',
    options: ['The customer left angry.', 'The food stayed cold.', 'The restaurant removed the dish from the bill.'],
    answer: 2,
    explanation: 'The waiter removed the dish from the bill after fixing the problem.',
  },
  {
    kind: 'complete the sentence',
    prompt: 'The chicken pasta was…',
    options: ['cold.', 'very spicy.', 'the wrong order.'],
    answer: 0,
    explanation: 'The customer said, “My chicken pasta is cold.”',
  },
  {
    kind: 'complete the sentence',
    prompt: 'The waiter offered a free…',
    options: ['dessert.', 'drink.', 'table.'],
    answer: 1,
    explanation: 'The waiter offered a free drink — water or a soft drink.',
  },
  {
    kind: 'true or false',
    prompt: 'The customer asked for a different dish.',
    options: ['True', 'False'],
    answer: 1,
    explanation: 'False. The customer said the same dish was fine, if it was cooked well.',
  },
  {
    kind: 'true or false',
    prompt: 'The waiter listened politely and solved the problem.',
    options: ['True', 'False'],
    answer: 0,
    explanation: 'True. The waiter apologized, replaced the dish, and removed it from the bill.',
  },
]

export const vocabulary = [
  { word: 'undercooked', meaning: 'Not cooked enough.', example: 'The chicken looks a little undercooked.' },
  { word: 'dish', meaning: 'A type of prepared food.', example: 'Would you like the same dish again?' },
  { word: 'kitchen', meaning: 'The place where food is cooked.', example: 'Let me take it back to the kitchen.' },
  { word: 'chef', meaning: 'The main cook in a restaurant.', example: 'I’ll tell the chef about your order.' },
  { word: 'patience', meaning: 'Waiting calmly without getting upset.', example: 'Thank you for your patience.' },
  { word: 'offer', meaning: 'To give or provide something.', example: 'Can I offer you a free drink?' },
  { word: 'free drink', meaning: 'A drink with no cost.', example: 'A glass of water would be great.' },
  { word: 'bill', meaning: 'The paper that shows the total cost.', example: 'The restaurant removed the dish from your bill.' },
  { word: 'remove from the bill', meaning: 'To not charge money for something.', example: 'They removed the cold dish from the bill.' },
  { word: 'make sure', meaning: 'To check something carefully.', example: 'Please make sure it’s cooked well.' },
]

export const phraseCategories = [
  {
    key: 'apologize',
    title: 'Apologizing',
    eyebrow: 'When you work in a restaurant',
    color: 'coral',
    icon: 'HeartHandshake',
    phrases: [
      'I’m very sorry for the inconvenience.',
      'I apologize for the mistake.',
      'That’s our fault.',
      'I’m sorry we didn’t meet your expectations.',
      'Please accept our apologies.',
    ],
  },
  {
    key: 'accept',
    title: 'Accepting an apology',
    eyebrow: 'When the problem is solved',
    color: 'green',
    icon: 'Check',
    phrases: [
      'That’s okay.',
      'Thank you.',
      'I appreciate your apology.',
      'It’s alright.',
      'No worries.',
    ],
  },
  {
    key: 'refuse',
    title: 'Not satisfied yet',
    eyebrow: 'When you need a better solution',
    color: 'violet',
    icon: 'MessageSquareWarning',
    phrases: [
      'I’m still not happy with this.',
      'That’s not acceptable.',
      'I don’t think that’s enough.',
      'I would like a better solution.',
      'I’m disappointed.',
    ],
  },
] as const

export const languageScenarios = [
  {
    prompt: 'The waiter replaces your meal and apologizes. How can you accept the apology?',
    options: ['That’s okay, thank you.', 'That’s not acceptable.', 'I need the bill.'],
    answer: 0,
    feedback: 'The problem is solved, so a friendly “That’s okay, thank you” fits well.',
  },
  {
    prompt: 'The meal is still wrong after the apology. What could you say?',
    options: ['No worries.', 'I’m still not happy with this.', 'It’s alright.'],
    answer: 1,
    feedback: 'You can be polite and clear: “I’m still not happy with this.”',
  },
]

export const sentencePuzzles = [
  'This dish is too spicy.',
  'There’s a mistake with my order.',
  'The chicken sandwich is too spicy.',
  'The food is completely cold.',
  'The steak is overcooked.',
  'The steak is undercooked.',
  'This is the wrong order.',
].map((sentence, index) => ({
  id: index + 1,
  sentence,
  words: sentence.split(' '),
}))

export const VIDEO_SLOTS = {
warmUp: {
  src: 'https://wordwall.net/embed/65f36abc3e0a482fa6c31d7e4211ebb9?themeId=1&templateId=3&fontStackId=0',
  title: 'Wordwall warm-up activity',
  label: 'Video 1 · Warm-up',
  description: 'Complete the interactive Wordwall activity.',
},
  dialogue: {
    src: 'https://www.youtube.com/embed/xrjELw1ZKe8',
    title: 'Restaurant complaint dialogue video',
    label: 'Video 2 · Restaurant dialogue',
    description: 'Watch a customer explain a food problem and a waiter make it right.',
  },
} as const
