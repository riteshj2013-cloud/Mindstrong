import type { ChapterDef, PrepQuestion } from "../types";

/** Synonyms — authored Grade 3 English content (original). */

const SET_A: PrepQuestion[] = [
  {
    id: "g3-eng-synonyms-a-q01",
    prompt: "Which word means almost the SAME as \"rush\"?",
    options: [
      { id: "a", text: "hurry" },
      { id: "b", text: "wait" },
      { id: "c", text: "sleep" },
      { id: "d", text: "sing" }
    ],
    answerId: "a",
    explanation: "Rush and hurry both mean to move fast because time is short. 'wait' is the opposite: staying where you are.",
    hints: ["Pretend the school bus is at the gate. Act out rush, then act out each choice.", "When you rush to school, you do not wait, so wait is not a twin of rush."]
  },
  {
    id: "g3-eng-synonyms-a-q02",
    prompt: "Which word means almost the SAME as \"big\"?",
    options: [
      { id: "a", text: "small" },
      { id: "b", text: "large" },
      { id: "c", text: "quiet" },
      { id: "d", text: "soft" }
    ],
    answerId: "b",
    explanation: "\"Large\" means nearly the same as \"big.\" \"Small\" is the opposite.",
    hints: ["Picture an elephant: it is big.", "Quiet is about sound, not size, so quiet cannot mean the same as big."]
  },
  {
    id: "g3-eng-synonyms-a-q03",
    prompt: "Riya finished her homework in a **quick** way. Which word means the same as \"quick\"?",
    options: [
      { id: "a", text: "slow" },
      { id: "b", text: "heavy" },
      { id: "c", text: "fast" },
      { id: "d", text: "sleepy" }
    ],
    answerId: "c",
    explanation: "\"Fast\" and \"quick\" both mean done in a short time. \"Slow\" is the opposite.",
    hints: ["Read the Riya sentence aloud, once with each choice in place of quick.", "Heavy is about weight, not about how long Riya's homework took."]
  },
  {
    id: "g3-eng-synonyms-a-q04",
    prompt: "Which word means almost the SAME as \"shut\"?",
    options: [
      { id: "a", text: "open" },
      { id: "b", text: "lift" },
      { id: "c", text: "pull" },
      { id: "d", text: "close" }
    ],
    answerId: "d",
    explanation: "Shut and close both mean to stop something being open. 'open' is the opposite.",
    hints: ["Show shut with a door at home, then show each choice with the same door.", "You can lift a lid, but that does not shut it, so lift is not a twin."]
  },
  {
    id: "g3-eng-synonyms-a-q05",
    prompt: "Kabir was **brave** when he spoke on stage. Which word means the same as \"brave\"?",
    options: [
      { id: "a", text: "courageous" },
      { id: "b", text: "scared" },
      { id: "c", text: "shy" },
      { id: "d", text: "silent" }
    ],
    answerId: "a",
    explanation: "\"Courageous\" means nearly the same as \"brave.\" \"Scared\" and \"shy\" are closer to the opposite.",
    hints: ["The clue is 'spoke on stage'. Test every choice by picturing Kabir there.", "Scared is not a synonym of brave."]
  },
  {
    id: "g3-eng-synonyms-a-q06",
    prompt: "Which word means almost the SAME as \"small\"?",
    options: [
      { id: "a", text: "huge" },
      { id: "b", text: "tiny" },
      { id: "c", text: "loud" },
      { id: "d", text: "tall" }
    ],
    answerId: "b",
    explanation: "\"Tiny\" means very small. \"Huge\" means very big — the opposite idea.",
    hints: ["Hold your hands apart to show a small box of crayons. Now try each choice with your hands.", "Huge is the opposite size."]
  },
  {
    id: "g3-eng-synonyms-a-q07",
    prompt: "The library was very **quiet**. Which word means the same as \"quiet\"?",
    options: [
      { id: "a", text: "noisy" },
      { id: "b", text: "bright" },
      { id: "c", text: "silent" },
      { id: "d", text: "sticky" }
    ],
    answerId: "c",
    explanation: "\"Silent\" means almost no sound, like \"quiet.\" \"Noisy\" is the opposite.",
    hints: ["Cover quiet in the library sentence with your finger and say each choice in its place.", "Noisy means lots of sound."]
  },
  {
    id: "g3-eng-synonyms-a-q08",
    prompt: "Which word means almost the SAME as \"smart\"?",
    options: [
      { id: "a", text: "sleepy" },
      { id: "b", text: "empty" },
      { id: "c", text: "rough" },
      { id: "d", text: "clever" }
    ],
    answerId: "d",
    explanation: "'Clever' and 'smart' both mean quick to learn. 'sleepy' tempts if you picture a tired student in class, but sleepy is about needing rest, not about thinking.",
    hints: ["Make up a line about your smart cousin, then swap smart for each choice and listen.", "Sleepy is not about thinking well."]
  },
  {
    id: "g3-eng-synonyms-a-q09",
    prompt: "Amma packed a **gift** for Ananya's birthday. Which word means the same as \"gift\"?",
    options: [
      { id: "a", text: "present" },
      { id: "b", text: "problem" },
      { id: "c", text: "shadow" },
      { id: "d", text: "corner" }
    ],
    answerId: "a",
    explanation: "A present is something you give, just like a gift. 'problem' tempts only by its look; a problem is hard to solve, not something you wrap.",
    hints: ["Amma packed a gift for Ananya's birthday. Tell the story again using each choice in its place.", "A problem is not a gift."]
  },
  {
    id: "g3-eng-synonyms-a-q10",
    prompt: "Which word means almost the SAME as \"enjoy\"?",
    options: [
      { id: "a", text: "hate" },
      { id: "b", text: "like" },
      { id: "c", text: "forget" },
      { id: "d", text: "lose" }
    ],
    answerId: "b",
    explanation: "To enjoy something is to like doing it. 'hate' is the opposite feeling.",
    hints: ["Read 'I enjoy cricket' aloud, then read it again with each choice in place of enjoy.", "Forget is about your memory, not your feelings, so forget is not a twin of enjoy."]
  },
  {
    id: "g3-eng-synonyms-a-q11",
    prompt: "The mango was **tasty**. Which word means the same as \"tasty\"?",
    options: [
      { id: "a", text: "bitter" },
      { id: "b", text: "sour" },
      { id: "c", text: "delicious" },
      { id: "d", text: "plain" }
    ],
    answerId: "c",
    explanation: "\"Delicious\" means very good to eat, like \"tasty.\" Bitter and sour describe different tastes.",
    hints: ["Think about the mango in the sentence and check each choice against it, one at a time.", "Bitter is a different kind of taste."]
  },
  {
    id: "g3-eng-synonyms-a-q12",
    prompt: "Which word means almost the SAME as \"sad\"?",
    options: [
      { id: "a", text: "joyful" },
      { id: "b", text: "proud" },
      { id: "c", text: "excited" },
      { id: "d", text: "unhappy" }
    ],
    answerId: "d",
    explanation: "\"Unhappy\" means nearly the same as \"sad.\" \"Joyful\" and \"excited\" are happier feelings.",
    hints: ["Say 'The lost puppy made me sad', then say it with each choice instead of sad.", "Joyful is closer to happy, not sad."]
  },
  {
    id: "g3-eng-synonyms-a-q13",
    prompt: "Meera found the sum **hard**. Which word means the same as \"hard\" here?",
    options: [
      { id: "a", text: "difficult" },
      { id: "b", text: "easy" },
      { id: "c", text: "simple" },
      { id: "d", text: "soft" }
    ],
    answerId: "a",
    explanation: "Here \"hard\" means not easy to do, so \"difficult\" is the synonym. \"Easy\" and \"simple\" are opposites.",
    hints: ["Meera found the sum hard. Imagine her face as she works, then test each choice on her sum.", "Soft is about touch, not about a sum."]
  },
  {
    id: "g3-eng-synonyms-a-q14",
    prompt: "Which word means almost the SAME as \"kind\"?",
    options: [
      { id: "a", text: "rude" },
      { id: "b", text: "caring" },
      { id: "c", text: "mean" },
      { id: "d", text: "angry" }
    ],
    answerId: "b",
    explanation: "\"Caring\" people are kind — they think of others. Rude and mean are closer to the opposite.",
    hints: ["Use each choice to finish 'Our neighbour aunty is very ___.' The meaning of kind must stay.", "A rude child never says sorry, so rude is not a twin of kind."]
  },
  {
    id: "g3-eng-synonyms-a-q15",
    prompt: "The puppy looked **scared** in the storm. Which word means the same as \"scared\"?",
    options: [
      { id: "a", text: "brave" },
      { id: "b", text: "calm" },
      { id: "c", text: "afraid" },
      { id: "d", text: "proud" }
    ],
    answerId: "c",
    explanation: "\"Afraid\" means nearly the same as \"scared.\" Brave and calm are different feelings.",
    hints: ["Listen to the storm with the puppy: thunder, rain, wind. Tell how the puppy looked with each choice.", "Brave is closer to the opposite."]
  },
  {
    id: "g3-eng-synonyms-a-q16",
    prompt: "Which word means almost the SAME as \"pretty\"?",
    options: [
      { id: "a", text: "ugly" },
      { id: "b", text: "dirty" },
      { id: "c", text: "dark" },
      { id: "d", text: "beautiful" }
    ],
    answerId: "d",
    explanation: "\"Beautiful\" means very nice to look at, like \"pretty.\" \"Ugly\" is the opposite.",
    hints: ["Picture a pretty rangoli outside your door. Say 'The rangoli is ___' with each choice.", "Ugly is the opposite idea."]
  },
  {
    id: "g3-eng-synonyms-a-q17",
    prompt: "After Holi, Arjun's shirt was **dirty**. Which word means the same as \"dirty\"?",
    options: [
      { id: "a", text: "filthy" },
      { id: "b", text: "clean" },
      { id: "c", text: "neat" },
      { id: "d", text: "fresh" }
    ],
    answerId: "a",
    explanation: "'Filthy' means very dirty, just like Arjun's shirt covered in Holi colours. 'Clean' is the opposite: a washed shirt with no colour on it.",
    hints: ["The clue is Holi: picture Arjun's shirt and test each choice on it.", "Clean is the opposite of dirty."]
  },
  {
    id: "g3-eng-synonyms-a-q18",
    prompt: "Which word means almost the SAME as \"easy\"?",
    options: [
      { id: "a", text: "tough" },
      { id: "b", text: "simple" },
      { id: "c", text: "heavy" },
      { id: "d", text: "tricky" }
    ],
    answerId: "b",
    explanation: "\"Simple\" means not hard, like \"easy.\" Tough and tricky are closer to difficult.",
    hints: ["Say 'This sum is easy', then 'This sum is ___' with each choice. Listen for the same meaning.", "Tough is closer to hard."]
  },
  {
    id: "g3-eng-synonyms-a-q19",
    prompt: "Please **help** your little brother with his bag. Which word means the same as \"help\"?",
    options: [
      { id: "a", text: "ignore" },
      { id: "b", text: "hide" },
      { id: "c", text: "assist" },
      { id: "d", text: "tease" }
    ],
    answerId: "c",
    explanation: "\"Assist\" means to help someone. Ignore and tease do not mean help.",
    hints: ["Your little brother's bag is heavy. Act out each choice with him and his bag.", "Ignore means you do not help."]
  },
  {
    id: "g3-eng-synonyms-a-q20",
    prompt: "Which word means almost the SAME as \"shout\"?",
    options: [
      { id: "a", text: "whisper" },
      { id: "b", text: "smile" },
      { id: "c", text: "sleep" },
      { id: "d", text: "yell" }
    ],
    answerId: "d",
    explanation: "\"Yell\" means to call out loudly, like \"shout.\" \"Whisper\" is the opposite — very soft.",
    hints: ["Act out shout, then act out each choice. Compare which actions match.", "Whisper is soft, not loud."]
  },
  {
    id: "g3-eng-synonyms-a-q21",
    prompt: "The frog can **jump** high. Which word means the same as \"jump\"?",
    options: [
      { id: "a", text: "leap" },
      { id: "b", text: "crawl" },
      { id: "c", text: "sit" },
      { id: "d", text: "walk" }
    ],
    answerId: "a",
    explanation: "\"Leap\" means to spring up, like \"jump.\" Crawl is a different way of moving.",
    hints: ["Hop like the frog in the sentence. Then move the way each choice says.", "Crawl stays close to the ground."]
  },
  {
    id: "g3-eng-synonyms-a-q22",
    prompt: "Which word means almost the SAME as \"cold\"?",
    options: [
      { id: "a", text: "hot" },
      { id: "b", text: "chilly" },
      { id: "c", text: "warm" },
      { id: "d", text: "boiling" }
    ],
    answerId: "b",
    explanation: "\"Chilly\" means cool or cold. Hot, warm and boiling are warmer — not the same.",
    hints: ["Picture a cold December morning in Delhi and say 'It is ___ today' with each choice.", "Hot is the opposite feeling."]
  },
  {
    id: "g3-eng-synonyms-a-q23",
    prompt: "Aarav bought a toffee for ₹2. The shopkeeper was **polite**. Which word means the same as \"polite\"?",
    options: [
      { id: "a", text: "rude" },
      { id: "b", text: "angry" },
      { id: "c", text: "courteous" },
      { id: "d", text: "noisy" }
    ],
    answerId: "c",
    explanation: "\"Courteous\" means well-mannered, like \"polite.\" \"Rude\" is the opposite.",
    hints: ["Picture the shopkeeper smiling as he hands Aarav the toffee. Test each word on that smiling shopkeeper.", "Rude is not a synonym of polite."]
  },
  {
    id: "g3-eng-synonyms-a-q24",
    prompt: "Which word means almost the SAME as \"near\"?",
    options: [
      { id: "a", text: "far" },
      { id: "b", text: "distant" },
      { id: "c", text: "away" },
      { id: "d", text: "close" }
    ],
    answerId: "d",
    explanation: "\"Close\" means not far away, like \"near.\" Far, distant and away are opposites.",
    hints: ["Read 'The school is near my house' with each choice in place of near.", "Far is the opposite of near."]
  }
];

