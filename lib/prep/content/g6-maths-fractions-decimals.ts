import type { ChapterDef, PrepQuestion } from "../types";
import { g6MathsFractionsDecimalsAchievers } from "./g6-maths-fractions-decimals-achievers";

/** Fractions & Decimals - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g6-maths-frac-a-q01",
    prompt: "What is 3/4 + 1/4?",
    options: [
      { id: "a", text: "1" },
      { id: "b", text: "4/8" },
      { id: "c", text: "3/8" },
      { id: "d", text: "3/16" }
    ],
    answerId: "a",
    explanation: "Like denominators: 3/4 + 1/4 = 4/4 = 1. 4/8 is tempting if you add the tops and the bottoms instead of matching denominators first; with a common denominator the sum is 1.",
    hints: ["Times is not plus. Multiplying 3/4 by the other quarter gives a choice that is wrong, so cross it out."]
  },
  {
    id: "g6-maths-frac-a-q02",
    prompt: "What is 5/6 − 1/6 in its simplest form?",
    options: [
      { id: "a", text: "4/3" },
      { id: "b", text: "2/3" },
      { id: "c", text: "6/6" },
      { id: "d", text: "4/12" }
    ],
    answerId: "b",
    explanation: "5/6 − 1/6 = 4/6, and dividing the top and bottom by 2 gives 2/3. 4/12 is tempting if you subtract the tops but add the bottoms, 6 + 6 = 12.",
    hints: ["Taking 1/6 away cannot give the same as adding it. Cross out the choice you get by adding the tops."]
  },
  {
    id: "g6-maths-frac-a-q03",
    prompt: "Which fraction is equivalent to 2/3?",
    options: [
      { id: "a", text: "3/2" },
      { id: "b", text: "2/6" },
      { id: "c", text: "4/6" },
      { id: "d", text: "6/3" }
    ],
    answerId: "c",
    explanation: "Multiply the top and bottom of 2/3 by the same number, 2: (2 × 2)/(3 × 2) = 4/6. 2/6 is tempting if you double only the bottom number, 3 × 2 = 6, and leave the top as 2.",
    hints: ["Multiply the top and bottom of 2/3 by the same number, such as 2."]
  },
  {
    id: "g6-maths-frac-a-q04",
    prompt: "What is 2/5 of 40?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "20" },
      { id: "c", text: "10" },
      { id: "d", text: "16" }
    ],
    answerId: "d",
    explanation: "2/5 of 40 = 2 × (40 ÷ 5) = 16. 20 is tempting if you take half of 40 instead of two-fifths.",
    hints: ["2/5 means 2 out of every 5 equal parts. Share 40 into 5 equal groups. How many of those groups does 2/5 ask you to take?"]
  },
  {
    id: "g6-maths-frac-a-q05",
    prompt: "Convert 0.7 to a fraction in simplest form.",
    options: [
      { id: "a", text: "7/10" },
      { id: "b", text: "7/100" },
      { id: "c", text: "10/7" },
      { id: "d", text: "7/1" }
    ],
    answerId: "a",
    explanation: "The 7 in 0.7 is in the tenths place, so 0.7 = 7/10, which is already in simplest form. 7/100 is tempting if you read the 7 as 7 hundredths instead of 7 tenths.",
    hints: ["Dropping the point from 0.7 gives a whole number, which is much more than 0.7. Cross out that choice."]
  },
  {
    id: "g6-maths-frac-a-q06",
    prompt: "Convert 3/5 to a decimal.",
    options: [
      { id: "a", text: "0.35" },
      { id: "b", text: "0.6" },
      { id: "c", text: "1.5" },
      { id: "d", text: "0.06" }
    ],
    answerId: "b",
    explanation: "3 ÷ 5 = 0.6. 0.35 is tempting if you miscount the decimal places when writing the fraction as a decimal (or the other way round).",
    hints: ["Make the bottom 10: multiply the top and bottom of 3/5 by 2. Then write the tenths as a decimal."]
  },
  {
    id: "g6-maths-frac-a-q07",
    prompt: "Which is greater: 0.45 or 0.5?",
    options: [
      { id: "a", text: "0.45" },
      { id: "b", text: "Equal" },
      { id: "c", text: "0.5" },
      { id: "d", text: "Cannot tell" }
    ],
    answerId: "c",
    explanation: "0.50 > 0.45, so 0.5 is greater. 0.45 is tempting if you compare the wrong parts of the numbers, but the correct comparison gives 0.5.",
    hints: ["Give both numbers two decimal places by adding a zero, then compare the hundredths with 0.45."]
  },
  {
    id: "g6-maths-frac-a-q08",
    prompt: "What is 1.2 + 0.35?",
    options: [
      { id: "a", text: "1.45" },
      { id: "b", text: "4.7" },
      { id: "c", text: "0.155" },
      { id: "d", text: "1.55" }
    ],
    answerId: "d",
    explanation: "1.20 + 0.35 = 1.55. 1.45 is tempting if you rename 1.20 as 120 hundredths and then slip a place when adding; aligning the points gives 1.55.",
    hints: ["Line up the decimal points: write 1.2 as 1.20, then add 0.35."]
  },
  {
    id: "g6-maths-frac-a-q09",
    prompt: "What is 4.5 − 1.75?",
    options: [
      { id: "a", text: "2.75" },
      { id: "b", text: "3.25" },
      { id: "c", text: "2.25" },
      { id: "d", text: "6.25" }
    ],
    answerId: "a",
    explanation: "4.50 − 1.75 = 2.75. 3.25 is tempting if you add whole-number and decimal parts in separate columns and mis-carry; careful addition gives 2.75.",
    hints: ["Write 4.5 as 4.50, line up the decimal points, then subtract 1.75."]
  },
  {
    id: "g6-maths-frac-a-q10",
    prompt: "What is 0.6 × 0.2?",
    options: [
      { id: "a", text: "1.2" },
      { id: "b", text: "0.12" },
      { id: "c", text: "0.012" },
      { id: "d", text: "12" }
    ],
    answerId: "b",
    explanation: "6 × 2 = 12 with two decimal places total → 0.12. 0.012 is tempting if you flip only one fraction when dividing; multiply by the reciprocal of the divisor to get 0.12.",
    hints: ["Multiply 6 × 2, then count the decimal places in 0.6 and 0.2 together."]
  },
  {
    id: "g6-maths-frac-a-q11",
    prompt: "Express 125/100 as a decimal.",
    options: [
      { id: "a", text: "12.5" },
      { id: "b", text: "0.125" },
      { id: "c", text: "1.25" },
      { id: "d", text: "125" }
    ],
    answerId: "c",
    explanation: "125/100 = 1.25. 125 is tempting if you miscount the decimal places when writing the fraction as a decimal (or the other way round).",
    hints: ["Denominator 100 → two digits after the decimal."]
  },
  {
    id: "g6-maths-frac-a-q12",
    prompt: "A ribbon is 3/4 m long. Another is 5/8 m. Total length?",
    options: [
      { id: "a", text: "8/12 m" },
      { id: "b", text: "11/8 m" },
      { id: "c", text: "1 1/8 m" },
      { id: "d", text: "1 3/8 m" }
    ],
    answerId: "d",
    explanation: "3/4 = 6/8; 6/8 + 5/8 = 11/8 = 1 3/8 m. 1 1/8 m is tempting if you subtract tops and bottoms without a common denominator.",
    hints: ["Change 3/4 m into eighths, add 5/8 m, then write the improper fraction as a mixed number."]
  },
  {
    id: "g6-maths-frac-a-q13",
    prompt: "Which decimal equals 7/20?",
    options: [
      { id: "a", text: "0.35" },
      { id: "b", text: "0.72" },
      { id: "c", text: "0.07" },
      { id: "d", text: "3.5" }
    ],
    answerId: "a",
    explanation: "7 ÷ 20 = 0.35. 0.07 is tempting if you miscount the decimal places when writing the fraction as a decimal (or the other way round).",
    hints: ["Divide 7 by 20."]
  },
  {
    id: "g6-maths-frac-a-q14",
    prompt: "Write 18/24 in its simplest form.",
    options: [
      { id: "a", text: "6/12" },
      { id: "b", text: "3/4" },
      { id: "c", text: "2/3" },
      { id: "d", text: "4/3" }
    ],
    answerId: "b",
    explanation: "The HCF of 18 and 24 is 6, so 18/24 = 3/4. 6/12 is tempting if you subtract 12 from the top and the bottom instead of dividing both by the same number.",
    hints: ["Simplest form means dividing top and bottom by one number. Taking 12 off both is not that, so drop the choice made that way."]
  },
  {
    id: "g6-maths-frac-a-q15",
    prompt: "What is 2.5 × 4?",
    options: [
      { id: "a", text: "1.0" },
      { id: "b", text: "6.5" },
      { id: "c", text: "10" },
      { id: "d", text: "8.5" }
    ],
    answerId: "c",
    explanation: "2.5 × 4 = 10. 6.5 is tempting if you treat the decimals as fractions with different denominators and add tops only; aligning tenths gives 10.",
    hints: ["Split 2.5 into 2 and 0.5, multiply each part by 4, then add."]
  },
  {
    id: "g6-maths-frac-a-q16",
    prompt: "Ravi walks 2.4 km in the morning and 1.85 km in the evening. Total?",
    options: [
      { id: "a", text: "3.25 km" },
      { id: "b", text: "4.125 km" },
      { id: "c", text: "3.125 km" },
      { id: "d", text: "4.25 km" }
    ],
    answerId: "d",
    explanation: "2.40 + 1.85 = 4.25 km. 3.25 km is tempting if you forget to carry the 1 from 4 + 8 tenths.",
    hints: ["Write 2.4 km as 2.40 km, line up the decimal points, then add Ravi's 1.85 km."]
  },
  {
    id: "g6-maths-frac-a-q17",
    prompt: "Which is a proper fraction?",
    options: [
      { id: "a", text: "3/7" },
      { id: "b", text: "5/4" },
      { id: "c", text: "4/4" },
      { id: "d", text: "9/5" }
    ],
    answerId: "a",
    explanation: "A proper fraction has numerator smaller than denominator: 3/7. 5/4 is tempting if you subtract the denominators as well as the numerators; over a common denominator the difference is 3/7.",
    hints: ["Proper means top < bottom."]
  },
  {
    id: "g6-maths-frac-a-q18",
    prompt: "Convert 2 1/4 to an improper fraction.",
    options: [
      { id: "a", text: "5/4" },
      { id: "b", text: "9/4" },
      { id: "c", text: "8/4" },
      { id: "d", text: "6/4" }
    ],
    answerId: "b",
    explanation: "Each whole is 4 quarters, so 2 wholes are 2 × 4 = 8 quarters, and 1 more quarter makes 8 + 1 = 9. So 2 1/4 = 9/4. 8/4 is tempting if you stop at the 8 quarters in the 2 wholes and forget to add the extra 1 quarter.",
    hints: ["Each whole has 4 quarters. Find the quarters in 2 wholes, then add 1 more quarter."]
  },
  {
    id: "g6-maths-frac-a-q19",
    prompt: "What is 3/8 of ₹240?",
    options: [
      { id: "a", text: "₹30" },
      { id: "b", text: "₹60" },
      { id: "c", text: "₹90" },
      { id: "d", text: "₹80" }
    ],
    answerId: "c",
    explanation: "240 ÷ 8 = 30; 30 × 3 = ₹90. ₹30 is tempting if you treat a mixed number as an improper fraction with the wrong conversion; converting carefully gives ₹90.",
    hints: ["Find 1/8 of ₹240 by dividing by 8, then multiply by 3."]
  },
  {
    id: "g6-maths-frac-a-q20",
    prompt: "Arrange ascending: 0.09, 0.9, 0.19.",
    options: [
      { id: "a", text: "0.9, 0.19, 0.09" },
      { id: "b", text: "0.09, 0.9, 0.19" },
      { id: "c", text: "0.19, 0.09, 0.9" },
      { id: "d", text: "0.09, 0.19, 0.9" }
    ],
    answerId: "d",
    explanation: "As decimals: 0.09 < 0.19 < 0.90, so ascending order is 0.09, 0.19, 0.9. 0.09, 0.9, 0.19 is tempting if you compare digit strings without lining up place values.",
    hints: ["Write 0.09, 0.9 and 0.19 with two decimal places each, then compare the hundredths."]
  },
  {
    id: "g6-maths-frac-a-q21",
    prompt: "What is 1 − 0.37?",
    options: [
      { id: "a", text: "0.63" },
      { id: "b", text: "0.73" },
      { id: "c", text: "1.37" },
      { id: "d", text: "0.67" }
    ],
    answerId: "a",
    explanation: "Write 1 as 1.00 and subtract: 1.00 − 0.37 = 0.63. Check: 0.63 + 0.37 = 1. 0.73 is tempting if you borrow for the hundredths, 10 − 7 = 3, but forget that the tenths column lent one, so you take 10 − 3 = 7 instead of 9 − 3 = 6.",
    hints: ["Write 1 as 1.00, then subtract 0.37. Check: your answer plus 0.37 should make 1."]
  },
  {
    id: "g6-maths-frac-a-q22",
    prompt: "Which is equal to 0.25?",
    options: [
      { id: "a", text: "1/2" },
      { id: "b", text: "1/4" },
      { id: "c", text: "1/5" },
      { id: "d", text: "2/5" }
    ],
    answerId: "b",
    explanation: "0.25 = 25/100 = 1/4. 1/2 is tempting if you flip the dividend instead of the divisor when dividing fractions.",
    hints: ["0.25 is 25 hundredths. Write 25/100 and simplify by dividing top and bottom by 25."]
  },
  {
    id: "g6-maths-frac-a-q23",
    prompt: "Compute 7/10 + 0.2.",
    options: [
      { id: "a", text: "0.72" },
      { id: "b", text: "1.0" },
      { id: "c", text: "0.9" },
      { id: "d", text: "0.5" }
    ],
    answerId: "c",
    explanation: "7/10 = 0.7; 0.7 + 0.2 = 0.9. 0.72 is tempting if you forget a trailing zero when lining up tenths and hundredths; lining up from the point gives 0.9 when you revisit the compute.",
    hints: ["Write 7/10 as a decimal first, then add 0.2."]
  },
  {
    id: "g6-maths-frac-a-q24",
    prompt: "A bottle holds 1.5 L. Meera pours out 3/5 L. How much is left?",
    options: [
      { id: "a", text: "1.1 L" },
      { id: "b", text: "0.8 L" },
      { id: "c", text: "1.2 L" },
      { id: "d", text: "0.9 L" }
    ],
    answerId: "d",
    explanation: "3/5 = 0.6; 1.5 − 0.6 = 0.9 L. 1.1 L is tempting if you read 3/5 as 0.4 L, but 3/5 = 0.6, so 0.9 L is left.",
    hints: ["Change Meera's 3/5 L into a decimal by making the bottom 10. Then subtract it from 1.5 L."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g6-maths-frac-b-q01",
    prompt: "What is 1/3 + 1/6?",
    options: [
      { id: "a", text: "1/2" },
      { id: "b", text: "2/9" },
      { id: "c", text: "1/9" },
      { id: "d", text: "2/6" }
    ],
    answerId: "a",
    explanation: "1/3 = 2/6; 2/6 + 1/6 = 3/6 = 1/2. 2/9 is tempting if you add the numerators and the denominators, instead of using a common denominator.",
    hints: ["Common denominator of 3 and 6."]
  },
  {
    id: "g6-maths-frac-b-q02",
    prompt: "What is 5/8 − 1/4?",
    options: [
      { id: "a", text: "4/8" },
      { id: "b", text: "3/8" },
      { id: "c", text: "7/8" },
      { id: "d", text: "4/4" }
    ],
    answerId: "b",
    explanation: "1/4 = 2/8, so 5/8 − 2/8 = 3/8. 4/8 is tempting if you take 1 from the top of 5/8 without first writing 1/4 as 2/8.",
    hints: ["Don't take top from top and bottom from bottom when the bottoms are 8 and 4. Strike the choice made that way."]
  },
  {
    id: "g6-maths-frac-b-q03",
    prompt: "Which pair are equivalent?",
    options: [
      { id: "a", text: "1/2 and 2/3" },
      { id: "b", text: "2/4 and 3/9" },
      { id: "c", text: "3/5 and 6/10" },
      { id: "d", text: "4/6 and 2/2" }
    ],
    answerId: "c",
    explanation: "Multiply the top and bottom of 3/5 by 2: (3 × 2)/(5 × 2) = 6/10. So 3/5 and 6/10 are equivalent. 1/2 and 2/3 is tempting if you add 1 to the top and the bottom of 1/2 instead of multiplying both by the same number.",
    hints: ["Simplify both fractions in every pair. An equivalent pair reduces to the same simplest form."]
  },
  {
    id: "g6-maths-frac-b-q04",
    prompt: "What is 3/4 of 2.4?",
    options: [
      { id: "a", text: "0.8" },
      { id: "b", text: "3.2" },
      { id: "c", text: "1.2" },
      { id: "d", text: "1.8" }
    ],
    answerId: "d",
    explanation: "2.4 ÷ 4 = 0.6 and 0.6 × 3 = 1.8. 1.2 is tempting if you take only half of 2.4 (2 of the 4 parts) instead of 3 of the 4 parts.",
    hints: ["3/4 of a number means 3 of its 4 equal parts. What is one of the 4 equal parts of 2.4?"]
  },
  {
    id: "g6-maths-frac-b-q05",
    prompt: "Nishtha marks 0.3 and 0.4 on a number line in her notebook in Nashik. Which fraction lies between these two marks?",
    options: [
      { id: "a", text: "1/3" },
      { id: "b", text: "3/4" },
      { id: "c", text: "2/5" },
      { id: "d", text: "3/10" }
    ],
    answerId: "a",
    explanation: "Write each fraction as a decimal: 1/3 = 0.333…, which is more than 0.3 and less than 0.4. 2/5 = 0.4 and 3/10 = 0.3 sit exactly on the marks, not between them, and 3/4 = 0.75 is far past 0.4. 3/4 is tempting because it is made of the digits 3 and 4, but it means three quarters, not a number between 0.3 and 0.4.",
    hints: ["Turn each fraction into a decimal and test it against the two marks on Nishtha's number line."]
  },
  {
    id: "g6-maths-frac-b-q06",
    prompt: "Convert 9/4 to a mixed number.",
    options: [
      { id: "a", text: "1 1/4" },
      { id: "b", text: "2 1/4" },
      { id: "c", text: "2 1/9" },
      { id: "d", text: "4/9" }
    ],
    answerId: "b",
    explanation: "Share 9 into 4s: 2 × 4 = 8 and 9 − 8 = 1, so 9 ÷ 4 is 2 with 1 left over. That is 2 wholes and 1 quarter: 2 1/4. 2 1/9 is tempting if you put the leftover 1 over 9, the old top number, instead of over the 4.",
    hints: ["How many whole 4s fit in 9? That is the whole part; the remainder stays over 4."]
  },
  {
    id: "g6-maths-frac-b-q07",
    prompt: "What is 2.05 + 3.7?",
    options: [
      { id: "a", text: "5.12" },
      { id: "b", text: "5.775" },
      { id: "c", text: "5.75" },
      { id: "d", text: "23.75" }
    ],
    answerId: "c",
    explanation: "2.05 + 3.70 = 5.75. 5.775 is tempting if you annex zeros unevenly before adding; writing equal decimal places first gives 5.75.",
    hints: ["Write 3.7 as 3.70, line up the decimal points, then add 2.05."]
  },
  {
    id: "g6-maths-frac-b-q08",
    prompt: "What is 6 − 2.48?",
    options: [
      { id: "a", text: "4.52" },
      { id: "b", text: "3.62" },
      { id: "c", text: "4.62" },
      { id: "d", text: "3.52" }
    ],
    answerId: "d",
    explanation: "6.00 − 2.48 = 3.52. 4.52 is tempting if you borrow to work out .00 − .48 = .52 but forget that the borrow turns the 6 into 5, so you still write 6 − 2 = 4 in the ones place.",
    hints: ["Write 6 as 6.00, then subtract."]
  },
  {
    id: "g6-maths-frac-b-q09",
    prompt: "What is 1.5 ÷ 0.3?",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "0.5" },
      { id: "c", text: "4.5" },
      { id: "d", text: "0.45" }
    ],
    answerId: "a",
    explanation: "Multiply both numbers by 10 so you divide by a whole number: 1.5 ÷ 0.3 = 15 ÷ 3 = 5. Check: 5 × 0.3 = 1.5. 0.5 is tempting if you multiply only 0.3 by 10 and then work out 1.5 ÷ 3 = 0.5.",
    hints: ["Multiply 0.3 and the other number by 10 to remove the decimals. Then divide."]
  },
  {
    id: "g6-maths-frac-b-q10",
    prompt: "A book costs ₹85.50. A notebook costs ₹24.75. Total?",
    options: [
      { id: "a", text: "₹100.25" },
      { id: "b", text: "₹110.25" },
      { id: "c", text: "₹109.25" },
      { id: "d", text: "₹111.25" }
    ],
    answerId: "b",
    explanation: "85.50 + 24.75 = ₹110.25. ₹100.25 is tempting if you drop the carry into the tens (8 + 2 + 1 = 11).",
    hints: ["Add the rupees ₹85 + ₹24, then the paise 50 + 75, carrying 100 paise over as ₹1."]
  },
  {
    id: "g6-maths-frac-b-q11",
    prompt: "Which is least?",
    options: [
      { id: "a", text: "0.101" },
      { id: "b", text: "0.11" },
      { id: "c", text: "0.1" },
      { id: "d", text: "0.1001" }
    ],
    answerId: "c",
    explanation: "0.1000 is smaller than 0.1001, 0.1010 and 0.1100. 0.1001 is tempting if you compare the wrong parts of the numbers, but the correct comparison gives 0.1.",
    hints: ["To find the least, write each with four decimal places, so 0.11 becomes 0.1100. Then compare digit by digit."]
  },
  {
    id: "g6-maths-frac-b-q12",
    prompt: "Express 4.2 as a fraction in simplest form.",
    options: [
      { id: "a", text: "42/1" },
      { id: "b", text: "4/2" },
      { id: "c", text: "42/100" },
      { id: "d", text: "21/5" }
    ],
    answerId: "d",
    explanation: "4.2 = 42/10, and dividing the top and bottom by 2 gives 21/5. 42/100 is tempting if you read the 2 as hundredths instead of tenths.",
    hints: ["4.2 is more than a whole one, so a choice worth less than 1 cannot be it. Strike that one out first."]
  },
  {
    id: "g6-maths-frac-b-q13",
    prompt: "What is 2/3 × 9/10 in its simplest form?",
    options: [
      { id: "a", text: "3/5" },
      { id: "b", text: "18/13" },
      { id: "c", text: "11/13" },
      { id: "d", text: "2/10" }
    ],
    answerId: "a",
    explanation: "2/3 × 9/10 = 18/30, and dividing the top and bottom by 6 gives 3/5. 11/13 is tempting if you add the tops and the bottoms instead of multiplying them.",
    hints: ["Multiply tops and bottoms, or first cancel the 3 with the 9. Then simplify fully."]
  },
  {
    id: "g6-maths-frac-b-q14",
    prompt: "A tank is 5/8 full. If capacity is 40 L, how many litres are in it?",
    options: [
      { id: "a", text: "20 L" },
      { id: "b", text: "25 L" },
      { id: "c", text: "32 L" },
      { id: "d", text: "15 L" }
    ],
    answerId: "b",
    explanation: "5/8 × 40 = 25 L. 20 L is tempting if you subtract tops and bottoms without a common denominator.",
    hints: ["Fraction of the whole capacity."]
  },
  {
    id: "g6-maths-frac-b-q15",
    prompt: "Round 3.678 to 2 decimal places.",
    options: [
      { id: "a", text: "3.67" },
      { id: "b", text: "3.70" },
      { id: "c", text: "3.68" },
      { id: "d", text: "3.60" }
    ],
    answerId: "c",
    explanation: "The third decimal is 8 ≥ 5, so 3.68. 3.67 is tempting if you add whole-number and decimal parts in separate columns and mis-carry; careful addition gives 3.68 when you revisit the round.",
    hints: ["Look at the third decimal digit, 8. Since it is 5 or more, round the second digit up."]
  },
  {
    id: "g6-maths-frac-b-q16",
    prompt: "What is 0.4 + 2/5?",
    options: [
      { id: "a", text: "1.0" },
      { id: "b", text: "0.6" },
      { id: "c", text: "0.9" },
      { id: "d", text: "0.8" }
    ],
    answerId: "d",
    explanation: "2/5 = 0.4, so 0.4 + 0.4 = 0.8. 0.6 is tempting if you treat 2/5 as 0.2 and add 0.4 + 0.2.",
    hints: ["Convert 2/5 to a decimal first."]
  },
  {
    id: "g6-maths-frac-b-q17",
    prompt: "Which decimal is equal to 3/8?",
    options: [
      { id: "a", text: "0.375" },
      { id: "b", text: "0.35" },
      { id: "c", text: "0.38" },
      { id: "d", text: "0.125" }
    ],
    answerId: "a",
    explanation: "3 ÷ 8 = 0.375. 0.38 is tempting if you miscount the decimal places when writing the fraction as a decimal (or the other way round).",
    hints: ["Divide 3 by 8."]
  },
  {
    id: "g6-maths-frac-b-q18",
    prompt: "Compute 12.6 ÷ 3.",
    options: [
      { id: "a", text: "3.2" },
      { id: "b", text: "4.2" },
      { id: "c", text: "42" },
      { id: "d", text: "0.42" }
    ],
    answerId: "b",
    explanation: "Split 12.6 into 12 and 0.6: 12 ÷ 3 = 4 and 0.6 ÷ 3 = 0.2, so 12.6 ÷ 3 = 4.2. Check: 4.2 × 3 = 12.6. 42 is tempting if you divide 126 by 3 and forget to put the decimal point back.",
    hints: ["Divide 12 by 3, then 0.6 by 3, and add the two results."]
  },
  {
    id: "g6-maths-frac-b-q19",
    prompt: "A pizza is cut into 8 equal slices. Mira eats 3. What fraction remains?",
    options: [
      { id: "a", text: "3/8" },
      { id: "b", text: "3/5" },
      { id: "c", text: "5/8" },
      { id: "d", text: "8/5" }
    ],
    answerId: "c",
    explanation: "8 − 3 = 5 slices left → 5/8. 3/8 is tempting because it is the part used up, but the question asks for what is left, which is 5/8.",
    hints: ["Slices left = 8 − 3. Write the slices left over the 8 slices of the whole pizza."]
  },
  {
    id: "g6-maths-frac-b-q20",
    prompt: "What is 7/2 − 1.5?",
    options: [
      { id: "a", text: "3.5" },
      { id: "b", text: "5.5" },
      { id: "c", text: "1" },
      { id: "d", text: "2" }
    ],
    answerId: "d",
    explanation: "7/2 = 3.5; 3.5 − 1.5 = 2. 1 is tempting if you subtract tops and bottoms without a common denominator.",
    hints: ["Divide 7 by the bottom number to make a decimal, then subtract 1.5."]
  },
  {
    id: "g6-maths-frac-b-q21",
    prompt: "Mrinalini's grandmother in Rajkot uses 3/8 kg of peanuts from a 1 kg packet to make chikki. Which decimal shows the amount of peanuts she uses?",
    options: [
      { id: "a", text: "0.375 kg" },
      { id: "b", text: "0.38 kg" },
      { id: "c", text: "3.8 kg" },
      { id: "d", text: "0.83 kg" }
    ],
    answerId: "a",
    explanation: "3/8 means 3 ÷ 8. Since 1/8 = 0.125, 3/8 = 3 × 0.125 = 0.375, so she uses 0.375 kg of peanuts. 0.38 kg is tempting if you just write the digits 3 and 8 after the decimal point, but 0.38 is 38/100, not 3/8.",
    hints: ["Mrinalini's grandmother's fraction is a division; divide the numerator by the denominator, adding zeros after the decimal point."]
  },
  {
    id: "g6-maths-frac-b-q22",
    prompt: "Which statement about 0.7 and 7/10 is true?",
    options: [
      { id: "a", text: "0.7 > 7/10" },
      { id: "b", text: "0.7 = 7/10" },
      { id: "c", text: "0.7 < 7/10" },
      { id: "d", text: "0.07 = 7/10" }
    ],
    answerId: "b",
    explanation: "7/10 = 0.7 exactly. 0.7 < 7/10 is tempting if you think a decimal looks smaller than a fraction with the same digits; they are equal.",
    hints: ["Write both amounts with the same kind of number — both decimals, or both fractions — before you compare."]
  },
  {
    id: "g6-maths-frac-b-q23",
    prompt: "A rope is 6.4 m. Cut into pieces of 0.8 m each. How many pieces?",
    options: [
      { id: "a", text: "7" },
      { id: "b", text: "9" },
      { id: "c", text: "8" },
      { id: "d", text: "6" }
    ],
    answerId: "c",
    explanation: "6.4 ÷ 0.8 = 64 ÷ 8 = 8. 7 is tempting if you subtract the denominators as well as the numerators; over a common denominator the difference is 8.",
    hints: ["Divide total length by piece length."]
  },
  {
    id: "g6-maths-frac-b-q24",
    prompt: "What is 5/6 of 18?",
    options: [
      { id: "a", text: "12" },
      { id: "b", text: "9" },
      { id: "c", text: "10" },
      { id: "d", text: "15" }
    ],
    answerId: "d",
    explanation: "18 ÷ 6 = 3 and 3 × 5 = 15. 12 is tempting if you take 4/6 of 18 (two-thirds) instead of 5/6.",
    hints: ["5/6 of 18 means 5 of its 6 equal parts. How big is one of those 6 parts?"]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "🍕",
    title: "Fractions & Decimals",
    body: [
      "An interactive lesson with tap-to-reveal and a quick try.",
      "Optional -- practice sets stay unlocked either way.",
    ],
    cta: "Let's go!",
    visual: "fraction-bar",
    speak: "Fractions and decimals both name parts of a whole.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "fraction-bar",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Like fractions", reveal: "Same denominator — add or subtract tops", emoji: "➗" },
      { label: "Equivalent", reveal: "Multiply top and bottom by the same number", emoji: "✨" },
      { label: "Decimals", reveal: "Tenths, hundredths after the point", emoji: "🔢" },
      { label: "Of means ×", reveal: "Fraction of a number is multiply", emoji: "✖️" }
    ],
  },
  {
    id: "t1",
    type: "try",
    title: "Quick try",
    prompt: "What is 1/4 of 20?",
    options: [
        { id: "a", text: "4" },
        { id: "b", text: "5" },
        { id: "c", text: "8" },
        { id: "d", text: "16" }
    ],
    answerId: "b",
    why: "20 ÷ 4 = 5.",
    visual: "fraction-bar",
    speak: "What is 1/4 of 20?",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Nice work!",
    bullets: ["Review the key ideas", "Watch tricky options", "Sets ready whenever you are"],
    cta: "Back to chapter",
    speak: "You are ready for the practice sets.",
  },
];

export const g6MathsFractionsDecimals: ChapterDef = {
  id: "fractions-decimals",
  title: "Fractions & Decimals",
  emoji: "🍕",
  blurb: "Parts, decimals and money maths",
  lesson,
  sets: [
    {
      id: "set-a",
      title: "Set A",
      questionCount: SET_A.length,
      topic: "fractions",
      questions: SET_A,
    },
    {
      id: "set-b",
      title: "Set B",
      questionCount: SET_B.length,
      topic: "fractions",
      questions: SET_B,
    },
    {
      id: "set-achievers",
      title: "Achievers",
      questionCount: g6MathsFractionsDecimalsAchievers.length,
      topic: "fractions",
      questions: g6MathsFractionsDecimalsAchievers,
    },
  ],
  paperTopics: ["fractions", "decimals"],
};

export const g6MathsFractionsDecimalsQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
