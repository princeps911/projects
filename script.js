// Motivational Daily Affirmation Generator

// This is an Object to hold all message components
const messageComponents = {
  affirmations: [
    "you are capable of amazing things",
    "your potential is limitless",
    "you are stronger than you think",
    "today is full of possibilities for you",
    "you bring unique value to the world",
    "your efforts are meaningful and worthwhile",
    "you are worthy of success and happiness",
    "great things are coming your way"
  ],

  actions: [
    "Trust the process",
    "Take that bold step",
    "Embrace the challenge ahead",
    "Keep moving forward with confidence",
    "Believe in your vision",
    "Stay focused on your goals",
    "Be kind to yourself along the way",
    "Take a deep breath and begin"
  ],

  outcomes: [
    "and success will follow",
    "and growth will come naturally",
    "and doors will open for you",
    "and peace will fill your heart",
    "and joy will find you",
    "and opportunities will appear",
    "and you will inspire others",
    "and greatness will unfold"
  ]
};
// Collection of motivational ASCII art
const asciiArts = [
  `
   ✨ ✨ ✨
     YOU
    GOT
     THIS!
   ✨ ✨ ✨
  `,

  `
    🌟
   /   \\
  /     \\
  |  ☀   |
   \\     /
    \\   /
     🌟
  `,

  `
    🚀
   / \\
  /   \\
 /     \\
|  RISE |
 \\     /
  \\   /
   \\ /
    🚀
  `,

  `
   💪
  /  \\
 /    \\
|      |
| STRONG|
|      |
 \\    /
  \\  /
   💪
  `,

  `
    🌈
   (   )
  (     )
 (       )
(    🌟   )
 (       )
  (     )
   (   )
    🌈
  `
];

// // For Test: Let's see what we stored
// console.log("Message components loaded successfully! ");
// console.log("We have", messageComponents.affirmations.length, "affirmations");
// console.log("We have", messageComponents.actions.length, "actions");
// console.log("We have", messageComponents.outcomes.length, "outcomes");


// // Helper function to get a random item from any array
// const getRandomItem = (array) => {
//   const randomIndex = Math.floor(Math.random() * array.length);
//   return array[randomIndex];
// };

// // Step 6: Generate the full motivational message
// const generateMessage = () => {
//   const affirmation = getRandomItem(messageComponents.affirmations);
//   const action = getRandomItem(messageComponents.actions);
//   const outcome = getRandomItem(messageComponents.outcomes);

//   // Combine into a cohesive, nicely formatted message
//   return `Today, ${affirmation}.\n${action}, ${outcome}`;
// };

// // Display a nice header
// console.log("Your Daily Motivational Message");
// console.log(""); // Empty line for spacing

// // Generate and print the message
// console.log(generateMessage());

// console.log(""); // Empty line
// console.log("You Can Run again for a new message!");

//===STEP 7: FINAL OUTPUT WITH ASCII ART ===//
// // Display random ASCII art
// console.log(getRandomItem(asciiArts));

// // Display a nice header
// console.log("🌟 Your Daily Motivational Message 🌟");
// console.log("");

// // Generate and print the message
// console.log(generateMessage());

// console.log("");
// console.log("Run again for a new message and new art! ✨");

// Helper: Pick a random item from any array
const getRandomItem = (array) => {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
};

// Core: Generate the motivational message
const generateMessage = () => {
  const affirmation = getRandomItem(messageComponents.affirmations);
  const action = getRandomItem(messageComponents.actions);
  const outcome = getRandomItem(messageComponents.outcomes);

  return `Today, ${affirmation}.\n${action}, ${outcome}`;
};

// Final: Display everything (the "put it all together" function)
const displayDailyMotivation = () => {
  console.clear(); // Optional: clears terminal for a fresh feel each run
  console.log(getRandomItem(asciiArts));
  console.log("Your Daily Motivational Message\n");
  console.log(generateMessage() + "\n");
  console.log("Run again for a new message and new art!");
};

// Run the program automatically when the script is executed
displayDailyMotivation();