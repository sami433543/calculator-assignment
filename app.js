let questions = [
   {
      question: "What is your name?",
      options: ["A) Ali", "B) Sara", "C) John", "D) Alice"],
      correctAnswer:"A) Ali",
      time:"60",
      marks: 1
   },
   {
      question: "What is your age?",
      options: ["A) 20", "B) 25", "C) 30", "D) 35"],
      correctAnswer:"B) 25",
      time:"60",
      marks: 1
   },
   {
      question: "What is your contact?",
      options: ["A) 1234567890", "B) 0987654321", "C) 1112223333", "D) 2223334444"],
      correctAnswer:"A) 1234567890",
      time:"60",
      marks: 1
   },
   {
      question: "What is your email?",
      options: ["A) ali@example.com", "B) sara@example.com", "C) john@example.com", "D) alice@example.com"],
      correctAnswer:"A) ali@example.com",
      time:"60",
      marks: 1
   },
   {
      question: "What is your favorite color?",
      options: ["A) Red", "B) Blue", "C) Green", "D) Yellow"],
      correctAnswer:"B) Blue",
      time:"60",
      marks: 1
   },
   {
      question: "What is your favorite food?",
      options: ["A) Pizza", "B) Burger", "C) Pasta", "D) Salad"],
      correctAnswer:"A) Pizza",
      time:"60",
      marks: 1
   },
   {
      question: "What is your favorite sport?",
      options: ["A) Cricket", "B) Football", "C) Tennis", "D) Basketball"],
      correctAnswer:"B) Football",
      time:"60",
      marks: 1
   },
   {
      question: "What is your favorite movie?",
      options: ["A) Inception", "B) Titanic", "C) Avatar", "D) The Dark Knight"],
      correctAnswer:"A) Inception",
      time:"60",
      marks: 1
   },
   {
      question: "What is your favorite book?",
      options: ["A) 1984", "B) To Kill a Mockingbird", "C) The Great Gatsby", "D) Moby Dick"],
      correctAnswer:"A) 1984",
      time:"60",
      marks: 1
   },
   {
      question: "What is your favorite hobby?",
      options: ["A) Reading", "B) Traveling", "C) Cooking", "D) Sports"],
      correctAnswer:"A) Reading",
      time:"60",
      marks: 1
   }

]


let questionIndex = 0
let totalMarks = 0
let displayQuestion = document.getElementById("displayQuestion")
let displayOptions = document.getElementById("displayOptions")
let currentQuestionNo = document.getElementById("currentQuestionNo")
let totalQuestionNumber = document.getElementById("totalQuestionNumber")
let timerDisplay = document.getElementById("timerDisplay")
let timer = questions[0].time

let checkAnswer = (correct, selected, marks) => {
  if (correct === selected) {
    totalMarks += marks
    document.getElementById("marksDisplay").innerText = totalMarks
  }
  nextQuestion()
};

let renderQuestion = () => {
  let currentQuestion = questions[questionIndex]

  currentQuestionNo.innerHTML = questionIndex + 1
  totalQuestionNumber.innerHTML = questions.length
  displayQuestion.innerHTML = currentQuestion.question

  timer = currentQuestion.time
  timerDisplay.innerHTML = timer

  displayOptions.innerHTML = ""
  for (let i = 0; i < currentQuestion.options.length; i++) {
    let option = currentQuestion.options[i]
    displayOptions.innerHTML += `
      <button 
        class="bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 px-4 rounded-xl shadow-md transition duration-200"
        onclick="checkAnswer('${currentQuestion.correctAnswer}', \`${option}\`, ${currentQuestion.marks})">
        ${option}
      </button>
    `
  }
};

let nextQuestion = () => {
  if (questionIndex + 1 === questions.length) {
    alert("Quiz Completed! Your total marks are " + totalMarks);
  } else {
    questionIndex++
    renderQuestion()
  }
}

let previousQuestion = () => {
  if (questionIndex > 0) {
    questionIndex--
    renderQuestion()
  }
};

const checkTimer = () => {
  const currentQuestion = questions[questionIndex]
  if (timer === 0) {
    nextQuestion()
  } else {
    timer --
    timerDisplay.innerHTML = timer
  }
}
setInterval(checkTimer, 1000)

renderQuestion()
