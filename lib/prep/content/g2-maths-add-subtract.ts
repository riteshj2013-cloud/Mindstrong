import type { ChapterDef, PrepQuestion } from "../types";

/** Add & Subtract - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g2-maths-addsub-a-q01",
    prompt: "12 + 5 = ?",
    options: [
      { id: "a", text: "17" },
      { id: "b", text: "16" },
      { id: "c", text: "15" },
      { id: "d", text: "18" }
    ],
    answerId: "a",
    explanation: "12 + 5 = 17: start at 12 and count on five hops (13, 14, 15, 16, 17). 16 is tempting if you count one too few, counting 12 itself as the first hop.",
    hints: ["12 is 1 ten and 2 ones. When you add 5, which part of 12 changes: the tens or the ones?"]
  },
  {
    id: "g2-maths-addsub-a-q02",
    prompt: "20 \u2212 4 = ?",
    options: [
      { id: "a", text: "14" },
      { id: "b", text: "16" },
      { id: "c", text: "24" },
      { id: "d", text: "15" }
    ],
    answerId: "b",
    explanation: "You have ₹20 and spend ₹4. Then ₹16 is left, so 20 − 4 = 16. 24 is tempting if you put the ₹4 with the ₹20 instead of spending it.",
    hints: ["Count back 4 from 20, one step at a time."]
  },
  {
    id: "g2-maths-addsub-a-q03",
    prompt: "15 + 10 = ?",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "150" },
      { id: "c", text: "25" },
      { id: "d", text: "20" }
    ],
    answerId: "c",
    explanation: "15 + 10 = 25: adding 1 ten turns 1 ten into 2 tens, and the 5 ones stay. 5 is tempting, but that takes away instead of adding.",
    hints: ["Adding 10 adds 1 ten. 15 has 1 ten; how many tens after adding?"]
  },
  {
    id: "g2-maths-addsub-a-q04",
    prompt: "18 \u2212 8 = ?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "26" },
      { id: "c", text: "9" },
      { id: "d", text: "10" }
    ],
    answerId: "d",
    explanation: "18 is 1 ten and 8 ones. Take away the 8 ones and 1 ten is left. So 18 − 8 = 10. 9 is tempting if you count back 9 steps from 18 instead of 8.",
    hints: ["Taking 8 away from 18 removes all the ones. What is left in the tens?"]
  },
  {
    id: "g2-maths-addsub-a-q05",
    prompt: "9 + 6 = ?",
    options: [
      { id: "a", text: "15" },
      { id: "b", text: "14" },
      { id: "c", text: "16" },
      { id: "d", text: "13" }
    ],
    answerId: "a",
    explanation: "Make 10 first: 9 + 1 = 10. Then 6 has 5 left, and 10 + 5 = 15. So 9 + 6 = 15. 16 is tempting if you make 10 with the 1 but still add all 6: 10 + 6 = 16.",
    hints: ["Count on from 9."]
  },
  {
    id: "g2-maths-addsub-a-q06",
    prompt: "14 \u2212 5 = ?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "9" },
      { id: "c", text: "10" },
      { id: "d", text: "19" }
    ],
    answerId: "b",
    explanation: "Take 5 away from 14 and 9 are left, so 14 − 5 = 9. Check: 9 + 5 = 14. 10 is tempting if you say 14 as your first step back, so you stop one step early.",
    hints: ["Take 4 from 14 to reach 10, then take 1 more."]
  },
  {
    id: "g2-maths-addsub-a-q07",
    prompt: "Riya has 20 pencils. She gives 3. Left?",
    options: [
      { id: "a", text: "16" },
      { id: "b", text: "23" },
      { id: "c", text: "17" },
      { id: "d", text: "15" }
    ],
    answerId: "c",
    explanation: "Riya gives some pencils away, so take away: 20 − 3 = 17. 23 is tempting, but that adds 3 instead of taking them away.",
    hints: ["Riya starts with 20 pencils. Count back 3: 19, 18, and one more."]
  },
  {
    id: "g2-maths-addsub-a-q08",
    prompt: "7 + 8 = ?",
    options: [
      { id: "a", text: "14" },
      { id: "b", text: "16" },
      { id: "c", text: "13" },
      { id: "d", text: "15" }
    ],
    answerId: "d",
    explanation: "8 is one more than 7. Double 7 is 14, and one more makes 15. So 7 + 8 = 15. 14 is tempting if you stop at double 7 and forget the one extra.",
    hints: ["Use doubles: 7 + 7 = 14, so 7 + 8 is one more."]
  },
  {
    id: "g2-maths-addsub-a-q09",
    prompt: "30 \u2212 10 = ?",
    options: [
      { id: "a", text: "20" },
      { id: "b", text: "10" },
      { id: "c", text: "40" },
      { id: "d", text: "25" }
    ],
    answerId: "a",
    explanation: "30 is 3 tens and 10 is 1 ten. 3 tens take away 1 ten leaves 2 tens. So 30 − 10 = 20. 40 is tempting if you join the tens: 30 + 10 = 40, which is adding, not taking away.",
    hints: ["30 is 3 tens. Take away 1 ten. How many tens are left?"]
  },
  {
    id: "g2-maths-addsub-a-q10",
    prompt: "11 + 11 = ?",
    options: [
      { id: "a", text: "21" },
      { id: "b", text: "22" },
      { id: "c", text: "23" },
      { id: "d", text: "12" }
    ],
    answerId: "b",
    explanation: "11 + 11 = 22: 1 ten + 1 ten = 2 tens, and 1 one + 1 one = 2 ones. 12 is tempting, but that adds only 1 to 11 instead of all of 11.",
    hints: ["Add the tens of 11 and 11, then add the ones."]
  },
  {
    id: "g2-maths-addsub-a-q11",
    prompt: "A pencil costs \u20b98. An eraser costs \u20b95. Total?",
    options: [
      { id: "a", text: "\u20b912" },
      { id: "b", text: "\u20b914" },
      { id: "c", text: "\u20b913" },
      { id: "d", text: "\u20b93" }
    ],
    answerId: "c",
    explanation: "Buying both means adding: ₹8 + ₹5 = ₹13. ₹3 is tempting, but that is the difference in price, not the total.",
    hints: ["Add the pencil's ₹8 and the eraser's ₹5. Make 10 first with 8 + 2, then add 3 more."]
  },
  {
    id: "g2-maths-addsub-a-q12",
    prompt: "25 \u2212 5 = ?",
    options: [
      { id: "a", text: "15" },
      { id: "b", text: "30" },
      { id: "c", text: "10" },
      { id: "d", text: "20" }
    ],
    answerId: "d",
    explanation: "A tree has 25 mangoes and 5 are picked. So 25 − 5 = 20 mangoes are left. 30 is tempting if you add the picked mangoes back on: 25 + 5 = 30.",
    hints: ["Taking 5 from 25 removes the 5 ones. How many tens are left?"]
  },
  {
    id: "g2-maths-addsub-a-q13",
    prompt: "16 + 4 = ?",
    options: [
      { id: "a", text: "20" },
      { id: "b", text: "19" },
      { id: "c", text: "21" },
      { id: "d", text: "12" }
    ],
    answerId: "a",
    explanation: "16 + 4 = 20: start at 16 and count on 4. 12 is tempting, but that takes away instead of adding.",
    hints: ["6 ones and 4 ones make a full ten. Add it to the 1 ten in 16."]
  },
  {
    id: "g2-maths-addsub-a-q14",
    prompt: "19 \u2212 9 = ?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "10" },
      { id: "c", text: "28" },
      { id: "d", text: "11" }
    ],
    answerId: "b",
    explanation: "19 is 1 ten and 9 ones. Take away the 9 ones and 1 ten is left. So 19 − 9 = 10. 11 is tempting if you count 19 as one of the steps back and land one too high.",
    hints: ["Taking 9 from 19 removes all the ones. What number is left?"]
  },
  {
    id: "g2-maths-addsub-a-q15",
    prompt: "13 + 6 = ?",
    options: [
      { id: "a", text: "18" },
      { id: "b", text: "20" },
      { id: "c", text: "19" },
      { id: "d", text: "17" }
    ],
    answerId: "c",
    explanation: "13 + 6 = 19: start at 13 and count on six hops (14, 15, 16, 17, 18, 19). 18 is tempting if you count 13 itself as the first hop: 13, 14, 15, 16, 17, 18.",
    hints: ["Count on from 13."]
  },
  {
    id: "g2-maths-addsub-a-q16",
    prompt: "Which is correct?",
    options: [
      { id: "a", text: "10 \u2212 3 = 8" },
      { id: "b", text: "10 \u2212 3 = 6" },
      { id: "c", text: "10 \u2212 3 = 13" },
      { id: "d", text: "10 \u2212 3 = 7" }
    ],
    answerId: "d",
    explanation: "Take 3 away from 10. That leaves 7, because 7 + 3 = 10. So 10 − 3 = 7 is correct. 10 − 3 = 8 is tempting if you say 10 as your first step back.",
    hints: ["Work out 10 − 3 by counting back from 10.", "Start at 10 and say three numbers going down. Where do you stop?"]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g2-maths-addsub-b-q01",
    prompt: "14 + 5 = ?",
    options: [
      { id: "a", text: "19" },
      { id: "b", text: "18" },
      { id: "c", text: "20" },
      { id: "d", text: "15" }
    ],
    answerId: "a",
    explanation: "14 is 1 ten and 4 ones. Add 5 ones: 4 + 5 = 9 ones. So 14 + 5 = 19. 20 is tempting if your count runs one number past the end.",
    hints: ["Add the ones: 4 + 5. Keep the 1 ten of 14."]
  },
  {
    id: "g2-maths-addsub-b-q02",
    prompt: "22 \u2212 2 = ?",
    options: [
      { id: "a", text: "18" },
      { id: "b", text: "20" },
      { id: "c", text: "24" },
      { id: "d", text: "12" }
    ],
    answerId: "b",
    explanation: "22 is 2 tens and 2 ones. Take away the 2 ones and 2 tens are left. So 22 − 2 = 20. 12 is tempting if the 2 ones are taken off as a whole ten: 22 − 10 = 12.",
    hints: ["Taking 2 from 22 removes the 2 ones. How many tens are left?"]
  },
  {
    id: "g2-maths-addsub-b-q03",
    prompt: "8 + 9 = ?",
    options: [
      { id: "a", text: "16" },
      { id: "b", text: "18" },
      { id: "c", text: "17" },
      { id: "d", text: "15" }
    ],
    answerId: "c",
    explanation: "8 + 9 = 17: start at 9 and count on eight hops (10, 11, …, 17). 16 is tempting if you count 9 itself as the first hop: 9, 10, 11, 12, 13, 14, 15, 16.",
    hints: ["Make a ten: give 2 from the 9 to the 8. How many are left over from the 9?"]
  },
  {
    id: "g2-maths-addsub-b-q04",
    prompt: "17 \u2212 7 = ?",
    options: [
      { id: "a", text: "9" },
      { id: "b", text: "24" },
      { id: "c", text: "11" },
      { id: "d", text: "10" }
    ],
    answerId: "d",
    explanation: "17 is 1 ten and 7 ones. Take away the 7 ones and 1 ten is left, so 17 − 7 = 10. 24 is tempting if you add, 17 + 7 = 24, when the sign says take away.",
    hints: ["17 has 7 ones. Taking 7 away removes them all; what is left?"]
  },
  {
    id: "g2-maths-addsub-b-q05",
    prompt: "21 + 4 = ?",
    options: [
      { id: "a", text: "25" },
      { id: "b", text: "24" },
      { id: "c", text: "26" },
      { id: "d", text: "20" }
    ],
    answerId: "a",
    explanation: "21 is 2 tens and 1 one. Add 4 ones: 1 + 4 = 5 ones. So 21 + 4 = 25. 24 is tempting if you begin counting on at 21 itself and land one short.",
    hints: ["Add the ones: 1 + 4. Keep the 2 tens of 21."]
  },
  {
    id: "g2-maths-addsub-b-q06",
    prompt: "15 \u2212 6 = ?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "9" },
      { id: "c", text: "10" },
      { id: "d", text: "21" }
    ],
    answerId: "b",
    explanation: "Take 5 from 15 to reach 10. Then take 1 more to reach 9. So 15 − 6 = 9. 10 is tempting if you take away only the 5 and forget the last 1.",
    hints: ["Take 5 from 15 to reach 10, then take 1 more."]
  },
  {
    id: "g2-maths-addsub-b-q07",
    prompt: "Kabir has \u20b930. He spends \u20b910. Left?",
    options: [
      { id: "a", text: "\u20b910" },
      { id: "b", text: "\u20b940" },
      { id: "c", text: "\u20b920" },
      { id: "d", text: "\u20b915" }
    ],
    answerId: "c",
    explanation: "Kabir spends money, so take away: ₹30 − ₹10 = ₹20. ₹40 is tempting, but that adds the ₹10 instead of taking it away.",
    hints: ["Spending makes Kabir's money go down, not up. So he cannot end with more than \u20b930. Cross that one out."]
  },
  {
    id: "g2-maths-addsub-b-q08",
    prompt: "6 + 7 = ?",
    options: [
      { id: "a", text: "12" },
      { id: "b", text: "14" },
      { id: "c", text: "11" },
      { id: "d", text: "13" }
    ],
    answerId: "d",
    explanation: "6 is one less than 7. Double 7 is 14, so 6 + 7 is one less: 13. 14 is tempting if you use double 7 and forget that 6 is one less than 7.",
    hints: ["Count on from 6."]
  },
  {
    id: "g2-maths-addsub-b-q09",
    prompt: "40 \u2212 20 = ?",
    options: [
      { id: "a", text: "20" },
      { id: "b", text: "10" },
      { id: "c", text: "60" },
      { id: "d", text: "30" }
    ],
    answerId: "a",
    explanation: "40 is 4 tens. Take away 2 tens and 2 tens are left, so 40 − 20 = 20. 30 is tempting if you take away only 1 ten instead of 2 tens.",
    hints: ["40 is 4 tens. Take away 2 tens. How many tens are left?"]
  },
  {
    id: "g2-maths-addsub-b-q10",
    prompt: "12 + 12 = ?",
    options: [
      { id: "a", text: "22" },
      { id: "b", text: "24" },
      { id: "c", text: "26" },
      { id: "d", text: "12" }
    ],
    answerId: "b",
    explanation: "12 + 12 = 24: 1 ten + 1 ten = 2 tens, and 2 ones + 2 ones = 4 ones. 22 is tempting, but that adds only the ten of the second 12 and forgets its 2 ones.",
    hints: ["Add the tens of 12 and 12, then add the ones."]
  },
  {
    id: "g2-maths-addsub-b-q11",
    prompt: "A toy costs \u20b915. A ball costs \u20b910. Total?",
    options: [
      { id: "a", text: "\u20b920" },
      { id: "b", text: "\u20b95" },
      { id: "c", text: "\u20b925" },
      { id: "d", text: "\u20b930" }
    ],
    answerId: "c",
    explanation: "Buying both means adding: ₹15 + ₹10 = ₹25. ₹5 is tempting, but that is the difference in price, not the total.",
    hints: ["Adding the ball's ₹10 adds 1 ten to the toy's ₹15."]
  },
  {
    id: "g2-maths-addsub-b-q12",
    prompt: "28 \u2212 8 = ?",
    options: [
      { id: "a", text: "18" },
      { id: "b", text: "36" },
      { id: "c", text: "10" },
      { id: "d", text: "20" }
    ],
    answerId: "d",
    explanation: "28 is 2 tens and 8 ones. Take away the 8 ones and 2 tens are left. So 28 − 8 = 20. 36 is tempting if you see 28 and 8 and add them: 28 + 8 = 36.",
    hints: ["Taking 8 from 28 removes the 8 ones. How many tens are left?"]
  },
  {
    id: "g2-maths-addsub-b-q13",
    prompt: "9 + 9 = ?",
    options: [
      { id: "a", text: "18" },
      { id: "b", text: "16" },
      { id: "c", text: "19" },
      { id: "d", text: "17" }
    ],
    answerId: "a",
    explanation: "Double 9 is 18, so 9 + 9 = 18. 17 is tempting if your first finger lands on 9 itself, so you count one number short.",
    hints: ["9 + 10 is 19. So 9 + 9 is one less than that."]
  },
  {
    id: "g2-maths-addsub-b-q14",
    prompt: "16 \u2212 6 = ?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "10" },
      { id: "c", text: "22" },
      { id: "d", text: "12" }
    ],
    answerId: "b",
    explanation: "Meena had 16 bangles and 6 broke. So 16 − 6 = 10 bangles are left. 22 is tempting if you add the broken bangles, 16 + 6 = 22, instead of taking them away.",
    hints: ["16 has 6 ones. Taking all 6 away leaves only the tens; what number is that?"]
  },
  {
    id: "g2-maths-addsub-b-q15",
    prompt: "23 + 5 = ?",
    options: [
      { id: "a", text: "27" },
      { id: "b", text: "29" },
      { id: "c", text: "28" },
      { id: "d", text: "18" }
    ],
    answerId: "c",
    explanation: "23 + 5 = 28: start at 23 and count on 5. 18 is tempting, but that takes away instead of adding.",
    hints: ["Add the ones: 3 + 5. Keep the 2 tens of 23."]
  },
  {
    id: "g2-maths-addsub-b-q16",
    prompt: "Which addition fact is correct?",
    options: [
      { id: "a", text: "12 + 3 = 14" },
      { id: "b", text: "12 + 3 = 16" },
      { id: "c", text: "12 + 3 = 9" },
      { id: "d", text: "12 + 3 = 15" }
    ],
    answerId: "d",
    explanation: "12 and 3 more make 15, so 12 + 3 = 15 is correct. Adding makes the number bigger. 12 + 3 = 9 is tempting if you take 3 away instead: 12 − 3 = 9.",
    hints: ["Work out the addition 12 + 3 by counting on from 12.", "Say 12, then three more numbers. Which fact ends with the number you stopped on?"]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "\ud83e\uddee",
    title: "Add & Subtract",
    body: [
      "An interactive lesson with tap-to-reveal and a quick try.",
      "Optional -- practice sets stay unlocked either way.",
    ],
    cta: "Let's go!",
    visual: "number-line",
    speak: "Add puts together. Subtract takes away.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "number-line",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Add", reveal: "More altogether", emoji: "\u2795" },
      { label: "Subtract", reveal: "Take away", emoji: "\u2796" },
      { label: "Check", reveal: "Count carefully", emoji: "\u2705" }
    ],
  },
  {
    id: "t1",
    type: "try",
    title: "Quick try",
    prompt: "12 + 5 = ?",
    options: [
        { id: "a", text: "16" },
        { id: "b", text: "17" },
        { id: "c", text: "15" },
        { id: "d", text: "18" }
    ],
    answerId: "b",
    why: "12 + 5 = 17.",
    visual: "number-line",
    speak: "12 + 5 = ?",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Nice work!",
    bullets: ["Add or take away", "Use rupee stories too", "Sets ready \u2014 16 each"],
    cta: "Back to chapter",
    speak: "You are ready for the practice sets.",
  },
];

export const g2MathsAddSubtract: ChapterDef = {
  id: "add-subtract",
  title: "Add & Subtract",
  emoji: "\ud83e\uddee",
  blurb: "Within 40 \u2014 put together & take away",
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

export const g2MathsAddSubtractQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
