let gameSeq = [];
let userSeq = [];
let scores=[];
let largest = 0;
let level = 0;
let started = false;
let colors = ["blue","yellow","pink","green"];
let h3 = document.querySelector("h3");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Started");
        started = true;
        levelUp();
    }
});
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function levelUp(){
    userSeq=[];
    level++;
    h3.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random()*colors.length);
    let randColor = colors[randIdx];
    gameSeq.push(randColor);
    let randBtn = document.querySelector(`.${randColor}`);
    btnFlash(randBtn);
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}
function checkAns(idx){
    if(gameSeq[idx]===userSeq[idx]){
        if(userSeq.length== gameSeq.length)
            setTimeout(levelUp,500);
    }
    else{
        h3.innerHTML = `Game Over! Your score is <b>${level}</b><br>Press any key to restart the game.`;
        document.querySelector("body").style.backgroundColor = "red";
        scores.push(level);
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },200)
        for(let i = 0;i<scores.length;i++){
        if(largest<scores[i]){
            largest = scores[i];
         }
        }
        h3.innerHTML = `Game Over! Your score is <b>${level}</b><br>Press any key to restart the game.<br>Highest score till now is ${largest}`;
        reset();
    }
}
function reset(){
    started = false;
    level = 0;
    gameSeq=[];
    userSeq=[];
    
}
function btnPress(){
    btn = this;
    let color = btn.getAttribute("id");
    userSeq.push(color);
    userFlash(btn);
    checkAns(userSeq.length-1);
}
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}