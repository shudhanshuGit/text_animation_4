const containerEl=document.querySelector(".container");
const careers=["Backend Developer","System Designer","System Architect","DBMS developer","DSA Master with 500+ rating on leet code","AIML Engineer"]

const colors = ["red", "blue", "orange", "purple", "green", "deeppink"];

let careerInd=0;
let charInd=0;
updateText()
function updateText(){

    charInd++;  
    containerEl.innerHTML = `<h1 >I am the Best <span style="color:${colors[careerInd]}">${careers[careerInd].slice(0,charInd)} </span> in 2026 & Senior SDE with 1.5 crore ctc in Google!</h1>`;
    if(charInd===careers[careerInd].length){
        careerInd++;
        charInd=0;
    }
    if(careerInd===careers.length){
        careerInd=0;
    }
    setTimeout(updateText, 400);
}