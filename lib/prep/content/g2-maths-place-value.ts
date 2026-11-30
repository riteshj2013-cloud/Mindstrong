import type { ChapterDef, PrepQuestion } from "../types";

/** Place Value - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g2-maths-place-a-q01",
    prompt: "In 47, the digit 4 stands for\u2026",
    options: [
      { id: "a", text: "4 tens" },
      { id: "b", text: "4 ones" },
      { id: "c", text: "40 tens" },
      { id: "d", text: "7 tens" }
    ],
    answerId: "a",
    explanation: "4 is in the tens place \u2192 4 tens.",
    hints: ["Tens on the left in two-digit numbers."]
  },
  {
    id: "g2-maths-place-a-q02",
    prompt: "In 47, the digit 7 stands for\u2026",
    options: [
      { id: "a", text: "7 tens" },
      { id: "b", text: "7 ones" },
      { id: "c", text: "70" },
      { id: "d", text: "4 ones" }
    ],
    answerId: "b",
    explanation: "7 is in the ones place \u2192 7 ones.",
    hints: ["In 47, the first digit counts tens and the last digit counts ones. Where is the 7?"]
  },
  {
    id: "g2-maths-place-a-q03",
    prompt: "How many tens in 30?",
    options: [
      { id: "a", text: "0" },
      { id: "b", text: "30" },
      { id: "c", text: "3" },
      { id: "d", text: "10" }
    ],
    answerId: "c",
    explanation: "30 is 3 tens and 0 ones, so it has 3 tens. 30 is tempting, but that is the whole number, not how many tens.",
    hints: ["Tens are bundles of 10. How many bundles make 30?", "Count in tens up to 30 and keep a finger up for each ten."]
  },
  {
    id: "g2-maths-place-a-q04",
    prompt: "10 ones make\u2026",
    options: [
      { id: "a", text: "10 tens" },
      { id: "b", text: "1 one" },
      { id: "c", text: "0" },
      { id: "d", text: "1 ten" }
    ],
    answerId: "d",
    explanation: "10 ones bundled together make 1 ten. '10 tens' is tempting, but 10 tens make 100.",
    hints: ["Ten ones put together are still something you can count. So cross out the choice that means nothing at all."]
  },
  {
    id: "g2-maths-place-a-q05",
    prompt: "Which number is 2 tens and 5 ones?",
    options: [
      { id: "a", text: "25" },
      { id: "b", text: "52" },
      { id: "c", text: "205" },
      { id: "d", text: "7" }
    ],
    answerId: "a",
    explanation: "2 tens is 20 and 5 ones is 5, so the number is 25. 52 is tempting, but that puts the 5 in the tens place.",
    hints: ["Write the tens digit first, then the ones digit: 2 tens and 5 ones."]
  },
  {
    id: "g2-maths-place-a-q06",
    prompt: "Expand 38.",
    options: [
      { id: "a", text: "3 + 8" },
      { id: "b", text: "30 + 8" },
      { id: "c", text: "300 + 8" },
      { id: "d", text: "80 + 3" }
    ],
    answerId: "b",
    explanation: "38 has 3 tens and 8 ones, so 38 = 30 + 8. 3 + 8 is tempting, but the 3 stands for 3 tens, which is 30, not 3.",
    hints: ["To expand 38, split it into its tens part and its ones part. How much are 3 tens worth?"]
  },
  {
    id: "g2-maths-place-a-q07",
    prompt: "Which is greater: 29 or 92?",
    options: [
      { id: "a", text: "29" },
      { id: "b", text: "same" },
      { id: "c", text: "92" },
      { id: "d", text: "0" }
    ],
    answerId: "c",
    explanation: "92 has more tens, so it is greater.",
    hints: ["Look at the tens digit of each number. The number with more tens is greater."]
  },
  {
    id: "g2-maths-place-a-q08",
    prompt: "What is the place of 6 in 61?",
    options: [
      { id: "a", text: "ones" },
      { id: "b", text: "hundreds" },
      { id: "c", text: "none" },
      { id: "d", text: "tens" }
    ],
    answerId: "d",
    explanation: "In 61, 6 is in the tens place.",
    hints: ["In 61, the 1 is on the right in the ones place. Which place is the 6 in?"]
  },
  {
    id: "g2-maths-place-a-q09",
    prompt: "45 = ___ tens + ___ ones",
    options: [
      { id: "a", text: "4 and 5" },
      { id: "b", text: "5 and 4" },
      { id: "c", text: "40 and 5" },
      { id: "d", text: "9 and 0" }
    ],
    answerId: "a",
    explanation: "In 45, the 4 is in the tens place and the 5 is in the ones place: 4 tens and 5 ones. 5 and 4 is tempting, but that swaps the places and makes 54.",
    hints: ["In 45, the left digit tells the tens and the right digit tells the ones.", "Count in tens up to 40, then count the extra ones to reach 45."]
  },
  {
    id: "g2-maths-place-a-q10",
    prompt: "Smallest two-digit number?",
    options: [
      { id: "a", text: "11" },
      { id: "b", text: "10" },
      { id: "c", text: "9" },
      { id: "d", text: "01" }
    ],
    answerId: "b",
    explanation: "10 is the first number with two digits, so it is the smallest two-digit number. 9 is tempting because it is smaller, but 9 has only one digit.",
    hints: ["A two-digit number needs a tens digit that is not zero. Count up past 9."]
  },
  {
    id: "g2-maths-place-a-q11",
    prompt: "Biggest two-digit number?",
    options: [
      { id: "a", text: "90" },
      { id: "b", text: "100" },
      { id: "c", text: "99" },
      { id: "d", text: "89" }
    ],
    answerId: "c",
    explanation: "99 has the biggest digit, 9, in both places, so it is the biggest two-digit number. 100 is tempting because it comes next, but 100 has three digits.",
    hints: ["The biggest two-digit number uses the biggest digit in both places. What is the biggest digit?"]
  },
  {
    id: "g2-maths-place-a-q12",
    prompt: "20 + 7 = ?",
    options: [
      { id: "a", text: "207" },
      { id: "b", text: "72" },
      { id: "c", text: "9" },
      { id: "d", text: "27" }
    ],
    answerId: "d",
    explanation: "20 + 7 = 27: start at 20 and count on 7. 207 is tempting, but that just writes the numbers side by side; it is not adding.",
    hints: ["20 is 2 tens and 7 is 7 ones. Write 2 tens and 7 ones as one number."]
  },
  {
    id: "g2-maths-place-a-q13",
    prompt: "Riya has 3 packs of 10 stickers and 4 loose. How many?",
    options: [
      { id: "a", text: "34" },
      { id: "b", text: "43" },
      { id: "c", text: "7" },
      { id: "d", text: "304" }
    ],
    answerId: "a",
    explanation: "3 packs of 10 is 3 tens = 30, and 4 loose stickers make 34. 43 is tempting, but that swaps the tens and the ones.",
    hints: ["Each pack has 10 stickers, so one pack alone is 10. Cross out the total that is less than one pack."]
  },
  {
    id: "g2-maths-place-a-q14",
    prompt: "Which shows 5 tens?",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "50" },
      { id: "c", text: "15" },
      { id: "d", text: "500" }
    ],
    answerId: "b",
    explanation: "5 tens is 10 + 10 + 10 + 10 + 10 = 50. 5 is tempting, but that is 5 ones, not 5 tens.",
    hints: ["Five bundles of ten stay below a hundred. Any number in the hundreds is far too big."]
  },
  {
    id: "g2-maths-place-a-q15",
    prompt: "In 80, how many ones?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "80" },
      { id: "c", text: "0" },
      { id: "d", text: "10" }
    ],
    answerId: "c",
    explanation: "80 is 8 tens and 0 ones, so it has 0 ones. 8 is tempting, but 8 is the number of tens.",
    hints: ["The ones digit is the right-hand digit of 80.", "80 is made of 8 tens. Are any extra ones left over after the tens?"]
  },
  {
    id: "g2-maths-place-a-q16",
    prompt: "Order small to big: 15, 51, 25. Middle number?",
    options: [
      { id: "a", text: "15" },
      { id: "b", text: "51" },
      { id: "c", text: "10" },
      { id: "d", text: "25" }
    ],
    answerId: "d",
    explanation: "In order from small to big: 15, 25, 51, so 25 is in the middle. 51 is tempting because it is in the middle of the question, but it is the biggest.",
    hints: ["Compare tens digits: 15 has 1 ten and 51 has 5 tens. Where does the other number fit?"]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g2-maths-place-b-q01",
    prompt: "In 63, the digit 6 stands for\u2026",
    options: [
      { id: "a", text: "6 tens" },
      { id: "b", text: "6 ones" },
      { id: "c", text: "60 ones as tens value" },
      { id: "d", text: "3 tens" }
    ],
    answerId: "a",
    explanation: "6 is in tens \u2192 6 tens (60).",
    hints: ["In 63, the 6 is on the left, in the tens place. What is it worth?"]
  },
  {
    id: "g2-maths-place-b-q02",
    prompt: "In 63, the digit 3 stands for\u2026",
    options: [
      { id: "a", text: "3 tens" },
      { id: "b", text: "3 ones" },
      { id: "c", text: "30" },
      { id: "d", text: "6 ones" }
    ],
    answerId: "b",
    explanation: "In 63, the 3 is in the ones place, so it stands for 3 ones. '3 tens' is tempting, but the tens digit of 63 is 6.",
    hints: ["In 63, the 3 is the last digit, on the right. Which place is the right-hand digit?"]
  },
  {
    id: "g2-maths-place-b-q03",
    prompt: "How many tens in 70?",
    options: [
      { id: "a", text: "0" },
      { id: "b", text: "70" },
      { id: "c", text: "7" },
      { id: "d", text: "10" }
    ],
    answerId: "c",
    explanation: "70 is 7 tens and 0 ones, so it has 7 tens. 70 is tempting, but that is the whole number, not how many tens.",
    hints: ["Count in tens up to 70 and keep a finger up for each ten."]
  },
  {
    id: "g2-maths-place-b-q04",
    prompt: "Which number is 4 tens and 0 ones?",
    options: [
      { id: "a", text: "4" },
      { id: "b", text: "400" },
      { id: "c", text: "14" },
      { id: "d", text: "40" }
    ],
    answerId: "d",
    explanation: "4 tens is 40, and 0 ones adds nothing, so the number is 40. 4 is tempting, but that is 4 ones, not 4 tens.",
    hints: ["Each ten is a bundle of 10 sticks. Even 4 tens fall short of a hundred sticks, so cross out the choice in the hundreds."]
  },
  {
    id: "g2-maths-place-b-q05",
    prompt: "Expand 56.",
    options: [
      { id: "a", text: "50 + 6" },
      { id: "b", text: "5 + 6" },
      { id: "c", text: "56 + 1" },
      { id: "d", text: "60 + 5" }
    ],
    answerId: "a",
    explanation: "56 has 5 tens and 6 ones, so 56 = 50 + 6. 5 + 6 is tempting, but the 5 stands for 5 tens, which is 50, not 5.",
    hints: ["To expand 56, split it into its tens part and its ones part. How much are 5 tens worth?"]
  },
  {
    id: "g2-maths-place-b-q06",
    prompt: "Which is smaller: 48 or 84?",
    options: [
      { id: "a", text: "84" },
      { id: "b", text: "48" },
      { id: "c", text: "same" },
      { id: "d", text: "100" }
    ],
    answerId: "b",
    explanation: "48 has 4 tens and 84 has 8 tens, so 48 is smaller. 84 is tempting because it has the same digits, but its tens digit is bigger.",
    hints: ["Look at the tens digit of each number. The number with fewer tens is smaller."]
  },
  {
    id: "g2-maths-place-b-q07",
    prompt: "Place of 9 in 19?",
    options: [
      { id: "a", text: "tens" },
      { id: "b", text: "hundreds" },
      { id: "c", text: "ones" },
      { id: "d", text: "none" }
    ],
    answerId: "c",
    explanation: "In 19, the 1 is in the tens place and the 9 is in the ones place. Tens is tempting because 9 is the bigger digit, but its place is ones.",
    hints: ["In 19, the 1 is in the tens place. Which place is the digit on the right in?"]
  },
  {
    id: "g2-maths-place-b-q08",
    prompt: "9 tens + 2 ones = ?",
    options: [
      { id: "a", text: "29" },
      { id: "b", text: "11" },
      { id: "c", text: "902" },
      { id: "d", text: "92" }
    ],
    answerId: "d",
    explanation: "9 tens is 90, and 2 more ones make 92. 29 is tempting, but that swaps the tens and the ones.",
    hints: ["Nine bundles of ten are way past twenty. So a small number below twenty does not fit."]
  },
  {
    id: "g2-maths-place-b-q09",
    prompt: "100 is how many tens?",
    options: [
      { id: "a", text: "10" },
      { id: "b", text: "100" },
      { id: "c", text: "1" },
      { id: "d", text: "0" }
    ],
    answerId: "a",
    explanation: "10 tens make 100, just as 10 ones make 1 ten. 1 is tempting, but that is how many hundreds are in 100, not tens.",
    hints: ["How many tens make 50? Use that to work out 100."]
  },
  {
    id: "g2-maths-place-b-q10",
    prompt: "Aman has \u20b910 notes: 2 notes, and \u20b91 coins: 3. Total?",
    options: [
      { id: "a", text: "\u20b932" },
      { id: "b", text: "\u20b923" },
      { id: "c", text: "\u20b95" },
      { id: "d", text: "\u20b913" }
    ],
    answerId: "b",
    explanation: "2 notes of ₹10 make ₹20, and 3 coins of ₹1 make ₹3, so the total is ₹23. ₹32 is tempting, but that swaps the tens and the ones.",
    hints: ["Two \u20b910 notes are more money than one \u20b910 note. So a total under \u20b910 is wrong. Cross it out."]
  },
  {
    id: "g2-maths-place-b-q11",
    prompt: "Which equals 1 ten?",
    options: [
      { id: "a", text: "1 one" },
      { id: "b", text: "100 ones" },
      { id: "c", text: "10 ones" },
      { id: "d", text: "2 ones" }
    ],
    answerId: "c",
    explanation: "1 ten is a bundle of 10 ones. 100 ones is tempting, but 100 ones make 10 tens.",
    hints: ["1 ten is a bundle of sticks. How many single sticks make one bundle?"]
  },
  {
    id: "g2-maths-place-b-q12",
    prompt: "35 = 30 + ?",
    options: [
      { id: "a", text: "3" },
      { id: "b", text: "35" },
      { id: "c", text: "0" },
      { id: "d", text: "5" }
    ],
    answerId: "d",
    explanation: "35 is 3 tens and 5 ones, so 35 = 30 + 5. 3 is tempting, but the 3 is already used in the 30.",
    hints: ["35 has 3 tens and some ones. 30 is the tens part; what is the ones digit of 35?"]
  },
  {
    id: "g2-maths-place-b-q13",
    prompt: "Greatest using digits 2 and 8?",
    options: [
      { id: "a", text: "82" },
      { id: "b", text: "28" },
      { id: "c", text: "20" },
      { id: "d", text: "8" }
    ],
    answerId: "a",
    explanation: "To make the greatest number, put the bigger digit, 8, in the tens place: 82. 28 is tempting, but that puts the smaller digit in the tens place and gives the least number.",
    hints: ["For the greatest number, put the bigger of 2 and 8 in the tens place."]
  },
  {
    id: "g2-maths-place-b-q14",
    prompt: "Least using digits 2 and 8?",
    options: [
      { id: "a", text: "82" },
      { id: "b", text: "28" },
      { id: "c", text: "20" },
      { id: "d", text: "8" }
    ],
    answerId: "b",
    explanation: "To make the least number, put the smaller digit, 2, in the tens place: 28. 82 is tempting, but that is the greatest number you can make.",
    hints: ["For the least number, put the smaller of 2 and 8 in the tens place."]
  },
  {
    id: "g2-maths-place-b-q15",
    prompt: "How many ones in 44?",
    options: [
      { id: "a", text: "40" },
      { id: "b", text: "44" },
      { id: "c", text: "4" },
      { id: "d", text: "8" }
    ],
    answerId: "c",
    explanation: "44 is 4 tens and 4 ones, so it has 4 ones. 40 is tempting, but 40 is the value of the 4 tens.",
    hints: ["The ones digit is the right-hand digit of 44.", "Take the tens out of 44. How many single ones are left?"]
  },
  {
    id: "g2-maths-place-b-q16",
    prompt: "2 tens more than 15 is\u2026",
    options: [
      { id: "a", text: "17" },
      { id: "b", text: "25" },
      { id: "c", text: "13" },
      { id: "d", text: "35" }
    ],
    answerId: "d",
    explanation: "2 tens is 20, and 15 + 20 = 35. 17 is tempting, but that adds 2 ones instead of 2 tens.",
    hints: ["Putting tens on top of 15 can only make it grow. A number smaller than 15 is wrong."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "\ud83e\uddf1",
    title: "Place Value",
    body: [
      "An interactive lesson with tap-to-reveal and a quick try.",
      "Optional -- practice sets stay unlocked either way.",
    ],
    cta: "Let's go!",
    visual: "place-value",
    speak: "Tens and ones build numbers.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "place-value",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Tens", reveal: "Bundles of 10", emoji: "\ud83d\udd1f" },
      { label: "Ones", reveal: "Loose ones", emoji: "1\ufe0f\u20e3" },
      { label: "Value", reveal: "Digit times place", emoji: "\u2728" }
    ],
  },
  {
    id: "t1",
    type: "try",
    title: "Quick try",
    prompt: "In 47, digit 4 means\u2026",
    options: [
        { id: "a", text: "4 ones" },
        { id: "b", text: "4 tens" },
        { id: "c", text: "47 tens" },
        { id: "d", text: "7 tens" }
    ],
    answerId: "b",
    why: "4 is in the tens place.",
    visual: "place-value",
    speak: "In 47, digit 4 means\u2026",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Nice work!",
    bullets: ["Tens and ones", "Expand the number", "Sets ready \u2014 16 each"],
    cta: "Back to chapter",
    speak: "You are ready for the practice sets.",
  },
];

export const g2MathsPlaceValue: ChapterDef = {
  id: "place-value",
  title: "Place Value",
  emoji: "\ud83e\uddf1",
  blurb: "Tens and ones",
  lesson,
  sets: [
    {
      id: "set-a",
      title: "Set A",
      questionCount: SET_A.length,
      topic: "numbers",
      questions: SET_A,
    },
    {
      id: "set-b",
      title: "Set B",
      questionCount: SET_B.length,
      topic: "numbers",
      questions: SET_B,
    },
  ],
  paperTopics: ["numbers", "add-sub"],
};

export const g2MathsPlaceValueQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