const SET_B: PrepQuestion[] = [
  {
    id: "g3-eng-synonyms-b-q01",
    prompt: "Which word means almost the SAME as \"angry\"?",
    options: [
      { id: "a", text: "calm" },
      { id: "b", text: "cross" },
      { id: "c", text: "merry" },
      { id: "d", text: "gentle" }
    ],
    answerId: "b",
    explanation: "\"Cross\" can mean annoyed or angry. Calm, merry and gentle are softer, happier feelings.",
    hints: ["Make up a line about an angry auto driver in traffic, then swap angry for each choice.", "Calm is closer to the opposite."]
  },
  {
    id: "g3-eng-synonyms-b-q02",
    prompt: "The school bag felt **heavy**. Which word means the same as \"heavy\"?",
    options: [
      { id: "a", text: "light" },
      { id: "b", text: "empty" },
      { id: "c", text: "weighty" },
      { id: "d", text: "thin" }
    ],
    answerId: "c",
    explanation: "\"Weighty\" means having a lot of weight, like \"heavy.\" \"Light\" is the opposite.",
    hints: ["Lift the school bag in your mind. Feel it again with each choice, one by one.", "An empty school bag is easy to carry, so empty is not the same as heavy."]
  },
  {
    id: "g3-eng-synonyms-b-q03",
    prompt: "Which word means almost the SAME as \"laugh\"?",
    options: [
      { id: "a", text: "cry" },
      { id: "b", text: "weep" },
      { id: "c", text: "frown" },
      { id: "d", text: "giggle" }
    ],
    answerId: "d",
    explanation: "\"Giggle\" is a light laugh. Cry, weep and frown are not laughing.",
    hints: ["Imagine Rohan hearing a funny joke at lunch. Test each word: could he do that while laughing?", "Cry is not a twin of laugh."]
  },
  {
    id: "g3-eng-synonyms-b-q04",
    prompt: "Nisha's room was **neat** after she cleaned it. Which word means the same as \"neat\"?",
    options: [
      { id: "a", text: "tidy" },
      { id: "b", text: "messy" },
      { id: "c", text: "dirty" },
      { id: "d", text: "scattered" }
    ],
    answerId: "a",
    explanation: "\"Tidy\" means clean and in order, like \"neat.\" Messy and dirty are opposites.",
    hints: ["The clue is 'after she cleaned it'. Test each choice against Nisha's room.", "Messy is the opposite of neat."]
  },
  {
    id: "g3-eng-synonyms-b-q05",
    prompt: "Which word means almost the SAME as \"strong\"?",
    options: [
      { id: "a", text: "weak" },
      { id: "b", text: "powerful" },
      { id: "c", text: "tiny" },
      { id: "d", text: "soft" }
    ],
    answerId: "b",
    explanation: "\"Powerful\" means having strength, like \"strong.\" \"Weak\" is the opposite.",
    hints: ["Say 'The strong wind shook the tree', then swap strong for each choice.", "Weak is the opposite of strong."]
  },
  {
    id: "g3-eng-synonyms-b-q06",
    prompt: "Please **talk** softly in the class. Which word means the same as \"talk\"?",
    options: [
      { id: "a", text: "run" },
      { id: "b", text: "draw" },
      { id: "c", text: "speak" },
      { id: "d", text: "jump" }
    ],
    answerId: "c",
    explanation: "\"Speak\" means to use words, like \"talk.\" Run, draw and jump are different actions.",
    hints: ["Say 'Please ___ softly in the class' with each word in the gap. Keep the one matching talk.", "Run is a different action."]
  },
  {
    id: "g3-eng-synonyms-b-q07",
    prompt: "Which word means almost the SAME as \"rich\"?",
    options: [
      { id: "a", text: "poor" },
      { id: "b", text: "needy" },
      { id: "c", text: "empty" },
      { id: "d", text: "wealthy" }
    ],
    answerId: "d",
    explanation: "\"Wealthy\" means having a lot of money, like \"rich.\" Poor and needy are opposites.",
    hints: ["A rich merchant owns ten shops in a Jaipur bazaar. Write a line about him with each choice.", "Poor is the opposite of rich, so poor is out."]
  },
  {
    id: "g3-eng-synonyms-b-q08",
    prompt: "The moon looked **bright** in the night sky. Which word means the same as \"bright\"?",
    options: [
      { id: "a", text: "shiny" },
      { id: "b", text: "dim" },
      { id: "c", text: "dark" },
      { id: "d", text: "dull" }
    ],
    answerId: "a",
    explanation: "\"Shiny\" means giving off light, like \"bright.\" Dim, dark and dull are duller.",
    hints: ["Look up at the night sky. Paint the moon with each choice, one at a time.", "Dark is closer to the opposite."]
  },
  {
    id: "g3-eng-synonyms-b-q09",
    prompt: "Which word means almost the SAME as \"correct\"?",
    options: [
      { id: "a", text: "wrong" },
      { id: "b", text: "right" },
      { id: "c", text: "false" },
      { id: "d", text: "broken" }
    ],
    answerId: "b",
    explanation: "\"Right\" can mean correct — free from mistakes. Wrong and false are opposites.",
    hints: ["Write a sentence about your maths answer using correct. Then swap in each choice and read it.", "Broken is for toys and things, not for answers, so broken is not a twin of correct."]
  },
  {
    id: "g3-eng-synonyms-b-q10",
    prompt: "Diya will **buy** a pencil box for ₹50. Which word means the same as \"buy\"?",
    options: [
      { id: "a", text: "sell" },
      { id: "b", text: "lose" },
      { id: "c", text: "purchase" },
      { id: "d", text: "hide" }
    ],
    answerId: "c",
    explanation: "\"Purchase\" means to buy something by paying money. \"Sell\" is the opposite action.",
    hints: ["Diya has ₹50 and wants the pencil box. Think what happens to the box with each choice.", "Sell means you give it away for money."]
  },
  {
    id: "g3-eng-synonyms-b-q11",
    prompt: "Which word means almost the SAME as \"old\" (for a building)?",
    options: [
      { id: "a", text: "new" },
      { id: "b", text: "fresh" },
      { id: "c", text: "modern" },
      { id: "d", text: "ancient" }
    ],
    answerId: "d",
    explanation: "\"Ancient\" means very old. New, fresh and modern are closer to the opposite.",
    hints: ["Picture the old school building. Say 'The building is ___' with each choice.", "New is the opposite of old."]
  },
  {
    id: "g3-eng-synonyms-b-q12",
    prompt: "Rohan felt **tired** after cricket in the gali. Which word means the same as \"tired\"?",
    options: [
      { id: "a", text: "weary" },
      { id: "b", text: "energetic" },
      { id: "c", text: "fresh" },
      { id: "d", text: "lively" }
    ],
    answerId: "a",
    explanation: "\"Weary\" means needing rest, like \"tired.\" Energetic and lively are opposite feelings.",
    hints: ["Cricket in the gali is lots of running. Picture Rohan at home afterwards, trying each choice on him.", "Energetic is the opposite feeling."]
  },
  {
    id: "g3-eng-synonyms-b-q13",
    prompt: "Which word means almost the SAME as \"empty\"?",
    options: [
      { id: "a", text: "full" },
      { id: "b", text: "vacant" },
      { id: "c", text: "packed" },
      { id: "d", text: "crowded" }
    ],
    answerId: "b",
    explanation: "\"Vacant\" means having nothing inside, like \"empty.\" Full, packed and crowded are opposites.",
    hints: ["Use each choice to finish 'After the show, the hall was ___.' Check the meaning of empty holds.", "Full is the opposite of empty."]
  },
  {
    id: "g3-eng-synonyms-b-q14",
    prompt: "The baby began to **cry**. Which word means the same as \"cry\"?",
    options: [
      { id: "a", text: "laugh" },
      { id: "b", text: "smile" },
      { id: "c", text: "weep" },
      { id: "d", text: "cheer" }
    ],
    answerId: "c",
    explanation: "\"Weep\" means to cry with tears. Laugh, smile and cheer are happier actions.",
    hints: ["Picture the baby in the sentence. Make the face each choice describes, one after another.", "Laugh is not a twin of cry."]
  },
  {
    id: "g3-eng-synonyms-b-q15",
    prompt: "Which word means almost the SAME as \"careful\"?",
    options: [
      { id: "a", text: "careless" },
      { id: "b", text: "hasty" },
      { id: "c", text: "wild" },
      { id: "d", text: "cautious" }
    ],
    answerId: "d",
    explanation: "\"Cautious\" means taking care to avoid mistakes, like \"careful.\" Careless is the opposite.",
    hints: ["Say 'Be careful on the stairs', then say it again with each choice.", "Careless looks like careful, but it means the other way, so do not pick it."]
  },
  {
    id: "g3-eng-synonyms-b-q16",
    prompt: "Amina shared her **tiffin** with a **friend**. Which word means the same as \"friend\"?",
    options: [
      { id: "a", text: "buddy" },
      { id: "b", text: "enemy" },
      { id: "c", text: "stranger" },
      { id: "d", text: "rival" }
    ],
    answerId: "a",
    explanation: "A \"buddy\" is a friend — someone you like and trust. Enemy and rival are opposites.",
    hints: ["Read the tiffin sentence aloud with each choice in place of friend.", "Enemy is the opposite of friend, so enemy is out."]
  },
  {
    id: "g3-eng-synonyms-b-q17",
    prompt: "Which word means almost the SAME as \"hot\"?",
    options: [
      { id: "a", text: "freezing" },
      { id: "b", text: "boiling" },
      { id: "c", text: "icy" },
      { id: "d", text: "chilly" }
    ],
    answerId: "b",
    explanation: "'Boiling' means very hot, like chai fresh off the stove. 'Chilly', 'icy' and 'freezing' all describe cold things, the other end from hot.",
    hints: ["Say 'The chai is hot' and then 'The chai is ___' with each choice.", "Icy is the opposite kind of feeling."]
  },
  {
    id: "g3-eng-synonyms-b-q18",
    prompt: "The auto moved **slowly** in the traffic. Which word means the same as \"slowly\"?",
    options: [
      { id: "a", text: "quickly" },
      { id: "b", text: "rapidly" },
      { id: "c", text: "gradually" },
      { id: "d", text: "swiftly" }
    ],
    answerId: "c",
    explanation: "\"Gradually\" can mean little by little, not fast — like \"slowly.\" Quickly and rapidly are opposites.",
    hints: ["Traffic is the clue: think how an auto moves on a packed road, then test each choice.", "Quickly is the opposite of slowly."]
  },
  {
    id: "g3-eng-synonyms-b-q19",
    prompt: "Which word means almost the SAME as \"look\"?",
    options: [
      { id: "a", text: "ignore" },
      { id: "b", text: "hide" },
      { id: "c", text: "cover" },
      { id: "d", text: "see" }
    ],
    answerId: "d",
    explanation: "\"See\" means to notice with your eyes, like \"look.\" Ignore means you do not look.",
    hints: ["Picture Diya at the window saying 'Look at the kite!' Put each choice in her words and listen.", "If you cover your eyes, you cannot look, so cover does not mean the same."]
  },
  {
    id: "g3-eng-synonyms-b-q20",
    prompt: "The story was **funny**. Which word means the same as \"funny\"?",
    options: [
      { id: "a", text: "amusing" },
      { id: "b", text: "boring" },
      { id: "c", text: "sad" },
      { id: "d", text: "scary" }
    ],
    answerId: "a",
    explanation: "\"Amusing\" means it makes you smile or laugh, like \"funny.\" Boring and sad are different.",
    hints: ["Choose a story from your favourite book. Describe it out loud with each choice, then with funny.", "Boring is not a twin of funny."]
  },
  {
    id: "g3-eng-synonyms-b-q21",
    prompt: "Which word means almost the SAME as \"wet\"?",
    options: [
      { id: "a", text: "dry" },
      { id: "b", text: "damp" },
      { id: "c", text: "parched" },
      { id: "d", text: "crispy" }
    ],
    answerId: "b",
    explanation: "\"Damp\" means a little wet. Dry and parched are opposites of wet.",
    hints: ["Your socks got wet on the walk home in the rain. Check each choice against how they feel.", "Dry is the opposite of wet."]
  },
  {
    id: "g3-eng-synonyms-b-q22",
    prompt: "During the monsoon, the lane was full of **huge** puddles. Which word means the same as \"huge\"?",
    options: [
      { id: "a", text: "tiny" },
      { id: "b", text: "narrow" },
      { id: "c", text: "enormous" },
      { id: "d", text: "thin" }
    ],
    answerId: "c",
    explanation: "\"Enormous\" means very big, like \"huge.\" Tiny is the opposite.",
    hints: ["Walk down the monsoon lane in your mind. Step around the puddles as each choice describes them.", "Tiny puddles are the opposite of huge ones, so tiny is out."]
  },
  {
    id: "g3-eng-synonyms-b-q23",
    prompt: "Which word means almost the SAME as \"thin\"?",
    options: [
      { id: "a", text: "fat" },
      { id: "b", text: "thick" },
      { id: "c", text: "wide" },
      { id: "d", text: "slim" }
    ],
    answerId: "d",
    explanation: "\"Slim\" means not thick or wide, like \"thin.\" Fat, thick and wide are opposite ideas.",
    hints: ["Picture 'The thin pencil rolled off the desk', then put each choice where thin was.", "Thick is closer to the opposite."]
  },
  {
    id: "g3-eng-synonyms-b-q24",
    prompt: "Sana gave a **correct** answer and felt **proud**. Which word means the same as \"proud\"?",
    options: [
      { id: "a", text: "pleased" },
      { id: "b", text: "ashamed" },
      { id: "c", text: "worried" },
      { id: "d", text: "afraid" }
    ],
    answerId: "a",
    explanation: "\"Pleased\" means happy with yourself or something, close to feeling \"proud.\" Ashamed is the opposite.",
    hints: ["Think about Sana's correct answer and test each choice against how she felt.", "Ashamed is closer to the opposite."]
  }
];

