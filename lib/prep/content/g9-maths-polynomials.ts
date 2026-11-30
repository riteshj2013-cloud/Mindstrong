import type { ChapterDef, PrepQuestion } from "../types";
import { g9MathsPolynomialsAchievers } from "./g9-maths-polynomials-achievers";

/** Polynomials - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g9-maths-poly-a-q01",
    prompt: "The degree of the polynomial 5x³ − 2x + 7 is…",
    options: [
      { id: "a", text: "3" },
      { id: "b", text: "5" },
      { id: "c", text: "2" },
      { id: "d", text: "7" }
    ],
    answerId: "a",
    explanation: "The highest power of x with a non-zero coefficient is 3. 2 is tempting if you count the number of terms instead of the highest power.",
    hints: ["Degree = highest power with non-zero coefficient."]
  },
  {
    id: "g9-maths-poly-a-q02",
    prompt: "A linear polynomial has degree…",
    options: [
      { id: "a", text: "0" },
      { id: "b", text: "2" },
      { id: "c", text: "1" },
      { id: "d", text: "3" }
    ],
    answerId: "c",
    explanation: "By definition, linear polynomials are degree 1. 0 is tempting if you count the number of terms instead of the highest power.",
    hints: ["A linear polynomial looks like ax + b. What is the highest power of x in it?"]
  },
  {
    id: "g9-maths-poly-a-q03",
    prompt: "The zero of the polynomial p(x) = 2x − 6 is…",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "−3" },
      { id: "c", text: "2" },
      { id: "d", text: "3" }
    ],
    answerId: "d",
    explanation: "A zero of p(x) is the value of x that makes p(x) equal 0. So 2x − 6 = 0. Add 6 to both sides: 2x = 6. Divide by 2: x = 3. Check: 2 × 3 − 6 = 0. −3 is tempting if you move the 6 across without changing its sign, which gives 2x = −6 and x = −3.",
    hints: ["Make the polynomial come to zero. Shift its number term over, then divide by how many x's there are."]
  },
  {
    id: "g9-maths-poly-a-q04",
    prompt: "Which is a quadratic polynomial?",
    options: [
      { id: "a", text: "x² − 4x + 3" },
      { id: "b", text: "x³ + 1" },
      { id: "c", text: "5x − 2" },
      { id: "d", text: "7" }
    ],
    answerId: "a",
    explanation: "Degree 2 makes it quadratic. x³ + 1 is tempting if you treat a non-zero constant polynomial as having no degree.",
    hints: ["A quadratic polynomial has highest power of x equal to 2. Check the highest power in each."]
  },
  {
    id: "g9-maths-poly-a-q05",
    prompt: "If p(x) = x² − 5x + 6, then p(2) equals…",
    options: [
      { id: "a", text: "2" },
      { id: "b", text: "0" },
      { id: "c", text: "6" },
      { id: "d", text: "−4" }
    ],
    answerId: "b",
    explanation: "Put x = 2 into each term: 2² is 4 and 5 × 2 = 10. So p(2) = 4 − 10 + 6 = 0. 2 is tempting if you give the number you put in, 2, instead of the value of p(2) that comes out.",
    hints: ["Replace x by the bracketed number throughout. Work it out term by term, signs included, and find what the total equals."]
  },
  {
    id: "g9-maths-poly-a-q06",
    prompt: "By the remainder theorem, the remainder when p(x) is divided by (x − a) is…",
    options: [
      { id: "a", text: "p(0)" },
      { id: "b", text: "p(a)" },
      { id: "c", text: "p(−a)" },
      { id: "d", text: "a" }
    ],
    answerId: "b",
    explanation: "Remainder theorem: remainder is p(a). p(0) is tempting if you substitute the wrong value into the remainder theorem.",
    hints: ["Recall remainder theorem wording."]
  },
  {
    id: "g9-maths-poly-a-q07",
    prompt: "If (x − 1) is a factor of p(x), then…",
    options: [
      { id: "a", text: "p(0) = 1" },
      { id: "b", text: "p(−1) = 0" },
      { id: "c", text: "p(1) = 0" },
      { id: "d", text: "p(1) = 1" }
    ],
    answerId: "c",
    explanation: "Factor theorem: (x − a) is a factor iff p(a) = 0. Here a = 1. p(0) = 1 is tempting if you test (x−a) with p(a) when the factor is actually (x+a), so you needed p(−a).",
    hints: ["Factor theorem links factors to zeros."]
  },
  {
    id: "g9-maths-poly-a-q08",
    prompt: "The constant polynomial 9 has degree…",
    options: [
      { id: "a", text: "9" },
      { id: "b", text: "1" },
      { id: "c", text: "undefined" },
      { id: "d", text: "0" }
    ],
    answerId: "d",
    explanation: "Non-zero constants are degree 0. (The zero polynomial’s degree is left undefined.). 1 is tempting if you count the number of terms instead of the highest power.",
    hints: ["Write the constant 9 as 9 × x raised to some power. Which power of x equals 1?"]
  },
  {
    id: "g9-maths-poly-a-q09",
    prompt: "Factorise: x² − 9",
    options: [
      { id: "a", text: "(x − 3)(x + 3)" },
      { id: "b", text: "(x − 9)(x + 1)" },
      { id: "c", text: "(x − 3)²" },
      { id: "d", text: "x(x − 9)" }
    ],
    answerId: "a",
    explanation: "x² − 9 is x² − 3², a difference of two squares, so it factors as (x − 3)(x + 3). Check: (x − 3)(x + 3) = x² + 3x − 3x − 9 = x² − 9. (x − 3)² is tempting if you think (x − 3)² is x² − 9. In fact (x − 3)² = x² − 6x + 9, which has a middle term.",
    hints: ["Both terms are perfect squares with a minus between them. Factorise into brackets whose cross terms vanish."]
  },
  {
    id: "g9-maths-poly-a-q10",
    prompt: "The number of zeros of a non-zero polynomial of degree n is at most…",
    options: [
      { id: "a", text: "n − 1" },
      { id: "b", text: "n" },
      { id: "c", text: "n + 1" },
      { id: "d", text: "2n" }
    ],
    answerId: "b",
    explanation: "Each zero a of a polynomial gives a factor (x − a), and a polynomial of degree n cannot have more than n such factors. So it has at most n zeros. For example, x² − 1 has degree 2 and two zeros, 1 and −1. The option n + 1 is tempting if you count the terms a degree-n polynomial can have, from x⁰ up to xⁿ, which is n + 1.",
    hints: ["Each zero of a polynomial matches a bracket factor. Ask how the degree rises with every bracket multiplied in."]
  },
  {
    id: "g9-maths-poly-a-q11",
    prompt: "Expand (x + 2)(x + 5).",
    options: [
      { id: "a", text: "x² + 10x + 7" },
      { id: "b", text: "x² + 3x + 10" },
      { id: "c", text: "x² + 7x + 10" },
      { id: "d", text: "x² + 7x + 7" }
    ],
    answerId: "c",
    explanation: "x² + 5x + 2x + 10 = x² + 7x + 10. x² + 10x + 7 is tempting if you expand and drop the middle cross term.",
    hints: ["Multiply x by x and by 5, then 2 by x and by 5. Add the two x terms."]
  },
  {
    id: "g9-maths-poly-a-q12",
    prompt: "If p(x) = x³ − 1, then p(1) equals…",
    options: [
      { id: "a", text: "1" },
      { id: "b", text: "−1" },
      { id: "c", text: "2" },
      { id: "d", text: "0" }
    ],
    answerId: "d",
    explanation: "1 − 1 = 0, so (x − 1) is a factor of x³ − 1. 1 is tempting if you use x² − (a+b)x + ab with the wrong sign on the linear term.",
    hints: ["Substitute x = 1 into x³ − 1: what is 1 cubed?"]
  },
  {
    id: "g9-maths-poly-a-q13",
    prompt: "Which identity is correct?",
    options: [
      { id: "a", text: "(a + b)² = a² + 2ab + b²" },
      { id: "b", text: "(a + b)² = a² + b²" },
      { id: "c", text: "(a − b)² = a² − b²" },
      { id: "d", text: "(a + b)(a − b) = a² + b²" }
    ],
    answerId: "a",
    explanation: "Multiply out (a + b)(a + b): a² + ab + ab + b² = a² + 2ab + b². So (a + b)² = a² + 2ab + b² is correct. (a + b)² = a² + b² is tempting if you square each term on its own and forget the two middle terms, ab + ab = 2ab.",
    hints: ["Put two small whole numbers in for a and b in every identity. A correct one gives equal sides whatever numbers you choose."]
  },
  {
    id: "g9-maths-poly-a-q14",
    prompt: "The coefficient of x in 3x³ − 4x² + 5x − 6 is…",
    options: [
      { id: "a", text: "3" },
      { id: "b", text: "5" },
      { id: "c", text: "−4" },
      { id: "d", text: "−6" }
    ],
    answerId: "b",
    explanation: "The x term is 5x, the term with x to the power 1, so its coefficient is 5. 3 is tempting if you read the first number in the expression, but 3 belongs to x³.",
    hints: ["Find the term with x to the power 1 (no square or cube) and read the number in front of it."]
  },
  {
    id: "g9-maths-poly-a-q15",
    prompt: "Divide x² + 5x + 6 by (x + 2). The quotient is…",
    options: [
      { id: "a", text: "x + 2" },
      { id: "b", text: "x + 5" },
      { id: "c", text: "x + 3" },
      { id: "d", text: "x − 3" }
    ],
    answerId: "c",
    explanation: "Factorise: x² + 5x + 6 = (x + 2)(x + 3), since 2 + 3 = 5 and 2 × 3 = 6. So dividing by x + 2 leaves x + 3. x + 5 is tempting if you divide term by term, x² ÷ x = x and 5x ÷ x = 5, and ignore the 6.",
    hints: ["Factorise x² + 5x + 6 into two brackets, one of which is (x + 2)."]
  },
  {
    id: "g9-maths-poly-a-q16",
    prompt: "A cubic polynomial has degree…",
    options: [
      { id: "a", text: "2" },
      { id: "b", text: "4" },
      { id: "c", text: "1" },
      { id: "d", text: "3" }
    ],
    answerId: "d",
    explanation: "Cubic means degree 3. 2 is tempting if you count the number of terms instead of the highest power.",
    hints: ["Cubic comes from 'cube', like the volume of a cube with edge x. What power of x is that?"]
  },
  {
    id: "g9-maths-poly-a-q17",
    prompt: "If α and β are zeros of x² − 5x + 6, then α + β equals…",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "6" },
      { id: "c", text: "−5" },
      { id: "d", text: "1" }
    ],
    answerId: "a",
    explanation: "For x² − (sum)x + product, sum of zeros = 5. 6 is tempting if you list only the positive root and skip the negative one.",
    hints: ["Sum of zeros = −(coefficient of x)/leading coefficient."]
  },
  {
    id: "g9-maths-poly-a-q18",
    prompt: "p(x) = 2x² − 3x + 1. Then p(1) equals…",
    options: [
      { id: "a", text: "1" },
      { id: "b", text: "0" },
      { id: "c", text: "2" },
      { id: "d", text: "−1" }
    ],
    answerId: "b",
    explanation: "2 − 3 + 1 = 0. 1 is tempting if you use x² − (a+b)x + ab with the wrong sign on the linear term.",
    hints: ["Substitute x = 1: work out 2(1)² − 3(1) + 1."]
  },
  {
    id: "g9-maths-poly-a-q19",
    prompt: "Which is a monomial?",
    options: [
      { id: "a", text: "x + 1" },
      { id: "b", text: "x² − y²" },
      { id: "c", text: "3x²y" },
      { id: "d", text: "2x + 3y + 1" }
    ],
    answerId: "c",
    explanation: "A monomial is a single term; 3x²y is one term. x + 1 is tempting if you misread the leading coefficient as the degree.",
    hints: ["A monomial has exactly one term. Count the terms separated by + and − in each expression."]
  },
  {
    id: "g9-maths-poly-a-q20",
    prompt: "Factorise: x² + 5x + 6",
    options: [
      { id: "a", text: "(x + 1)(x + 6)" },
      { id: "b", text: "(x − 2)(x − 3)" },
      { id: "c", text: "(x + 5)(x + 1)" },
      { id: "d", text: "(x + 2)(x + 3)" }
    ],
    answerId: "d",
    explanation: "Need two numbers that multiply to 6 and add to 5: 2 and 3. (x + 1)(x + 6) is tempting if you claim a factor without checking that p(a) = 0.",
    hints: ["Find two numbers that multiply to 6 and add to 5."]
  },
  {
    id: "g9-maths-poly-a-q21",
    prompt: "The remainder when x³ + 3x + 1 is divided by (x − 1) is…",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "1" },
      { id: "c", text: "3" },
      { id: "d", text: "0" }
    ],
    answerId: "a",
    explanation: "p(1) = 1 + 3 + 1 = 5. 3 is tempting if you substitute the wrong value into the remainder theorem.",
    hints: ["Use the remainder theorem: evaluate at x = 1."]
  },
  {
    id: "g9-maths-poly-a-q22",
    prompt: "(x + y)² − (x − y)² equals…",
    options: [
      { id: "a", text: "2xy" },
      { id: "b", text: "4xy" },
      { id: "c", text: "x² − y²" },
      { id: "d", text: "0" }
    ],
    answerId: "b",
    explanation: "Expand: (x²+2xy+y²) − (x²−2xy+y²) = 4xy. 2xy is tempting if you treat a non-zero constant polynomial as having no degree.",
    hints: ["Expand (x + y)² and (x − y)², then subtract term by term."]
  },
  {
    id: "g9-maths-poly-a-q23",
    prompt: "If (x − 2) is a factor of x² − kx + 8 and k is a constant, then k equals…",
    options: [
      { id: "a", text: "2" },
      { id: "b", text: "4" },
      { id: "c", text: "6" },
      { id: "d", text: "8" }
    ],
    answerId: "c",
    explanation: "If (x − 2) is a factor, then p(2) = 0. So 4 − 2k + 8 = 0, which gives 12 = 2k and k = 6. Check: x² − 6x + 8 = (x − 2)(x − 4). 4 is tempting if you leave out the x² term when you put in x = 2, which gives −2k + 8 = 0 and k = 4.",
    hints: ["Every factor has an x that kills it. Use that x in the expression to get an equation in the constant k, then solve."]
  },
  {
    id: "g9-maths-poly-a-q24",
    prompt: "The zeros of x² − 4 are…",
    options: [
      { id: "a", text: "2 only" },
      { id: "b", text: "−2 only" },
      { id: "c", text: "4 and −4" },
      { id: "d", text: "2 and −2" }
    ],
    answerId: "d",
    explanation: "x² − 4 = (x − 2)(x + 2) = 0 → x = ±2. 2 only is tempting if you take the positive square root and skip the negative one; both 2 and −2 satisfy the equation.",
    hints: ["Set x² − 4 = 0, so x² = 4. Which numbers square to give 4?"]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g9-maths-poly-b-q01",
    prompt: "Which polynomial is of degree 4?",
    options: [
      { id: "a", text: "x³ + x⁴ − 1" },
      { id: "b", text: "4x + 1" },
      { id: "c", text: "x² + 4" },
      { id: "d", text: "4" }
    ],
    answerId: "a",
    explanation: "The x⁴ term makes the degree 4. 4x + 1 is tempting if you combine unlike terms or miscount degree; the correct result is x³ + x⁴ − 1.",
    hints: ["The degree is the highest power of the variable. Find the highest power in each polynomial."]
  },
  {
    id: "g9-maths-poly-b-q02",
    prompt: "A quadratic polynomial can have at most how many zeros?",
    options: [
      { id: "a", text: "1" },
      { id: "b", text: "2" },
      { id: "c", text: "3" },
      { id: "d", text: "4" }
    ],
    answerId: "b",
    explanation: "A quadratic has degree 2, so it can have at most 2 zeros. For example, (x − 2)(x + 3) = x² + x − 6 has the zeros 2 and −3. 3 is tempting if you count the three terms of ax² + bx + c as three zeros. Terms are not zeros. The highest power sets how many zeros there can be.",
    hints: ["Test the biggest choice: multiply that many brackets like (x − r). If the top power is more than a quadratic allows, drop that choice."]
  },
  {
    id: "g9-maths-poly-b-q03",
    prompt: "p(x) = x² − 3x − 4. The zeros of p are…",
    options: [
      { id: "a", text: "−4 and 1" },
      { id: "b", text: "4 and 1" },
      { id: "c", text: "2 and −2" },
      { id: "d", text: "4 and −1" }
    ],
    answerId: "d",
    explanation: "(x − 4)(x + 1) = x² − 3x − 4. So p(x) = 0 when x − 4 = 0 or x + 1 = 0, which gives the zeros 4 and −1. −4 and 1 is tempting if you copy the signs from the brackets instead of solving each bracket = 0.",
    hints: ["Zeros that are a number and its negative would make the x term disappear. This polynomial keeps its x term, so drop that pair."]
  },
  {
    id: "g9-maths-poly-b-q04",
    prompt: "The value of (a + b + c)² − (a² + b² + c²) equals…",
    options: [
      { id: "a", text: "ab + bc + ca" },
      { id: "b", text: "2abc" },
      { id: "c", text: "0" },
      { id: "d", text: "2(ab + bc + ca)" }
    ],
    answerId: "d",
    explanation: "Expanding gives (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca. Taking away a² + b² + c² leaves 2ab + 2bc + 2ca = 2(ab + bc + ca). ab + bc + ca is tempting if you forget that each cross term appears twice.",
    hints: ["Expand (a + b + c)² fully, then take away the a², b² and c² terms."]
  },
  {
    id: "g9-maths-poly-b-q05",
    prompt: "If p(x) = x³ − 6x² + 11x − 6 and p(1)=0, which is a factor?",
    options: [
      { id: "a", text: "x − 1" },
      { id: "b", text: "x + 1" },
      { id: "c", text: "x − 6" },
      { id: "d", text: "x + 6" }
    ],
    answerId: "a",
    explanation: "By the factor theorem, if p(1) = 0 then (x − 1) is a factor, because x − 1 is 0 when x is 1. Check: p(1) = 1 − 6 + 11 − 6 = 0. x + 1 is tempting if you copy the 1 from p(1) with a plus sign. But x + 1 is a factor only if p(−1) = 0, and p(−1) = −1 − 6 − 11 − 6 = −24.",
    hints: ["Each factor option is zero for one value of x only. Match those values with what p(1)=0 tells you."]
  },
  {
    id: "g9-maths-poly-b-q06",
    prompt: "Expand (2x − 3)².",
    options: [
      { id: "a", text: "4x² − 9" },
      { id: "b", text: "4x² − 12x + 9" },
      { id: "c", text: "4x² + 12x + 9" },
      { id: "d", text: "4x² − 6x + 9" }
    ],
    answerId: "b",
    explanation: "(2x − 3)² = (2x − 3)(2x − 3) = 4x² − 6x − 6x + 9 = 4x² − 12x + 9. 4x² − 9 is tempting if you square each term and keep the minus, (2x)² − 3². That forgets the two middle terms.",
    hints: ["Expand the square as one bracket times another copy of it. Four products appear; two of them combine."]
  },
  {
    id: "g9-maths-poly-b-q07",
    prompt: "The coefficient of x² in (x + 1)(x + 2)(x + 3) is…",
    options: [
      { id: "a", text: "11" },
      { id: "b", text: "5" },
      { id: "c", text: "6" },
      { id: "d", text: "9" }
    ],
    answerId: "c",
    explanation: "First (x+1)(x+2)=x²+3x+2; times (x+3): x³+3x² + 3x²+9x + 2x+6 = x³+6x²+11x+6. Coefficient of x² is 6. 5 is tempting if you solve by setting only one factor equal to zero.",
    hints: ["Expand step by step and collect x² terms."]
  },
  {
    id: "g9-maths-poly-b-q08",
    prompt: "Remainder when 2x³ − 3x² + x − 1 is divided by (x − 2) is…",
    options: [
      { id: "a", text: "9" },
      { id: "b", text: "1" },
      { id: "c", text: "0" },
      { id: "d", text: "5" }
    ],
    answerId: "d",
    explanation: "p(2) = 2·8 − 3·4 + 2 − 1 = 16 − 12 + 2 − 1 = 5. 1 is tempting if you substitute the wrong value into the remainder theorem.",
    hints: ["Evaluate p(2) by the remainder theorem."]
  },
  {
    id: "g9-maths-poly-b-q09",
    prompt: "Which is a binomial?",
    options: [
      { id: "a", text: "x² + 3x" },
      { id: "b", text: "5x" },
      { id: "c", text: "x² + 3x + 2" },
      { id: "d", text: "0" }
    ],
    answerId: "a",
    explanation: "A binomial has exactly two terms. 5x is tempting if you misread the leading coefficient as the degree.",
    hints: ["A binomial has exactly two terms. Count the terms in each polynomial."]
  },
  {
    id: "g9-maths-poly-b-q10",
    prompt: "Factorise: 4x² − 12x + 9",
    options: [
      { id: "a", text: "(2x + 3)²" },
      { id: "b", text: "(2x − 3)²" },
      { id: "c", text: "(4x − 3)(x − 3)" },
      { id: "d", text: "(2x − 9)(2x − 1)" }
    ],
    answerId: "b",
    explanation: "The first term 4x² is (2x)² and the last term 9 is 3². The middle term is −12x, and 2 × 2x × 3 = 12x with a minus, so 4x² − 12x + 9 = (2x − 3)². (2x + 3)² is tempting if you ignore the minus on −12x. But (2x + 3)² = 4x² + 12x + 9.",
    hints: ["Factorise: are 4x² and 9 both squares? If so, check that the middle term fits a squared bracket, sign included."]
  },
  {
    id: "g9-maths-poly-b-q11",
    prompt: "If α, β are zeros of x² − 7x + 10, then αβ equals…",
    options: [
      { id: "a", text: "7" },
      { id: "b", text: "−10" },
      { id: "c", text: "10" },
      { id: "d", text: "−7" }
    ],
    answerId: "c",
    explanation: "x² − 7x + 10 = (x − 2)(x − 5), so the zeros are 2 and 5, and αβ = 2 × 5 = 10. This matches the constant term 10 divided by the 1 in front of x². 7 is tempting if you mix up the product of the zeros with their sum, 2 + 5 = 7.",
    hints: ["Find two numbers that multiply and add to fit the quadratic, giving both zeros. Then multiply the zeros, minding their signs."]
  },
  {
    id: "g9-maths-poly-b-q12",
    prompt: "(x + 4)(x − 4) equals…",
    options: [
      { id: "a", text: "x² + 16" },
      { id: "b", text: "x² − 8x + 16" },
      { id: "c", text: "x² + 8x − 16" },
      { id: "d", text: "x² − 16" }
    ],
    answerId: "d",
    explanation: "Difference of squares: x² − 16. x² + 16 is tempting if you treat a non-zero constant polynomial as having no degree.",
    hints: ["Use (a + b)(a − b) = a² − b² with a = x and b = 4."]
  },
  {
    id: "g9-maths-poly-b-q13",
    prompt: "p(x)=x²+1. How many real zeros does it have?",
    options: [
      { id: "a", text: "0" },
      { id: "b", text: "1" },
      { id: "c", text: "2" },
      { id: "d", text: "infinitely many" }
    ],
    answerId: "a",
    explanation: "For any real x, x² is 0 or more, so x² + 1 is always at least 1. It can never equal 0, so p(x) has 0 real zeros. 2 is tempting if you think every quadratic has 2 zeros. A quadratic has at most 2, and this one has none that are real.",
    hints: ["Squares of real numbers never dip below a certain value. Add 1 to that lowest value and see whether p can ever vanish."]
  },
  {
    id: "g9-maths-poly-b-q14",
    prompt: "The zero of ax + b (a ≠ 0) is…",
    options: [
      { id: "a", text: "b/a" },
      { id: "b", text: "−b/a" },
      { id: "c", text: "a/b" },
      { id: "d", text: "−a/b" }
    ],
    answerId: "b",
    explanation: "Set ax + b = 0. Take b from both sides: ax = −b. Divide both sides by a: x = −b/a. The option b/a is tempting if you move b across without changing its sign, which gives ax = b and x = b/a.",
    hints: ["The zero is the x that leaves ax + b at nothing. Peel off the + b, then the a, keeping both sides level."]
  },
  {
    id: "g9-maths-poly-b-q15",
    prompt: "Which is NOT a polynomial in x?",
    options: [
      { id: "a", text: "x² + √2 x + 1" },
      { id: "b", text: "√3 x³ − 4" },
      { id: "c", text: "x + 1/x" },
      { id: "d", text: "5" }
    ],
    answerId: "c",
    explanation: "1/x = x⁻¹ is not a non-negative integer power, so not a polynomial. x² + √2 x + 1 is tempting if you misread the leading coefficient as the degree.",
    hints: ["Polynomials only allow whole-number powers ≥ 0."]
  },
  {
    id: "g9-maths-poly-b-q16",
    prompt: "If p(x)=x³−3x+2 and (x−1) is a factor, the other factor quadratic starts with…",
    options: [
      { id: "a", text: "x³" },
      { id: "b", text: "3x" },
      { id: "c", text: "constant only" },
      { id: "d", text: "x²" }
    ],
    answerId: "d",
    explanation: "Dividing a cubic by a linear factor leaves a quadratic (leading x²). x³ is tempting if you claim a factor without checking that p(a) = 0.",
    hints: ["Degree drops by 1 on exact division by a linear factor."]
  },
  {
    id: "g9-maths-poly-b-q17",
    prompt: "Expand (x − 1)(x² + x + 1).",
    options: [
      { id: "a", text: "x³ − 1" },
      { id: "b", text: "x³ + 1" },
      { id: "c", text: "x³ − x² + x − 1" },
      { id: "d", text: "x³ + x² + x − 1" }
    ],
    answerId: "a",
    explanation: "This is the standard factorisation of x³ − 1. x³ + 1 is tempting if you expand and drop the middle cross term.",
    hints: ["Multiply x by each term of x² + x + 1, then multiply −1 by each term, and collect like terms."]
  },
  {
    id: "g9-maths-poly-b-q18",
    prompt: "The graph of y = x² − 1 crosses the x-axis at…",
    options: [
      { id: "a", text: "(0, −1) only" },
      { id: "b", text: "(1, 0) and (−1, 0)" },
      { id: "c", text: "(1, 0) only" },
      { id: "d", text: "nowhere" }
    ],
    answerId: "b",
    explanation: "Zeros are x = ±1, so intercepts (1,0) and (−1,0). (0, −1) only is tempting if you treat a non-zero constant polynomial as having no degree.",
    hints: ["Every point on the x-axis has the same y-value. Substitute it into y = x² − 1 and solve for x."]
  },
  {
    id: "g9-maths-poly-b-q19",
    prompt: "For p(x)=2x²+5x−3, p(−3) equals…",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "−6" },
      { id: "c", text: "0" },
      { id: "d", text: "18" }
    ],
    answerId: "c",
    explanation: "2·9 + 5·(−3) − 3 = 18 − 15 − 3 = 0. 6 is tempting if you solve by setting only one factor equal to zero.",
    hints: ["Substitute x = −3: 2(−3)² + 5(−3) − 3. Square −3 first."]
  },
  {
    id: "g9-maths-poly-b-q20",
    prompt: "(3x + 2)(x − 1) equals…",
    options: [
      { id: "a", text: "3x² + 2x − 2" },
      { id: "b", text: "3x² − 3x − 2" },
      { id: "c", text: "3x² − x + 2" },
      { id: "d", text: "3x² − x − 2" }
    ],
    answerId: "d",
    explanation: "3x·x + 3x·(−1) + 2·x + 2·(−1) = 3x² − 3x + 2x − 2 = 3x² − x − 2. 3x² + 2x − 2 is tempting if you use x² − (a+b)x + ab with the wrong sign on the linear term.",
    hints: ["Multiply 3x by x and by −1, then 2 by x and by −1. Combine the x terms."]
  },
  {
    id: "g9-maths-poly-b-q21",
    prompt: "If the remainder is 0 when p(x) is divided by (x + 3), then…",
    options: [
      { id: "a", text: "p(−3)=0" },
      { id: "b", text: "p(3)=0" },
      { id: "c", text: "p(0)=−3" },
      { id: "d", text: "p(3)=−3" }
    ],
    answerId: "a",
    explanation: "x + 3 = x − (−3), so evaluate at −3. p(3)=0 is tempting if you substitute the wrong value into the remainder theorem.",
    hints: ["Write divisor as (x − a) to read a."]
  },
  {
    id: "g9-maths-poly-b-q22",
    prompt: "Factorise: x² − 2x − 15",
    options: [
      { id: "a", text: "(x − 3)(x + 5)" },
      { id: "b", text: "(x − 5)(x + 3)" },
      { id: "c", text: "(x − 15)(x + 1)" },
      { id: "d", text: "(x + 5)(x + 3)" }
    ],
    answerId: "b",
    explanation: "Numbers that multiply to −15 and add to −2: −5 and 3. (x − 3)(x + 5) is tempting if you claim a factor without checking that p(a) = 0.",
    hints: ["Find the factor pair of −15 that sums to −2."]
  },
  {
    id: "g9-maths-poly-b-q23",
    prompt: "The leading coefficient of −7x⁵ + 3x² − 1 is…",
    options: [
      { id: "a", text: "3" },
      { id: "b", text: "−1" },
      { id: "c", text: "−7" },
      { id: "d", text: "5" }
    ],
    answerId: "c",
    explanation: "The leading term is the one with the highest power, −7x⁵. Its coefficient, sign included, is −7. 5 is tempting if you give the power of x, which is the degree, instead of the number in front.",
    hints: ["Find the term with the highest power of x and read the number in front of it, with its sign."]
  },
  {
    id: "g9-maths-poly-b-q24",
    prompt: "Which identity helps expand (x + 2)³?",
    options: [
      { id: "a", text: "(a+b)² = a² + b²" },
      { id: "b", text: "a³ − b³ = (a−b)³" },
      { id: "c", text: "(a+b)(a−b)=a²−b² only" },
      { id: "d", text: "(a+b)³ = a³ + 3a²b + 3ab² + b³" }
    ],
    answerId: "d",
    explanation: "The cube identity expands (a+b)³ fully. (a+b)² = a² + b² is tempting if you expand and drop the middle cross term.",
    hints: ["(x + 2)³ cubes a sum of two terms. Which identity expands (a + b) raised to the power three?"]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "𝑥",
    title: "Polynomials",
    body: ["Polynomials are built from powers of x with constant coefficients.", "Zeros, factors and remainders are three views of the same idea.", "Lesson is optional; jump to a set anytime."],
    cta: "Let's go!",
    visual: "balance",
    speak: "Polynomials, zeros, and the factor and remainder theorems.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "balance",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Degree", reveal: "Highest power with a non-zero coefficient", emoji: "📶" },
      { label: "Zero", reveal: "Input that makes p(x) = 0", emoji: "🎯" },
      { label: "Remainder theorem", reveal: "Divide by (x−a) → remainder p(a)", emoji: "➗" },
      { label: "Factor theorem", reveal: "(x−a) is a factor iff p(a)=0", emoji: "🧩" }
    ],
  },
  {
    id: "d1",
    type: "demo",
    title: "Factor x² − 5x + 6",
    visual: "balance",
    speak: "Find numbers that multiply to 6 and add to 5: 2 and 3.",
    steps: ["Need factors of 6 that add to 5", "2 and 3 work", "(x−2)(x−3)=x²−5x+6", "Zeros at 2 and 3"],
    punchline: "Factors reveal the zeros.",
  },
  {
    id: "t1",
    type: "try",
    title: "Your turn",
    prompt: "Degree of 4x³ − x + 1?",
    options: [
        { id: "a", text: "4" },
        { id: "b", text: "3" },
        { id: "c", text: "1" },
        { id: "d", text: "0" }
    ],
    answerId: "b",
    why: "Highest power is 3.",
    visual: "balance",
    speak: "Degree of 4x³ − x + 1?",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Polynomial pro!",
    bullets: ["Degree first", "p(a)=0 ↔ factor", "Expand and factor both ways", "Set A and Set B ready — 24 MCQs each"],
    cta: "Back to chapter",
    speak: "Polynomial pro! You are ready for the practice sets.",
  },
];

export const g9MathsPolynomials: ChapterDef = {
  id: "polynomials",
  title: "Polynomials",
  emoji: "𝑥",
  blurb: "Degree, zeros, factor & remainder",
  lesson,
  sets: [
    {
      id: "set-a",
      title: "Set A",
      questionCount: SET_A.length,
      topic: "linear-lite",
      questions: SET_A,
    },
    {
      id: "set-b",
      title: "Set B",
      questionCount: SET_B.length,
      topic: "linear-lite",
      questions: SET_B,
    },
    {
      id: "set-achievers",
      title: "Achievers",
      questionCount: g9MathsPolynomialsAchievers.length,
      topic: "linear-lite",
      questions: g9MathsPolynomialsAchievers,
    },
  ],
  paperTopics: ["linear-lite", "fractions"],
};

export const g9MathsPolynomialsQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
