const csvShort = "./data/denkermatrix_short.csv";
const csvMiddle = "./data/denkermatrix_middle.csv";
const csvLong = "./data/denkermatrix_long.csv";
const csvFull = "./data/denkermatrix_all.csv";
let nrThinkers;
let nrQuestions;
let thinkers = [];
let questions = [];

function parseCSVLine(line) {
    const columns = [];
    let currentField = "";
    let insideQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (char === '"') {
            if (insideQuotes && line[i + 1] === '"') {
                currentField += '"';
                i++;
            } else {
                insideQuotes = !insideQuotes;
            }
        }
        else if (char === ";" && !insideQuotes) {
            columns.push(currentField);
            currentField = "";
        }
        else {
            currentField += char;
        }
    }

    columns.push(currentField);

    return columns;
};

function loadNr(responses){
    const nr = parseCSVLine(responses);
    nrThinkers=Number(nr[1]);
    nrQuestions=Number(nr[3]);
}

function loadThinker(image,epoche,school,category,name){
    let names = parseCSVLine(name);
    let images = parseCSVLine(image);
    let epoches = parseCSVLine(epoche);
    let schools = parseCSVLine(school);
    let categories = parseCSVLine(category);

    for(let i=0; i<nrThinkers;i++){
        thinkers[i]={
            name:names[i+1],
            image:images[i+1],
            epoche:epoches[i+1],
            school:schools[i+1],
            category:categories[i+1],
            score:0
        };
    }
}

function loadQuestion(lines){
    for (let i=0; i<nrQuestions;i++){
        const question = parseCSVLine(lines[i+9]);
        questions[i]={
            txt:question[0],
            mltply:[]
        };
        for(let j=0; j<nrThinkers;j++){
            questions[i].mltply[j]=Number(question[j+1].replace(",","."));
        }
    }
}

async function loadCSV(version){
    let path;
    if(version==="short"){
        path = csvShort;
    }else if(version==="middle"){
        path = csvMiddle;
    }else if(version==="long"){
        path = csvLong;
    }else if(version==="full"){
        path = csvFull;
    }else{
        throw new Error(`Unbekannte Quizversion: ${version}`);
    }
    const response = await fetch(path);
    if(!response.ok) {
    throw new Error(`CSV konnte nicht geladen werden: ${response.status}`);
    }
    else{
        thinkers = [];
        questions = [];
        const csvText = await response.text();
        const lines =csvText.trim().split(/\r?\n/);
        loadNr(lines[1]);
        loadThinker(lines[4],lines[5],lines[6],lines[7],lines[8]);
        loadQuestion(lines);
    }
}
