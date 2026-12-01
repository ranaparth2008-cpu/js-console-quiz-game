// JavaScript Quiz Game - runs in the browser console

// Array of quiz questions and their correct answers
const quizQuestions = [
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which language runs in the browser? (one word)", answer: "javascript" },
  { question: "What is 12 x 12?", answer: "144" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What does CPU stand for? (full form)", answer: "central processing unit" },
  { question: "Who is known as the Father of Computers?", answer: "charles babbage" }
];

// Function that runs the whole quiz
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    // Ask the question
    let userInput = prompt("Q" + (i + 1) + ". " + quizQuestions[i].question);

    // If the user presses Cancel, prompt() returns null
    if (userInput === null) {
      userInput = "";
    }

    // Normalize input and answer
    const userAnswer = userInput.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // Check the answer and give immediate feedback
    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // Show the final score
  alert("Quiz finished! Your score is " + score + " out of " + quizQuestions.length);
  console.log("Final Score: " + score + "/" + quizQuestions.length);
}

// Start the quiz
runQuiz();
