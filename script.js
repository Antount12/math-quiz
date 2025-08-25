const quizData = {
    multipleChoice: [
        { question: "Ποιο είναι το αποτέλεσμα της 2+2;", options: ["3","4","5","6"], answer: 1 },
        { question: "Ποιο είναι το τετράγωνο του 3;", options:["6","9","12","3"], answer: 1 },
        { question: "Το άθροισμα 1+1 είναι;", options:["1","2","3","4"], answer:1 }
    ],
    trueFalse: [
        { question: "Το 5 είναι μεγαλύτερο από 2;", answer:true },
        { question: "Το 10 είναι μικρότερο από 5;", answer:false },
        { question: "Το 3 είναι ίσο με 3;", answer:true }
    ]
};

let currentQuizType = '';
let currentQuestionIndex = 0;
let score = 0;
let studentName = '';

function startQuiz(quizType){
    const nameInput = document.getElementById('studentName').value.trim();
    if(!nameInput){ alert("Πρέπει να γράψεις το όνομά σου!"); return; }
    studentName = nameInput;

    currentQuizType = quizType;
    currentQuestionIndex = 0;
    score = 0;

    document.getElementById('menuOptions').style.display='none';
    document.getElementById('questionContainer').style.display='block';
    document.getElementById('scoreContainer').style.display='none';

    showQuestion();
}

function showQuestion(){
    const qData = quizData[currentQuizType][currentQuestionIndex];
    document.getElementById('question').textContent = qData.question;
    document.getElementById('progress').textContent = `Ερώτηση ${currentQuestionIndex+1}/${quizData[currentQuizType].length}`;
    if(window.MathJax) MathJax.typeset();

    const imageContainer = document.getElementById('imageContainer');
    imageContainer.innerHTML = '';

    if(currentQuizType==='multipleChoice'){
        document.getElementById('optionsContainer').style.display='flex';
        document.getElementById('trueFalseContainer').style.display='none';
        const optionsContainer = document.getElementById('optionsContainer');
        optionsContainer.innerHTML='';
        qData.options.forEach((opt,index)=>{
            const div=document.createElement('div');
            div.className='option';
            div.textContent=opt;
            div.onclick=()=>checkAnswer(index);
            optionsContainer.appendChild(div);
        });
    }else{
        document.getElementById('optionsContainer').style.display='none';
        document.getElementById('trueFalseContainer').style.display='flex';
    }

    document.getElementById('feedback').style.display='none';
    document.getElementById('nextButton').style.display='none';
}

function checkAnswer(selectedIndex){
    const qData = quizData[currentQuizType][currentQuestionIndex];
    const isCorrect = selectedIndex===qData.answer;
    showFeedback(isCorrect, qData.options[qData.answer]);
    if(isCorrect) score++;
}

function checkTrueFalse(userAnswer){
    const qData = quizData[currentQuizType][currentQuestionIndex];
    const isCorrect = userAnswer===qData.answer;
    showFeedback(isCorrect, qData.answer?"Σωστό":"Λάθος");
    if(isCorrect) score++;
}

function showFeedback(isCorrect, correctAnswer){
    const feedback=document.getElementById('feedback');
    feedback.style.display='block';
    feedback.innerHTML=isCorrect?'<span style="color:green;font-weight:bold;">Σωστή απάντηση!</span>'
        :`<span style="color:red;font-weight:bold;">Λανθασμένη απάντηση.</span><br><span style="color:#3399ff;font-weight:bold;">Η σωστή απάντηση είναι: ${correctAnswer}</span>`;
    feedback.className='feedback '+(isCorrect?'correct':'incorrect');
    document.getElementById('nextButton').style.display='block';
}

function nextQuestion(){
    currentQuestionIndex++;
    if(currentQuestionIndex<quizData[currentQuizType].length) showQuestion();
    else showResults();
}

function showResults(){
    document.getElementById('questionContainer').style.display='none';
    document.getElementById('scoreContainer').style.display='block';

    const percentage = (score/quizData[currentQuizType].length)*100;
    document.getElementById('score').textContent = `${score}/${quizData[currentQuizType].length}`;
    document.getElementById('percentage').textContent = `Ποσοστό επιτυχίας: ${percentage.toFixed(2)}%`;

    const messageDiv=document.getElementById('studentMessage');
    let message='';
    if(percentage<50) message=`${studentName}, δεν έχεις μελετήσει αρκετά.`;
    else if(percentage<=70) message=`${studentName}, καλά τα πήγες αλλά μπορείς καλύτερα.`;
    else message=`${studentName}, πολύ καλά μπράβο!`;

    messageDiv.textContent = message;
    messageDiv.className='student-message show';
}

function goHome(){
    document.getElementById('menuOptions').style.display='flex';
    document.getElementById('scoreContainer').style.display='none';
}
