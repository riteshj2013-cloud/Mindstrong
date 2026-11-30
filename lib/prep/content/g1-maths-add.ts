import type { ChapterDef, PrepQuestion } from "../types";

/** Add - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g1-maths-add-a-q01",
    prompt: "2 + 3 = ?",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "4" },
      { id: "c", text: "6" },
      { id: "d", text: "3" }
    ],
    answerId: "a",
    explanation: "Hold up 2 fingers, then 3 more. Count them all: 5 fingers. So 2 + 3 = 5. 6 is tempting if you count one finger twice.",
    hints: ["Count on from 2.", "Start at 2 and say three more numbers."]
  },
  {
    id: "g1-maths-add-a-q02",
    prompt: "1 + 1 = ?",
    options: [
      { id: "a", text: "1" },
      { id: "b", text: "2" },
      { id: "c", text: "3" },
      { id: "d", text: "0" }
    ],
    answerId: "b",
    explanation: "1 + 1 = 2: start at 1 and count on 1 more. 1 is tempting, but that forgets to add the second 1.",
    hints: ["Show 1 finger, then 1 more.", "Hold up 1 finger on each hand. Count all the fingers."]
  },
  {
    id: "g1-maths-add-a-q03",
    prompt: "4 + 2 = ?",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "7" },
      { id: "c", text: "6" },
      { id: "d", text: "8" }
    ],
    answerId: "c",
    explanation: "4 laddoos and 2 more laddoos make 6 laddoos. So 4 + 2 = 6. 5 is tempting if you say 4 again as your first count, so you stop one short.",
    hints: ["Count on 2 from 4.", "Start at 4 and say two more numbers."]
  },
  {
    id: "g1-maths-add-a-q04",
    prompt: "5 + 0 = ?",
    options: [
      { id: "a", text: "0" },
      { id: "b", text: "50" },
      { id: "c", text: "1" },
      { id: "d", text: "5" }
    ],
    answerId: "d",
    explanation: "Adding 0 adds nothing, so 5 + 0 = 5. 0 is tempting, but adding 0 does not turn the number into 0.",
    hints: ["Adding 0 adds nothing.", "Look at the first number. Adding 0 keeps it the same."]
  },
  {
    id: "g1-maths-add-a-q05",
    prompt: "3 + 3 = ?",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "5" },
      { id: "c", text: "7" },
      { id: "d", text: "9" }
    ],
    answerId: "a",
    explanation: "3 + 3 is double 3. 3 kites and 3 more kites make 6 kites. 5 is tempting if you say 3 again when you start to count on.",
    hints: ["3 + 3 is a double.", "Hold up 3 fingers on each hand and count them all."]
  },
  {
    id: "g1-maths-add-a-q06",
    prompt: "6 + 1 = ?",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "7" },
      { id: "c", text: "6" },
      { id: "d", text: "8" }
    ],
    answerId: "b",
    explanation: "6 + 1 = 7: start at 6 and count on 1. 5 is tempting, but that takes away instead of adding.",
    hints: ["Count on 1 from 6.", "Say 6, then say the next number."]
  },
  {
    id: "g1-maths-add-a-q07",
    prompt: "Riya has 2 sweets. She gets 4 more. Total?",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "7" },
      { id: "c", text: "6" },
      { id: "d", text: "8" }
    ],
    answerId: "c",
    explanation: "Riya has 2 sweets and gets 4 more. 2 + 4 = 6, so she has 6 sweets. 5 is tempting if you count on from 2 and say '2' for the first new sweet.",
    hints: ["Riya has 2 sweets and gets 4 more.", "Start at 4 and count on 2 more."]
  },
  {
    id: "g1-maths-add-a-q08",
    prompt: "0 + 8 = ?",
    options: [
      { id: "a", text: "0" },
      { id: "b", text: "80" },
      { id: "c", text: "9" },
      { id: "d", text: "8" }
    ],
    answerId: "d",
    explanation: "Adding 0 adds nothing, so 0 + 8 = 8. 0 is tempting, but adding 0 does not turn the number into 0.",
    hints: ["Starting at 0 means you start with nothing.", "Adding to 0 is the same as just having the other number."]
  },
  {
    id: "g1-maths-add-a-q09",
    prompt: "7 + 2 = ?",
    options: [
      { id: "a", text: "9" },
      { id: "b", text: "8" },
      { id: "c", text: "10" },
      { id: "d", text: "7" }
    ],
    answerId: "a",
    explanation: "Start at 7 and count on 2. You reach 9, so 7 + 2 = 9. 8 is tempting if you stop after one jump on the number line.",
    hints: ["Count on 2 from 7.", "Start at 7 and say two more numbers."]
  },
  {
    id: "g1-maths-add-a-q10",
    prompt: "4 + 4 = ?",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "8" },
      { id: "c", text: "7" },
      { id: "d", text: "9" }
    ],
    answerId: "b",
    explanation: "4 + 4 is double 4. Two hands with 4 fingers up show 8 fingers, so 4 + 4 = 8. 7 is tempting if you count on from 4 and call the 4 'one'.",
    hints: ["4 + 4 is a double.", "Hold up 4 fingers on each hand and count them all."]
  },
  {
    id: "g1-maths-add-a-q11",
    prompt: "Aman has \u20b95. Amma gives \u20b92 more. How much now?",
    options: [
      { id: "a", text: "\u20b96" },
      { id: "b", text: "\u20b98" },
      { id: "c", text: "\u20b97" },
      { id: "d", text: "\u20b93" }
    ],
    answerId: "c",
    explanation: "Aman had ₹5 and got ₹2 more, so 5 + 2 = ₹7. ₹3 is tempting, but that takes away ₹2 instead of adding it.",
    hints: ["Start at Aman's ₹5 and count on Amma's ₹2, one rupee at a time."]
  },
  {
    id: "g1-maths-add-a-q12",
    prompt: "1 + 6 = ?",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "8" },
      { id: "c", text: "5" },
      { id: "d", text: "7" }
    ],
    answerId: "d",
    explanation: "1 + 6 = 7: start at 6 and count on 1. 5 is tempting, but that takes away instead of adding.",
    hints: ["Start at the bigger number, 6.", "Say 6, then count on 1 more."]
  },
  {
    id: "g1-maths-add-a-q13",
    prompt: "5 + 3 = ?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "7" },
      { id: "c", text: "9" },
      { id: "d", text: "6" }
    ],
    answerId: "a",
    explanation: "Start at 5 and count on 3 more to reach 8. So 5 + 3 = 8. 7 is tempting if the 5 you start on is counted as one of the 3 steps.",
    hints: ["Count on 3 from 5.", "Start at 5 and say three more numbers."]
  },
  {
    id: "g1-maths-add-a-q14",
    prompt: "2 + 2 + 2 = ?",
    options: [
      { id: "a", text: "4" },
      { id: "b", text: "6" },
      { id: "c", text: "5" },
      { id: "d", text: "8" }
    ],
    answerId: "b",
    explanation: "2 + 2 = 4, and 4 + 2 = 6, so 2 + 2 + 2 = 6. 4 is tempting, but that adds only two of the three 2s.",
    hints: ["Add 2 + 2 first.", "2 + 2 makes 4. Now add the last 2."]
  },
  {
    id: "g1-maths-add-a-q15",
    prompt: "9 + 1 = ?",
    options: [
      { id: "a", text: "9" },
      { id: "b", text: "11" },
      { id: "c", text: "10" },
      { id: "d", text: "8" }
    ],
    answerId: "c",
    explanation: "9 + 1 = 10: start at 9 and count on 1. 8 is tempting, but that takes away instead of adding.",
    hints: ["Count on 1 from 9.", "Say 9, then say the next number."]
  },
  {
    id: "g1-maths-add-a-q16",
    prompt: "Which sum equals 5?",
    options: [
      { id: "a", text: "1 + 3" },
      { id: "b", text: "4 + 2" },
      { id: "c", text: "1 + 1" },
      { id: "d", text: "2 + 3" }
    ],
    answerId: "d",
    explanation: "2 + 3 = 5, so that sum is the one. 4 + 2 is tempting because 4 is close to 5, but 4 + 2 = 6, one too many.",
    hints: ["Work out each sum and find the one that makes 5."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g1-maths-add-b-q01",
    prompt: "3 + 4 = ?",
    options: [
      { id: "a", text: "7" },
      { id: "b", text: "6" },
      { id: "c", text: "8" },
      { id: "d", text: "5" }
    ],
    answerId: "a",
    explanation: "Put 3 marbles with 4 marbles. Now there are 7 marbles, so 3 + 4 = 7. 6 is tempting if you start counting on at 4 itself, not at the number after it.",
    hints: ["Count on from 4, the bigger number.", "Start at 4 and say three more numbers."]
  },
  {
    id: "g1-maths-add-b-q02",
    prompt: "5 + 5 = ?",
    options: [
      { id: "a", text: "9" },
      { id: "b", text: "10" },
      { id: "c", text: "11" },
      { id: "d", text: "8" }
    ],
    answerId: "b",
    explanation: "5 fingers on one hand and 5 on the other make 10 fingers. So 5 + 5 = 10. 9 is tempting if your first count lands on 5 again.",
    hints: ["5 + 5 is a double.", "Hold up all fingers on both hands. 5 on each. Count them."]
  },
  {
    id: "g1-maths-add-b-q03",
    prompt: "2 + 5 = ?",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "8" },
      { id: "c", text: "7" },
      { id: "d", text: "5" }
    ],
    answerId: "c",
    explanation: "Start with the bigger number, 5, and count on 2. You reach 7, so 2 + 5 = 7. 6 is tempting if you count on only 1 of the 2.",
    hints: ["Start at 5, the bigger number, and add 2.", "Say 5, then count on 2 more."]
  },
  {
    id: "g1-maths-add-b-q04",
    prompt: "8 + 0 = ?",
    options: [
      { id: "a", text: "0" },
      { id: "b", text: "80" },
      { id: "c", text: "9" },
      { id: "d", text: "8" }
    ],
    answerId: "d",
    explanation: "Adding 0 adds nothing, so 8 + 0 = 8. 0 is tempting, but adding 0 does not turn the number into 0.",
    hints: ["Adding 0 changes nothing.", "Look at the first number. Adding 0 more keeps it the same."]
  },
  {
    id: "g1-maths-add-b-q05",
    prompt: "1 + 8 = ?",
    options: [
      { id: "a", text: "9" },
      { id: "b", text: "8" },
      { id: "c", text: "10" },
      { id: "d", text: "7" }
    ],
    answerId: "a",
    explanation: "1 + 8 = 9: start at 8 and count on 1. 7 is tempting, but that takes away instead of adding.",
    hints: ["Start at 8, the bigger number.", "Say 8, then count on 1 more."]
  },
  {
    id: "g1-maths-add-b-q06",
    prompt: "6 + 3 = ?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "9" },
      { id: "c", text: "10" },
      { id: "d", text: "7" }
    ],
    answerId: "b",
    explanation: "6 rotis and 3 more rotis on the plate make 9 rotis. So 6 + 3 = 9. 10 is tempting if you count on 4 steps from 6 instead of 3.",
    hints: ["Count on 3 from 6.", "Start at 6 and say three more numbers."]
  },
  {
    id: "g1-maths-add-b-q07",
    prompt: "Neha has 4 crayons. She finds 3 more. Total?",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "8" },
      { id: "c", text: "7" },
      { id: "d", text: "5" }
    ],
    answerId: "c",
    explanation: "Neha has 4 crayons and finds 3 more. 4 + 3 = 7, so she has 7 crayons. 8 is tempting if you count on 4 steps instead of 3, one step too many.",
    hints: ["Neha has 4 crayons and finds 3 more.", "Start at 4 and count on 3 more."]
  },
  {
    id: "g1-maths-add-b-q08",
    prompt: "7 + 3 = ?",
    options: [
      { id: "a", text: "9" },
      { id: "b", text: "11" },
      { id: "c", text: "8" },
      { id: "d", text: "10" }
    ],
    answerId: "d",
    explanation: "7 and 3 make a full ten, so 7 + 3 = 10. 11 is tempting if you count on one step too far, past the ten.",
    hints: ["Count on 3 from 7.", "Start at 7 and say three more numbers."]
  },
  {
    id: "g1-maths-add-b-q09",
    prompt: "2 + 7 = ?",
    options: [
      { id: "a", text: "9" },
      { id: "b", text: "8" },
      { id: "c", text: "10" },
      { id: "d", text: "7" }
    ],
    answerId: "a",
    explanation: "Start at the bigger number, 7, and count on 2 more. You reach 9, so 2 + 7 = 9. 7 is tempting if you write the bigger number and forget to add the 2.",
    hints: ["Start at 7, the bigger number.", "Say 7, then count on 2 more."]
  },
  {
    id: "g1-maths-add-b-q10",
    prompt: "4 + 1 = ?",
    options: [
      { id: "a", text: "4" },
      { id: "b", text: "5" },
      { id: "c", text: "6" },
      { id: "d", text: "3" }
    ],
    answerId: "b",
    explanation: "4 + 1 = 5: start at 4 and count on 1. 3 is tempting, but that takes away instead of adding.",
    hints: ["Count on 1 from 4.", "Say 4, then say the next number."]
  },
  {
    id: "g1-maths-add-b-q11",
    prompt: "Papa gives \u20b93. Dadi gives \u20b93. Total money?",
    options: [
      { id: "a", text: "\u20b95" },
      { id: "b", text: "\u20b97" },
      { id: "c", text: "\u20b96" },
      { id: "d", text: "\u20b93" }
    ],
    answerId: "c",
    explanation: "Papa gave ₹3 and Dadi gave ₹3, so 3 + 3 = ₹6. ₹3 is tempting, but that counts only one person's money.",
    hints: ["Add Papa's ₹3 and Dadi's ₹3. Count on 3 from 3."]
  },
  {
    id: "g1-maths-add-b-q12",
    prompt: "8 + 1 = ?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "10" },
      { id: "c", text: "7" },
      { id: "d", text: "9" }
    ],
    answerId: "d",
    explanation: "8 + 1 = 9: start at 8 and count on 1. 7 is tempting, but that takes away instead of adding.",
    hints: ["Count on 1 from 8.", "Say 8, then say the next number."]
  },
  {
    id: "g1-maths-add-b-q13",
    prompt: "3 + 5 = ?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "7" },
      { id: "c", text: "9" },
      { id: "d", text: "6" }
    ],
    answerId: "a",
    explanation: "Start at the bigger number, 5, and count on 3. You reach 8, so 3 + 5 = 8. 7 is tempting if you miss one of the 3 jumps.",
    hints: ["Start at 5, the bigger number, and add 3.", "Say 5, then count on 3 more."]
  },
  {
    id: "g1-maths-add-b-q14",
    prompt: "1 + 2 + 3 = ?",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "6" },
      { id: "c", text: "7" },
      { id: "d", text: "4" }
    ],
    answerId: "b",
    explanation: "1 + 2 = 3, and 3 + 3 = 6, so 1 + 2 + 3 = 6. 5 is tempting, but that adds only 2 + 3 and leaves out the 1.",
    hints: ["Add 1 + 2 first.", "1 + 2 makes 3. Now add the last 3."]
  },
  {
    id: "g1-maths-add-b-q15",
    prompt: "6 + 4 = ?",
    options: [
      { id: "a", text: "9" },
      { id: "b", text: "11" },
      { id: "c", text: "10" },
      { id: "d", text: "8" }
    ],
    answerId: "c",
    explanation: "6 and 4 are number partners that make 10. So 6 + 4 = 10. 9 is tempting if you begin the count on at 6 itself.",
    hints: ["Count on 4 from 6.", "Start at 6 and say four more numbers."]
  },
  {
    id: "g1-maths-add-b-q16",
    prompt: "Which sum equals 8?",
    options: [
      { id: "a", text: "3 + 3" },
      { id: "b", text: "5 + 4" },
      { id: "c", text: "5 + 2" },
      { id: "d", text: "4 + 4" }
    ],
    answerId: "d",
    explanation: "4 + 4 = 8. 5 + 4 is tempting if you count on from 5 and say 5 as the first count: 5, 6, 7, 8. Counting on starts at the next number, so 5 + 4 = 9.",
    hints: ["Work out every sum, then pick the one that makes 8."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "\u2795",
    title: "Add",
    body: [
      "An interactive lesson with tap-to-reveal and a quick try.",
      "Optional -- practice sets stay unlocked either way.",
    ],
    cta: "Let's go!",
    visual: "number-line",
    speak: "Adding puts groups together.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "number-line",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Add", reveal: "Put together", emoji: "\u2795" },
      { label: "Zero", reveal: "Adding 0 changes nothing", emoji: "0\ufe0f\u20e3" },
      { label: "Count on", reveal: "Start and count forward", emoji: "\ud83d\udc49" }
    ],
  },
  {
    id: "t1",
    type: "try",
    title: "Quick try",
    prompt: "2 + 3 = ?",
    options: [
        { id: "a", text: "4" },
        { id: "b", text: "5" },
        { id: "c", text: "6" },
        { id: "d", text: "3" }
    ],
    answerId: "b",
    why: "2 + 3 = 5.",
    visual: "number-line",
    speak: "2 + 3 = ?",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Nice work!",
    bullets: ["Put groups together", "Count on", "Sets ready \u2014 16 each"],
    cta: "Back to chapter",
    speak: "You are ready for the practice sets.",
  },
];

export const g1MathsAdd: ChapterDef = {
  id: "add",
  title: "Add",
  emoji: "\u2795",
  blurb: "Put groups together",
  lesson,
  sets: [
    {
      id: "set-a",
      title: "Set A",
      questionCount: SET_A.length,
      topic: "add-sub",
      questions: SET_A,
    },
    {
      id: "set-b",
      title: "Set B",
      questionCount: SET_B.length,
      topic: "add-sub",
      questions: SET_B,
    },
  ],
  paperTopics: ["add-sub", "numbers"],
};

export const g1MathsAddQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
