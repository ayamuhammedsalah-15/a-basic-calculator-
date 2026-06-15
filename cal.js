let num1El=document.getElementById("num1-el")
let num2El=document.getElementById("num2-el")
let resultEl=document.getElementById("result-el")
let num1=5
let num2=6

num1El.innerText = num1
num2El.innerText = num2
function add() {
    resultEl.innerText=num1+num2
    
}

function sub() {
    resultEl.innerText=num1-num2
}

function mul() {
    resultEl.innerText=num1*num2
}

function div() {
    resultEl.innerText=num1/num2
}