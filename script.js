const questions = [
    {
        question: " Qual é o motivo pelo qual Ellie é imune ao fungo Cordyceps?",
        answers: [
            { id: 1, text: "a) Ela nasceu em uma zona de quarentena.", correct: false },
            { id: 2, text: "b) Foi mordida e sobreviveu, desenvolvendo imunidade.", correct: false },
            { id: 3, text: "c) Sua mãe foi infectada durante o parto.", correct: true },
            { id: 4, text: "d) Ela recebeu uma vacina experimental.", correct: false }
        ]
    },
    {
        question: " No início de The Last of Us Part II, qual é o nome da cidade onde Ellie e Dina vivem?",
        answers: [
            { id: 1, text: "a) Boston", correct: false },
            { id: 2, text: "b) Jackson", correct: true },
            { id: 3, text: "c) Pittsburgh", correct: false },
            { id: 4, text: "d) Austin", correct: false }
        ]
    },
    {
        question: " O que motiva Ellie a embarcar em sua jornada de vingança em The Last of Us Part II?",
        answers: [
            { id: 1, text: "a) A morte de Joel", correct: true },
            { id: 2, text: "b) A destruição de Jackson", correct: false },
            { id: 3, text: "c) A traição dos Vagalumes", correct: false },
            { id: 4, text: "d) O ataque dos infectados", correct: false },
        ]
    },

    {
        question: " Qual é o nome do grupo militar que controla as zonas de quarentena?",
        answers: [
            { id: 1, text: "a) FEDRA", correct: true },
            { id: 2, text: "b) Cicatrizes", correct: false },
            { id: 3, text: "c) WLF", correct: false },
            { id: 4, text: "d) Vagalumes", correct: false },
        ]
    },

    {
        question: " Qual o nome completo de Joel, o homem que protege Ellie no primeiro jogo?",
        answers: [
            { id: 1, text: "a) Joel Clarck", correct: false },
            { id: 2, text: "b) Joel Anderson", correct: false },
            { id: 3, text: "c) Joel Miller", correct: true },
            { id: 4, text: "d) Joel Kent", correct: false },
        ]
    },
]

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let score = 0;
let currentQuestionIndex = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Próxima";
    showQuestion()
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function showQuestion() {
    resetState()
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;
    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.dataset.id = answer.id;
        button.classList.add("btn");
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button)
    })
}

function selectAnswer(e) {
    answers = questions[currentQuestionIndex].answers;
    const correctAnswer = answers.filter((answer) => answer.correct == true)[0];

    const selectedbtn = e.target;
    const isCorrect = selectedbtn.dataset.id == correctAnswer.id;
    if (isCorrect) {
        selectedbtn.classList.add("correct");
        score++;
    } else {
        selectedbtn.classList.add("wrong"); // vermelho para errado
        selectedbtn.style.color = "white";
        Array.from(answerButtons.children).forEach((btn) => {
            if (btn.dataset.id == correctAnswer.id) {
                btn.classList.add("correct");
            }
        });
    }

    Array.from(answerButtons.children).forEach((button) => {
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `Parabéns, sobrevivente! Você acertou ${score} de ${questions.length}.`;
    nextButton.innerHTML = "Jogar Novamente";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
})

startQuiz();