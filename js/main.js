
// Math - random
var randomNumber = Math.round(Math.random()*100)  

// select button and event
// input user number
var button = document.getElementById('btn');
var number = document.getElementById('inputnumber');
var messageText = document.getElementById('message')

function checkNumber(){
    var inputNumber = number.nodeValue;
    if(inputNumber <= 0 )
    
    if(inputNumber > randomNumber){
        messageText.innerHTML='number is too high'
    }
    else if(inputNumber < randomNumber){
        messageText.innerHTML='number is too low'
    }
    else if(inputNumber == randomNumber){
        messageText.innerHTML='congratulation you win!'
    }

    number.value='';
}

button.addEventListener('click' , checkNumber)





