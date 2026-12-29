/* quiz funktion
*/
let selectedVersion = null;
let savedVersion =null;
let currentQuestion =0;
let answers = [];
let quizQuestions = [];

const questionText = document.querySelector("#question-text");
const questionCounter = document.querySelector("#question-counter");
const progress = document.querySelector("#quiz-progress");


function mixQuestions(questions){
    quizQuestions=[...questions];
    for(let i= questions.length-1;i>0;i--){
        const j = Math.floor(Math.random()*(i+1))
        let a = quizQuestions[i];
        quizQuestions[i]=quizQuestions[j];
        quizQuestions[j]=a;
    }
}
function showQuestion(i){
    currentQuestion=i;
    questionText.textContent=quizQuestions[currentQuestion].txt;
    questionCounter.textContent=(`Frage ${currentQuestion+1} von ${quizQuestions.length}`);
    progress.value=currentQuestion;
    if(answers[i]===null||answers[i]===undefined){
        slider.value=0;
    }
    else{
        slider.value=answers[i]
    }

};
/* Beakground
*/
const grid = document.querySelector(".background-grid")
    const rows = 8;
    const columns = 11;

    for(let row = 0;row<rows; row++){
        for(let col = 0; col < columns; col++){
            const symbol = document.createElement("div");
            if((row+col)%2===0){
                const img = document.createElement("img");
                if ((row+col)%12===0){
                    img.src = "images/Antifa_(black_only).svg";
 
                }
                else if((row+col)%12===2){
                    img.src = "images/Red_star.svg";
                }
                else if((row+col)%12===4){
                    img.src = "images/Anarchism_symbol.svg";
                }
                else if((row+col)%12===6){
                    img.src = "images/Feminism_symbol.svg";
                }
                else if((row+col)%12===8){
                    img.src = "images/Anarchist_black_cat.svg";
                }
                else if((row+col)%12===10){
                    img.src = "images/hammer_und_sichel.svg";
                }
                symbol.classList.add("symbol");
                symbol.appendChild(img);
            }
            grid.appendChild(symbol);

        }
    }

/* Karten
*/
const startScreen = document.querySelector("#start-screen");

const quizScreen = document.querySelector("#quiz-screen");

const resultScreen = document.querySelector("#result-screen");

/* startpage
*/

const shortButton = document.querySelector("#short")
const middleButton = document.querySelector("#middle")
const longButton = document.querySelector("#long")
const fullButton = document.querySelector("#full")

const fundamentName = document.querySelector("#fundament-name");
const fundamentPortrait = document.createElement("img");
const analyseName = document.querySelector("#analyse-name");
const analysePortrait = document.createElement("img");
const taktikName = document.querySelector("#taktik-name");
const taktikPortrait = document.createElement("img");
const visionName = document.querySelector("#vision-name");
const visionPortrait = document.createElement("img");

function questionLibrary(version){
    return questions;
}

async function startQuiz(version){
    startScreen.hidden = true;
        quizScreen.hidden = false;
        selectedVersion = version;

        if (selectedVersion!=savedVersion){            
            answers=[];
            try {
                await loadCSV(version);
            } catch (error) {
                console.error("Quiz konnte nicht geladen werden:", error);

                quizScreen.hidden = true;
                startScreen.hidden = false;

                alert("Die Fragen konnten nicht geladen werden.");
                return;
            }
            mixQuestions(questionLibrary(version));
            progress.max=quizQuestions.length;
            currentQuestion=0;
            /*loadQuestions("long")*/
            showQuestion(currentQuestion);
            savedVersion=version;
        }
        else{
            showQuestion(currentQuestion);
        }
}

function quizResult(){
    quizScreen.hidden =true;
    resultScreen.hidden=false;
    let a = bestCategory();
    fundamentPortrait.src = a[0].image;
    fundamentPortrait.alt = `Porträt von ${a[0].name}`;
    fundamentName.textContent = a[0].name;
    console.log("CSV-Bildpfad:", a[0].image);
console.log("Browser-Bildadresse:", fundamentPortrait.src);
    analysePortrait.src = a[1].image;
    analysePortrait.alt = `Porträt von ${a[1].name}`;
    analyseName.textContent = a[1].name;
    taktikPortrait.src = a[2].image;
    taktikPortrait.alt = `Porträt von ${a[2].name}`;
    taktikName.textContent = a[2].name;
    visionPortrait.src = a[3].image;
    visionPortrait.alt = `Porträt von ${a[3].name}`;
    visionName.textContent = a[3].name;
}

document.querySelector("#fundament").appendChild(fundamentPortrait);
document.querySelector("#analyse").appendChild(analysePortrait);
document.querySelector("#taktik").appendChild(taktikPortrait);
document.querySelector("#vision").appendChild(visionPortrait);

shortButton.addEventListener("click", function() {
    startQuiz("short");
    });
middleButton.addEventListener("click", function() {
        startQuiz("middle");
    });

longButton.addEventListener("click", function() {
    startQuiz("long");
});

fullButton.addEventListener("click", function(){
    startQuiz("full");
})

/* quizpage
*/
const homeButton = document.querySelector("#home-button")

homeButton.addEventListener("click", function() {
        const prevAnswer = answers[currentQuestion] ?? 0;
    calculateScore(Number(slider.value)-prevAnswer);
        answers[currentQuestion]=Number(slider.value);
        startScreen.hidden = false;
        quizScreen.hidden = true;
        selectedVersion = null;
    });

const restartButton = document.querySelector("#restart-button")

restartButton.addEventListener("click", function(){
    answers = [];
    thinkers = [];
    nrThinkers = 0;
    questions = [];
    quizQuestions = [];
    nrQuestions = 0;
    savedVersion = null;
    selectedVersion = null;
    resultScreen.hidden = true;
    startScreen.hidden = false;
})

const slider = document.querySelector("#answer-slider");
const nextQuestion = document.querySelector("#next-question");

nextQuestion.addEventListener("click",function(){
    const prevAnswer = answers[currentQuestion] ?? 0;
    calculateScore(Number(slider.value)-prevAnswer);    
    answers[currentQuestion]=Number(slider.value);
    if(currentQuestion+1<quizQuestions.length){
        showQuestion(currentQuestion+1);
    }
    else {
    quizResult();
    }
});
const previousQuestion = document.querySelector("#previous-question");

previousQuestion.addEventListener("click",function(){
    const prevAnswer = answers[currentQuestion] ?? 0;
    calculateScore(Number(slider.value)-prevAnswer);    
    answers[currentQuestion]=Number(slider.value);
    if(currentQuestion-1>=0){
        showQuestion(currentQuestion-1);
    }
    else{
        showQuestion(currentQuestion);
    }
});
