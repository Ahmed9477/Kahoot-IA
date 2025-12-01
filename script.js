const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');

const questionNumberText = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const progressFill = document.getElementById('progress-fill');
const timerText = document.getElementById('timer');
const finalScoreText = document.getElementById('final-score');
const scoreText = document.getElementById('score-text');

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 30;

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', restartGame);

function startGame() {
    startScreen.style.display = 'none';
    questionScreen.style.display = 'block';
    currentQuestion = 0;
    score = 0;
    showQuestion();
    startTimer();
}

function restartGame() {
    resultScreen.style.display = 'none';
    startScreen.style.display = 'block';
}

function showQuestion() {
    clearTimer();
    timeLeft = 30;
    timerText.textContent = `${timeLeft}s`;
    const question = questions[currentQuestion];
    questionNumberText.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    questionText.textContent = question.question;
    answersContainer.innerHTML = '';

    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer.text;
        button.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(button);
    });

    progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;
    startTimer();
}

function selectAnswer(index) {
    clearTimer();
    const question = questions[currentQuestion];
    const buttons = answersContainer.querySelectorAll('button');

    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (question.answers[i].correct) {
            btn.classList.add('correct');
        }
        if (i === index && !question.answers[i].correct) {
            btn.classList.add('wrong');
        }
    });

    if (question.answers[index].correct) {
        score++;
    }

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    questionScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    finalScoreText.textContent = `Your Score: ${score} / ${questions.length}`;
    let percent = (score / questions.length) * 100;
    if (percent === 100) {
        scoreText.textContent = "Perfect! You're an AI expert!";
    } else if (percent >= 70) {
        scoreText.textContent = "Great job! You know your AI well!";
    } else if (percent >= 40) {
        scoreText.textContent = "Good effort! Keep learning!";
    } else {
        scoreText.textContent = "Better luck next time! Keep trying!";
    }
    progressFill.style.width = '100%';
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerText.textContent = `${timeLeft}s`;
        if (timeLeft <= 0) {
            clearTimer();
            selectAnswer(-1);  // No selection made
        }
    }, 1000);
}

function clearTimer() {
    clearInterval(timer);
}