const lesson: ChapterDef["lesson"] = [
  {
    id: "h",
    type: "hook",
    emoji: "😊",
    title: "Word twins",
    body: [
      "Some words are twins in meaning — they say nearly the same thing.",
      "We call those twins synonyms. Tap, try, then check!",
    ],
    cta: "Meet the twins!",
    visual: "word-cards",
    speak: "Some words are twins in meaning. We call them synonyms.",
  },
  {
    id: "r1",
    type: "reveal",
    title: "Tap to match",
    lead: "Reveal the twin for each word.",
    visual: "word-cards",
    speak: "Tap each word to reveal a synonym.",
    cards: [
      { label: "happy", reveal: "glad / joyful", emoji: "😊" },
      { label: "big", reveal: "large / huge", emoji: "🐘" },
      { label: "fast", reveal: "quick / speedy", emoji: "⚡" },
      { label: "begin", reveal: "start", emoji: "🏁" },
    ],
  },
  {
    id: "d1",
    type: "demo",
    title: "Try it in a sentence",
    visual: "word-cards",
    speak: "Amma was happy. Amma was glad. Both sentences mean nearly the same. Happy and glad are synonyms.",
    steps: [
      "Amma was happy when Riya shared her tiffin.",
      "Swap happy for glad: Amma was glad…",
      "Both sentences mean nearly the same",
      "So happy and glad are synonyms",
    ],
    punchline: "If you can swap the word and the meaning stays, you found a twin!",
  },
  {
    id: "t1",
    type: "try",
    title: "Pick the twin",
    prompt: "Synonym of “brave”?",
    options: [
      { id: "a", text: "courageous" },
      { id: "b", text: "timid" },
      { id: "c", text: "silent" },
      { id: "d", text: "narrow" },
    ],
    answerId: "a",
    why: "Courageous means nearly the same as brave. Timid is closer to an opposite.",
    visual: "word-cards",
    speak: "Which word is a synonym of brave?",
  },
  {
    id: "c1",
    type: "check",
    title: "Quick check",
    visual: "word-cards",
    speak: "Which pair are synonyms?",
    question: {
      id: "g3-eng-synonyms-check",
      prompt: "Which pair are synonyms?",
      options: [
        { id: "a", text: "hot — cold" },
        { id: "b", text: "big — large" },
        { id: "c", text: "up — down" },
        { id: "d", text: "full — empty" },
      ],
      answerId: "b",
      explanation: "Big and large mean nearly the same. 'full — empty' tempts because the two words often go together, but they are opposites, not synonyms.",
      hints: ["Synonyms are meaning twins.", "Hot and cold are opposites, so that pair is not the twins you need."],
    },
  },
  {
    id: "w",
    type: "wrap",
    emoji: "📚",
    title: "Word power!",
    bullets: [
      "Synonym ≈ similar meaning",
      "Try swapping the word in a sentence",
      "Watch out for opposites in the options",
      "Set A and Set B — 24 questions each",
    ],
    cta: "Back to chapter",
    speak: "Synonym means similar. You are ready for the practice sets.",
  },
];

export const g3EnglishSynonyms: ChapterDef = {
  id: "synonyms",
  title: "Synonyms",
  emoji: "😊",
  blurb: "Words that match",
  lesson,
  sets: [
    {
      id: "set-a",
      title: "Set A",
      questionCount: SET_A.length,
      topic: "synonyms",
      questions: SET_A,
    },
    {
      id: "set-b",
      title: "Set B",
      questionCount: SET_B.length,
      topic: "synonyms",
      questions: SET_B,
    },
  ],
  paperTopics: ["synonyms", "antonyms"],
};

export const g3EnglishSynonymsQuestions: PrepQuestion[] = [...SET_A, ...SET_B];
