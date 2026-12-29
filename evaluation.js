function calculateScore(answerDifference){
    for(let i=0;i<nrThinkers;i++){
        thinkers[i].score+=answerDifference*quizQuestions[currentQuestion].mltply[i];
    }
}

function bestCategory(){
    const b = [];
    const categories = ["Fundament", "Analyse", "Taktik", "Vision"];
    for(let i=0;i<4;i++){
        let s = -Infinity;
        let k=[];
        for(let j=0;j<nrThinkers;j++){
            if(thinkers[j].category===categories[i]){
                if(thinkers[j].score>s){
                    k=[];
                    k[k.length]=j;
                    s=thinkers[j].score;
                }
                else if(thinkers[j].score===s){
                    k[k.length]=j;
                }
            }
            
        
            if(k.length>1){
                k[0]=k[Math.floor(Math.random()*(k.length))];
            }
            b[i]=thinkers[k[0]];
        }
    }
    return b;
}