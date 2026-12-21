import type { ChapterDef, PrepQuestion } from "../types";
import { g9MathsCoordinateAchievers } from "./g9-maths-coordinate-achievers";

/** Coordinate Geometry - original olympiad-style content (not affiliated with SOF). */

const SET_A: PrepQuestion[] = [
  {
    id: "g9-maths-coord-a-q01",
    prompt: "The point where the x-axis and y-axis meet is called the…",
    options: [
      { id: "a", text: "quadrant" },
      { id: "b", text: "origin" },
      { id: "c", text: "abscissa" },
      { id: "d", text: "ordinate" }
    ],
    answerId: "b",
    explanation: "Their intersection is the origin (0, 0). quadrant is tempting if you name a quadrant or an axis instead of the single point (0, 0) where the axes meet.",
    hints: ["The x-axis and y-axis cross at the point (0, 0). What is that point called?"]
  },
  {
    id: "g9-maths-coord-a-q02",
    prompt: "In the ordered pair (3, −2), the abscissa is…",
    options: [
      { id: "a", text: "−2" },
      { id: "b", text: "0" },
      { id: "c", text: "3" },
      { id: "d", text: "5" }
    ],
    answerId: "c",
    explanation: "The abscissa is the x-coordinate, the first number in the pair, so it is 3. −2 is tempting if you mix up abscissa and ordinate and take the second number.",
    hints: ["Subtracting the two numbers gives the gap between them, not the abscissa. Cross out the choice made by subtracting."]
  },
  {
    id: "g9-maths-coord-a-q03",
    prompt: "The point (−4, 5) lies in which quadrant?",
    options: [
      { id: "a", text: "I" },
      { id: "b", text: "III" },
      { id: "c", text: "IV" },
      { id: "d", text: "II" }
    ],
    answerId: "d",
    explanation: "x is negative and y is positive, so (\u22124, 5) is in quadrant II. I is tempting if you ignore the minus sign on the x-coordinate.",
    hints: ["Sign of x and y decides the quadrant."]
  },
  {
    id: "g9-maths-coord-a-q04",
    prompt: "A point on the x-axis has…",
    options: [
      { id: "a", text: "y = 0" },
      { id: "b", text: "x = 0" },
      { id: "c", text: "x = y" },
      { id: "d", text: "x = −y" }
    ],
    answerId: "a",
    explanation: "On the x-axis the y-coordinate is 0. x = 0 is tempting if you set x = 0 (the y-axis) instead of y = 0.",
    hints: ["Which coordinate vanishes on the x-axis?"]
  },
  {
    id: "g9-maths-coord-a-q05",
    prompt: "The distance of point (0, 6) from the origin is…",
    options: [
      { id: "a", text: "0" },
      { id: "b", text: "6" },
      { id: "c", text: "36" },
      { id: "d", text: "√6" }
    ],
    answerId: "b",
    explanation: "(0, 6) is on the y-axis, 6 units from the origin, so the distance is 6. 36 is tempting if you square the 6 and forget the square root.",
    hints: ["Use the distance formula or axis distance."]
  },
  {
    id: "g9-maths-coord-a-q06",
    prompt: "Which point lies in quadrant III?",
    options: [
      { id: "a", text: "(2, 3)" },
      { id: "b", text: "(−2, 3)" },
      { id: "c", text: "(−2, −3)" },
      { id: "d", text: "(2, −3)" }
    ],
    answerId: "c",
    explanation: "Both coordinates negative → quadrant III. (2, 3) is tempting if you flip the sign of only one coordinate when placing the point.",
    hints: ["Only in quadrant I are both coordinates positive. This question asks about another quadrant, so drop the point with no minus sign."]
  },
  {
    id: "g9-maths-coord-a-q07",
    prompt: "The ordinate of (−7, 0) is…",
    options: [
      { id: "a", text: "−7" },
      { id: "b", text: "7" },
      { id: "c", text: "undefined" },
      { id: "d", text: "0" }
    ],
    answerId: "d",
    explanation: "The ordinate is the second number, so the ordinate of (\u22127, 0) is 0. \u22127 is tempting if you read the abscissa instead.",
    hints: ["The ordinate is the y-coordinate, the second number in (x, y)."]
  },
  {
    id: "g9-maths-coord-a-q08",
    prompt: "Points (2, 0), (−3, 0) and (5, 0) are…",
    options: [
      { id: "a", text: "on the x-axis" },
      { id: "b", text: "on the y-axis" },
      { id: "c", text: "in quadrant I" },
      { id: "d", text: "at the origin" }
    ],
    answerId: "a",
    explanation: "Each point has y = 0, so all three lie on the x-axis. On the y-axis is tempting if you think y = 0 puts a point on the y-axis.",
    hints: ["Each point has y-coordinate 0, so none moves up or down from the origin. Along which line do they lie?"]
  },
  {
    id: "g9-maths-coord-a-q09",
    prompt: "The mirror image of (3, 4) in the x-axis is…",
    options: [
      { id: "a", text: "(−3, 4)" },
      { id: "b", text: "(3, −4)" },
      { id: "c", text: "(−3, −4)" },
      { id: "d", text: "(4, 3)" }
    ],
    answerId: "b",
    explanation: "A mirror in the x-axis flips the sign of y, giving (3, −4). (−3, 4) is tempting if you use the y-axis as the mirror and change the sign of x.",
    hints: ["A mirror in an axis never makes the two coordinates trade places. Cross out the point made by swapping them."]
  },
  {
    id: "g9-maths-coord-a-q10",
    prompt: "If a point has equal abscissa and ordinate and lies in quadrant I, an example is…",
    options: [
      { id: "a", text: "(−2, −2)" },
      { id: "b", text: "(2, −2)" },
      { id: "c", text: "(2, 2)" },
      { id: "d", text: "(−2, 2)" }
    ],
    answerId: "c",
    explanation: "Quadrant I needs both coordinates positive, so (2, 2) fits. (\u22122, \u22122) is tempting if you pick equal coordinates but forget they must be positive.",
    hints: ["In quadrant I both coordinates are positive, and here the abscissa must equal the ordinate."]
  },
  {
    id: "g9-maths-coord-a-q11",
    prompt: "Distance between (0, 0) and (3, 4) is…",
    options: [
      { id: "a", text: "7" },
      { id: "b", text: "12" },
      { id: "c", text: "25" },
      { id: "d", text: "5" }
    ],
    answerId: "d",
    explanation: "The gaps are 3 and 4, so the distance is √(9 + 16) = 5. 7 is tempting if you add the gaps 3 and 4 instead of squaring them first.",
    hints: ["Distance comes from a square root taken at the end. Cross out the choice you get by leaving out only that last step."]
  },
  {
    id: "g9-maths-coord-a-q12",
    prompt: "Which point is 3 units to the left of the origin on the x-axis?",
    options: [
      { id: "a", text: "(−3, 0)" },
      { id: "b", text: "(3, 0)" },
      { id: "c", text: "(0, 3)" },
      { id: "d", text: "(0, −3)" }
    ],
    answerId: "a",
    explanation: "Left of the origin means negative x, so the point is (−3, 0). (3, 0) is tempting if you forget that left means a minus sign.",
    hints: ["Walking left along the x-axis never lifts you upwards. So the choice raised above the origin fails."]
  },
  {
    id: "g9-maths-coord-a-q13",
    prompt: "The signs of coordinates in quadrant IV are…",
    options: [
      { id: "a", text: "(+, +)" },
      { id: "b", text: "(+, −)" },
      { id: "c", text: "(−, +)" },
      { id: "d", text: "(−, −)" }
    ],
    answerId: "b",
    explanation: "In quadrant IV, x is positive and y is negative: (+, \u2212). (+, +) is tempting if you forget that y is negative below the x-axis.",
    hints: ["Quadrant IV is the bottom-right part of the plane. Is x right or left there, and is y up or down?"]
  },
  {
    id: "g9-maths-coord-a-q14",
    prompt: "If P(x, y) lies on the y-axis, then…",
    options: [
      { id: "a", text: "y = 0" },
      { id: "b", text: "x = y" },
      { id: "c", text: "x = 0" },
      { id: "d", text: "x + y = 0" }
    ],
    answerId: "c",
    explanation: "On the y-axis, x = 0. y = 0 is tempting if you set y = 0 (the x-axis) instead of x = 0.",
    hints: ["Every point on the y-axis sits straight above or below the origin. Which coordinate is the same for all of them?"]
  },
  {
    id: "g9-maths-coord-a-q15",
    prompt: "The point (0, −5) is…",
    options: [
      { id: "a", text: "in quadrant III" },
      { id: "b", text: "in quadrant IV" },
      { id: "c", text: "on the positive x-axis" },
      { id: "d", text: "on the negative y-axis" }
    ],
    answerId: "d",
    explanation: "The point (0, −5) has x = 0 and y < 0, so it lies on the negative y-axis. \"In quadrant III\" is tempting if you treat the 0 as a negative number.",
    hints: ["The second number in this pair is not 0, so the point is not on the x-axis. Rule out that option."]
  },
  {
    id: "g9-maths-coord-a-q16",
    prompt: "Distance between A(1, 2) and B(4, 6) is…",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "7" },
      { id: "c", text: "25" },
      { id: "d", text: "√13" }
    ],
    answerId: "a",
    explanation: "\u221a((4 \u2212 1)\u00b2 + (6 \u2212 2)\u00b2) = \u221a(9 + 16) = 5. 7 is tempting if you add the gaps 3 and 4 instead of squaring them first.",
    hints: ["Use the distance formula: root of delta-x squared plus delta-y squared."]
  },
  {
    id: "g9-maths-coord-a-q17",
    prompt: "Reflecting (5, −2) in the y-axis gives…",
    options: [
      { id: "a", text: "(5, 2)" },
      { id: "b", text: "(−5, −2)" },
      { id: "c", text: "(−5, 2)" },
      { id: "d", text: "(2, −5)" }
    ],
    answerId: "b",
    explanation: "A mirror in the y-axis flips the sign of x, giving (−5, −2). (5, 2) is tempting if you mirror in the x-axis instead, which changes the sign of y.",
    hints: ["Turning the point halfway round the origin is a different move from a mirror in the y-axis. Cross out the point that turn gives."]
  },
  {
    id: "g9-maths-coord-a-q18",
    prompt: "Which ordered pair represents the origin?",
    options: [
      { id: "a", text: "(1, 1)" },
      { id: "b", text: "(0, 1)" },
      { id: "c", text: "(0, 0)" },
      { id: "d", text: "(1, 0)" }
    ],
    answerId: "c",
    explanation: "The origin is where both axes meet, so it is (0, 0). (1, 1) is tempting if you start counting at 1 instead of 0.",
    hints: ["The origin is where the x-axis and y-axis cross, so it has moved neither right nor up."]
  },
  {
    id: "g9-maths-coord-a-q19",
    prompt: "A point with abscissa −3 and ordinate 7 is written…",
    options: [
      { id: "a", text: "(7, −3)" },
      { id: "b", text: "(−3, −7)" },
      { id: "c", text: "(3, 7)" },
      { id: "d", text: "(−3, 7)" }
    ],
    answerId: "d",
    explanation: "An ordered pair is written (abscissa, ordinate), so the point is (\u22123, 7). (7, \u22123) is tempting if you write the ordinate first.",
    hints: ["The abscissa is x and the ordinate is y. Write the pair in the order (x, y)."]
  },
  {
    id: "g9-maths-coord-a-q20",
    prompt: "How many quadrants does the Cartesian plane have?",
    options: [
      { id: "a", text: "4" },
      { id: "b", text: "2" },
      { id: "c", text: "3" },
      { id: "d", text: "5" }
    ],
    answerId: "a",
    explanation: "The two axes split the plane into four quadrants. 2 is tempting if you count the two axes instead of the parts they make.",
    hints: ["The x-axis and y-axis cross and cut the Cartesian plane into regions. Count the quadrants they make."]
  },
  {
    id: "g9-maths-coord-a-q21",
    prompt: "Which point on the y-axis is equidistant from (2, 0) and (−2, 0)?",
    options: [
      { id: "a", text: "(2, 2)" },
      { id: "b", text: "(0, 0)" },
      { id: "c", text: "(1, 0)" },
      { id: "d", text: "(2, 0)" }
    ],
    answerId: "b",
    explanation: "(0, 0) is on the y-axis and is 2 units from both points. (2, 0) is tempting if you pick one of the given points; it is 4 units from (\u22122, 0).",
    hints: ["The perpendicular bisector of (−2,0) and (2,0) is the y-axis."]
  },
  {
    id: "g9-maths-coord-a-q22",
    prompt: "If both coordinates of a point are zero, the point…",
    options: [
      { id: "a", text: "lies in quadrant I" },
      { id: "b", text: "lies on x-axis only, not y-axis" },
      { id: "c", text: "is the origin" },
      { id: "d", text: "does not exist" }
    ],
    answerId: "c",
    explanation: "A point with both coordinates zero is the origin, which lies on both axes. Lies on x-axis only, not y-axis is tempting if you check y = 0 but forget that x = 0 too.",
    hints: ["Write the point with both coordinates zero as an ordered pair. How far is it from each axis?", "Is that point on the x-axis, on the y-axis, on both or on neither? Which description fits?"]
  },
  {
    id: "g9-maths-coord-a-q23",
    prompt: "Which point is closer to the origin: A(3, 4) or B(0, 6)?",
    options: [
      { id: "a", text: "A" },
      { id: "b", text: "B" },
      { id: "c", text: "equally far" },
      { id: "d", text: "cannot tell" }
    ],
    answerId: "a",
    explanation: "OA = 5 and OB = 6, so A is closer. B is tempting if you add the coordinates, since 0 + 6 = 6 is less than 3 + 4 = 7.",
    hints: ["Find each point's distance from the origin with √(x² + y²), then compare."]
  },
  {
    id: "g9-maths-coord-a-q24",
    prompt: "The vertical line through (−2, 5) has equation…",
    options: [
      { id: "a", text: "y = −2" },
      { id: "b", text: "y = 5" },
      { id: "c", text: "x = 5" },
      { id: "d", text: "x = −2" }
    ],
    answerId: "d",
    explanation: "A vertical line keeps x fixed, so its equation is x = −2. y = 5 is tempting if you keep the y-value instead, which gives a horizontal line.",
    hints: ["The given point lies to the left of the y-axis. A vertical line through it can't be on the right, so cross out that choice."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g9-maths-coord-b-q01",
    prompt: "The Cartesian plane is also called the…",
    options: [
      { id: "a", text: "coordinate plane" },
      { id: "b", text: "number line only" },
      { id: "c", text: "quadrant line" },
      { id: "d", text: "ray plane" }
    ],
    answerId: "a",
    explanation: "The Cartesian plane is also called the coordinate plane, since every point on it has coordinates. Quadrant line is tempting if you name it after the four quadrants the axes cut it into.",
    hints: ["This plane is made from two axes that cross. A name that speaks of a single axis by itself is wrong, so cross it out."]
  },
  {
    id: "g9-maths-coord-b-q02",
    prompt: "Point (0, 8) lies…",
    options: [
      { id: "a", text: "in quadrant I" },
      { id: "b", text: "on the positive x-axis" },
      { id: "c", text: "on the positive y-axis" },
      { id: "d", text: "in quadrant II" }
    ],
    answerId: "c",
    explanation: "(0, 8) has x = 0 and y > 0, so it is on the positive y-axis. On the positive x-axis is tempting if you think x = 0 puts a point on the x-axis.",
    hints: ["Axis points are not inside quadrants."]
  },
  {
    id: "g9-maths-coord-b-q03",
    prompt: "In quadrant II, x is ____ and y is ____.",
    options: [
      { id: "a", text: "positive, positive" },
      { id: "b", text: "negative, negative" },
      { id: "c", text: "positive, negative" },
      { id: "d", text: "negative, positive" }
    ],
    answerId: "d",
    explanation: "In quadrant II, x < 0 and y > 0, so the signs are negative, positive. positive, positive is tempting if you forget that x is negative left of the y-axis.",
    hints: ["Quadrant II is the upper-left part of the plane. Is x left or right there, and is y up or down?"]
  },
  {
    id: "g9-maths-coord-b-q04",
    prompt: "The distance of (−5, 0) from the origin is…",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "−5" },
      { id: "c", text: "0" },
      { id: "d", text: "25" }
    ],
    answerId: "a",
    explanation: "Distance is never negative, so (−5, 0) is 5 units from the origin. −5 is tempting if you keep the minus sign of the x-coordinate.",
    hints: ["Only the origin itself is no distance from the origin. This point is not the origin, so cross out the choice that says no distance."]
  },
  {
    id: "g9-maths-coord-b-q05",
    prompt: "Mirror image of (−1, 6) across the origin is…",
    options: [
      { id: "a", text: "(−1, −6)" },
      { id: "b", text: "(1, −6)" },
      { id: "c", text: "(1, 6)" },
      { id: "d", text: "(6, −1)" }
    ],
    answerId: "b",
    explanation: "Point reflection through the origin: (x, y) → (−x, −y), so (−1, 6) → (1, −6). (−1, −6) is tempting if you flip only the y-sign and leave x unchanged.",
    hints: ["Reflecting across the origin changes the sign of both coordinates of (−1, 6)."]
  },
  {
    id: "g9-maths-coord-b-q06",
    prompt: "Which point does NOT lie on the line x = 4?",
    options: [
      { id: "a", text: "(4, 0)" },
      { id: "b", text: "(4, −2)" },
      { id: "c", text: "(0, 4)" },
      { id: "d", text: "(4, 7)" }
    ],
    answerId: "c",
    explanation: "(0, 4) has x = 0, not 4, so it is not on the line x = 4. (4, 0) is tempting if you think a point on an axis cannot be on the line. Its x is still 4.",
    hints: ["Check the x-coordinate of each option."]
  },
  {
    id: "g9-maths-coord-b-q07",
    prompt: "Abscissa of a point is positive and ordinate negative. It lies in…",
    options: [
      { id: "a", text: "I" },
      { id: "b", text: "II" },
      { id: "c", text: "III" },
      { id: "d", text: "IV" }
    ],
    answerId: "d",
    explanation: "A positive abscissa with a negative ordinate gives quadrant IV. I is tempting if you ignore that the ordinate is negative.",
    hints: ["A positive abscissa is right of the y-axis; a negative ordinate is below the x-axis. Which quadrant is that?"]
  },
  {
    id: "g9-maths-coord-b-q08",
    prompt: "Distance between (2, −1) and (2, 4) is…",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "3" },
      { id: "c", text: "√5" },
      { id: "d", text: "0" }
    ],
    answerId: "a",
    explanation: "Both points have x = 2, so the distance is 4 \u2212 (\u22121) = 5. 3 is tempting if you work out 4 \u2212 1 and forget that \u22121 is below zero.",
    hints: ["Both points have x = 2, so the segment is vertical. Find the change in y from −1 to 4."]
  },
  {
    id: "g9-maths-coord-b-q09",
    prompt: "The point (7, 7) lies…",
    options: [
      { id: "a", text: "on the x-axis" },
      { id: "b", text: "on the line y = x in quadrant I" },
      { id: "c", text: "on the y-axis" },
      { id: "d", text: "at the origin" }
    ],
    answerId: "b",
    explanation: "Equal positive coordinates put (7, 7) on the line y = x in quadrant I. on the x-axis is tempting if you read only the first 7 and drop the y-coordinate.",
    hints: ["Compare the two coordinates of (7, 7), and note their signs."]
  },
  {
    id: "g9-maths-coord-b-q10",
    prompt: "If P(a, b) is reflected in both axes (x then y), the final image is…",
    options: [
      { id: "a", text: "(a, b)" },
      { id: "b", text: "(−a, −b)" },
      { id: "c", text: "(−a, b)" },
      { id: "d", text: "(a, −b)" }
    ],
    answerId: "b",
    explanation: "The x-axis gives (a, \u2212b), then the y-axis gives (\u2212a, \u2212b). (a, \u2212b) is tempting if you stop after the x-axis and skip the y-axis step.",
    hints: ["Reflecting in the x-axis changes the sign of b; reflecting in the y-axis changes the sign of a."]
  },
  {
    id: "g9-maths-coord-b-q11",
    prompt: "Coordinates of a point 4 units above the x-axis and 3 units left of the y-axis are…",
    options: [
      { id: "a", text: "(4, −3)" },
      { id: "b", text: "(3, 4)" },
      { id: "c", text: "(−3, 4)" },
      { id: "d", text: "(−4, 3)" }
    ],
    answerId: "c",
    explanation: "Left of the y-axis makes x = \u22123 and above the x-axis makes y = 4, so the point is (\u22123, 4). (4, \u22123) is tempting if you write the numbers in the order the question gives them.",
    hints: ["Left of the y-axis makes x negative; above the x-axis makes y positive. Then write (x, y)."]
  },
  {
    id: "g9-maths-coord-b-q12",
    prompt: "Which is true for every point on the x-axis?",
    options: [
      { id: "a", text: "abscissa is zero" },
      { id: "b", text: "both coordinates equal" },
      { id: "c", text: "both coordinates positive" },
      { id: "d", text: "ordinate is zero" }
    ],
    answerId: "d",
    explanation: "y = 0 for every point on the x-axis. abscissa is zero is tempting if you set x = 0 (the y-axis) instead of y = 0.",
    hints: ["Points on the x-axis have no height above or below it. Which coordinate measures that height?"]
  },
  {
    id: "g9-maths-coord-b-q13",
    prompt: "The area of the triangle formed by (0,0), (4,0) and (0,3) is…",
    options: [
      { id: "a", text: "6" },
      { id: "b", text: "12" },
      { id: "c", text: "7" },
      { id: "d", text: "24" }
    ],
    answerId: "a",
    explanation: "The legs are 4 and 3, so the area is half of 4 \u00d7 3, which is 6. 12 is tempting if you multiply 4 \u00d7 3 and forget to halve it.",
    hints: ["The base on the x-axis is 4 and the height on the y-axis is 3. Area = ½ × base × height."]
  },
  {
    id: "g9-maths-coord-b-q14",
    prompt: "Point (−3, −3) lies in…",
    options: [
      { id: "a", text: "I" },
      { id: "b", text: "III" },
      { id: "c", text: "II" },
      { id: "d", text: "IV" }
    ],
    answerId: "b",
    explanation: "Both coordinates are negative, so (\u22123, \u22123) is in quadrant III. I is tempting if you ignore both minus signs.",
    hints: ["Both coordinates of (−3, −3) are negative: left of the y-axis and below the x-axis."]
  },
  {
    id: "g9-maths-coord-b-q15",
    prompt: "The horizontal line through (5, −2) has equation…",
    options: [
      { id: "a", text: "x = 5" },
      { id: "b", text: "x = −2" },
      { id: "c", text: "y = −2" },
      { id: "d", text: "y = 5" }
    ],
    answerId: "c",
    explanation: "A horizontal line keeps y fixed, so its equation is y = −2. x = 5 is tempting if you write a vertical line (constant x) instead of a horizontal line (constant y).",
    hints: ["Below the x-axis is where the given point sits, so no flat line through it can sit higher up. Strike the choice that would."]
  },
  {
    id: "g9-maths-coord-b-q16",
    prompt: "Distance between (−1, −1) and (2, 3) is…",
    options: [
      { id: "a", text: "√18" },
      { id: "b", text: "7" },
      { id: "c", text: "25" },
      { id: "d", text: "5" }
    ],
    answerId: "d",
    explanation: "The across gap is 2 − (−1) = 3 and the up gap is 3 − (−1) = 4. So the distance is √(3² + 4²) = 5. 25 is tempting if you stop at 9 + 16 = 25 and forget to take the square root.",
    hints: ["Going across and going up from (−1, −1) to (2, 3) take different gaps. A choice worked out as if both gaps matched is wrong."]
  },
  {
    id: "g9-maths-coord-b-q17",
    prompt: "Which point is the reflection of (0, 4) in the x-axis?",
    options: [
      { id: "a", text: "(0, −4)" },
      { id: "b", text: "(4, 0)" },
      { id: "c", text: "(−4, 0)" },
      { id: "d", text: "(0, 4)" }
    ],
    answerId: "a",
    explanation: "A mirror in the x-axis flips the sign of y, giving (0, −4). (4, 0) is tempting if you swap the two numbers of (0, 4) instead.",
    hints: ["A point off the mirror line always moves when reflected. This one is off the x-axis, so the unchanged point is wrong."]
  },
  {
    id: "g9-maths-coord-b-q18",
    prompt: "If a point lies in quadrant I, then…",
    options: [
      { id: "a", text: "x < 0 and y > 0" },
      { id: "b", text: "x > 0 and y > 0" },
      { id: "c", text: "x > 0 and y < 0" },
      { id: "d", text: "x < 0 and y < 0" }
    ],
    answerId: "b",
    explanation: "In quadrant I both coordinates are positive: x > 0 and y > 0. x < 0 and y > 0 is tempting if you place quadrant I on the left of the y-axis.",
    hints: ["Quadrant I is the upper-right part of the plane. Is x right or left of the y-axis, and is y above or below?"]
  },
  {
    id: "g9-maths-coord-b-q19",
    prompt: "The points (1, 2) and (1, −5)…",
    options: [
      { id: "a", text: "have the same ordinate" },
      { id: "b", text: "lie on the x-axis" },
      { id: "c", text: "lie on a vertical line" },
      { id: "d", text: "are the same point" }
    ],
    answerId: "c",
    explanation: "Both points have x = 1, so they lie on a vertical line, x = 1. have the same ordinate is tempting if you mix up abscissa and ordinate; they share the abscissa.",
    hints: ["Both points have the same x-coordinate, 1. What kind of line joins points with equal x?"]
  },
  {
    id: "g9-maths-coord-b-q20",
    prompt: "Coordinates (−6, 0) describe a point…",
    options: [
      { id: "a", text: "6 units up on the y-axis" },
      { id: "b", text: "in quadrant II" },
      { id: "c", text: "in quadrant III" },
      { id: "d", text: "6 units left of origin on the x-axis" }
    ],
    answerId: "d",
    explanation: "y = 0 and x = \u22126, so the point is 6 units left of origin on the x-axis. in quadrant II is tempting if you treat the 0 as a positive number.",
    hints: ["y = 0 puts (−6, 0) on an axis. The x-value −6 says which way and how far from the origin."]
  },
  {
    id: "g9-maths-coord-b-q21",
    prompt: "√[(5−1)² + (2−2)²] is the distance between…",
    options: [
      { id: "a", text: "(5, 2) and (1, 2)" },
      { id: "b", text: "(5, 1) and (2, 2)" },
      { id: "c", text: "(1, 5) and (2, 2)" },
      { id: "d", text: "(5, 2) and (2, 1)" }
    ],
    answerId: "a",
    explanation: "The brackets give a gap of 4 in x and 0 in y, which fits (5, 2) and (1, 2). (5, 1) and (2, 2) is tempting if you read each bracket as one point.",
    hints: ["In the distance formula, the first bracket subtracts the two x-coordinates and the second subtracts the two y-coordinates. Check each pair."]
  },
  {
    id: "g9-maths-coord-b-q22",
    prompt: "A point with zero abscissa and positive ordinate lies…",
    options: [
      { id: "a", text: "on the positive x-axis" },
      { id: "b", text: "on the positive y-axis" },
      { id: "c", text: "in quadrant I" },
      { id: "d", text: "in quadrant II" }
    ],
    answerId: "b",
    explanation: "Zero abscissa and positive ordinate put the point on the positive y-axis. \"On the positive x-axis\" is tempting if you think x = 0 puts a point on the x-axis.",
    hints: ["Left of the y-axis needs an abscissa below zero. Here it is exactly zero, so the top-left quadrant is out."]
  },
  {
    id: "g9-maths-coord-b-q23",
    prompt: "Which pair of points are symmetric about the y-axis?",
    options: [
      { id: "a", text: "(2, 3) and (2, −3)" },
      { id: "b", text: "(2, 3) and (−2, −3)" },
      { id: "c", text: "(2, 3) and (−2, 3)" },
      { id: "d", text: "(2, 3) and (3, 2)" }
    ],
    answerId: "c",
    explanation: "Symmetry about the y-axis flips the sign of x: (2, 3) and (−2, 3). (2, 3) and (2, −3) is tempting because that pair is symmetric about the x-axis, not the y-axis.",
    hints: ["Swapping the two numbers of a point mirrors it in the slanted line y = x, not in an axis. That pair is out."]
  },
  {
    id: "g9-maths-coord-b-q24",
    prompt: "The origin is…",
    options: [
      { id: "a", text: "in quadrant I only" },
      { id: "b", text: "not a point of the plane" },
      { id: "c", text: "only on the x-axis, not the y-axis" },
      { id: "d", text: "the intersection of the axes" }
    ],
    answerId: "d",
    explanation: "The origin is the intersection of the axes, so it lies on both axes. \"In quadrant I only\" is tempting if you think 0 counts as positive, so (0, 0) seems to have two positive coordinates.",
    hints: ["The origin has its own pair of coordinates and can be marked like any other spot. Cross out the choice that denies this."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "📍",
    title: "Coordinate geometry",
    body: ["Every point gets an address: (x, y).", "Axes, quadrants and distance unlock the plane.", "Lesson is optional; jump to a set anytime."],
    cta: "Let's go!",
    visual: "number-line",
    speak: "Plot points with coordinates and measure distances.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Key ideas",
    lead: "Tap each card to reveal.",
    visual: "number-line",
    speak: "Tap each card to reveal a key idea.",
    cards: [
      { label: "Origin", reveal: "(0, 0) — where axes meet", emoji: "⭕" },
      { label: "Quadrants", reveal: "I (+,+), II (−,+), III (−,−), IV (+,−)", emoji: "🧭" },
      { label: "Axes", reveal: "x-axis: y=0 · y-axis: x=0", emoji: "➕" },
      { label: "Distance", reveal: "√[(x₂−x₁)² + (y₂−y₁)²]", emoji: "📏" }
    ],
  },
  {
    id: "d1",
    type: "demo",
    title: "Plot (−3, 2)",
    visual: "number-line",
    speak: "Move 3 left, then 2 up — that is quadrant II.",
    steps: ["Start at origin", "x = −3 → left 3", "y = 2 → up 2", "Land in quadrant II"],
    punchline: "Signs tell the quadrant before you plot.",
  },
  {
    id: "t1",
    type: "try",
    title: "Your turn",
    prompt: "Where is (−2, −5)?",
    options: [
        { id: "a", text: "I" },
        { id: "b", text: "II" },
        { id: "c", text: "III" },
        { id: "d", text: "IV" }
    ],
    answerId: "c",
    why: "Both negative → quadrant III.",
    visual: "number-line",
    speak: "Where is (−2, −5)?",
  },
  {
    id: "w",
    type: "wrap",
    emoji: "⭐",
    title: "Plane pilot!",
    bullets: ["(x, y) order matters", "Axes are not quadrants", "Distance formula from Pythagoras", "Set A and Set B ready — 24 MCQs each"],
    cta: "Back to chapter",
    speak: "Plane pilot! You are ready for the practice sets.",
  },
];

export const g9MathsCoordinate: ChapterDef = {
  id: "coordinate-geometry",
  title: "Coordinate Geometry",
  emoji: "📍",
  blurb: "Axes, quadrants & distance intro",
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
      questionCount: g9MathsCoordinateAchievers.length,
      topic: "linear-lite",
      questions: g9MathsCoordinateAchievers,
    },
  ],
  paperTopics: ["linear-lite", "fractions"],
};

export const g9MathsCoordinateQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
