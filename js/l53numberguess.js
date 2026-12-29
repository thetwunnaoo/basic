// UI 
const minnum = document.querySelector('.minnumber'),
      maxnum = document.querySelector('.maxnumber'),
      getgameform = document.getElementById('gameform'),
      getinput = document.querySelector('#guessnumber'),
      getbtn = document.querySelector('#btn'),
      message1 = document.querySelector('.message1'),
      message2 = document.querySelector('.message2');


const min = 1,
      max = 10,
      winningnum = randonnum(min,max);

let gameleft = 3;

minnum.textContent = min;
maxnum.innerText = max;

getbtn.addEventListener('click',function(e){

    // console.log('i am working');
    // console.log(getinput.value);
    // console.log(typeof getinput.value); // string

    // let guess = Number(getinput.value);
    // let guess = +getinput.value;
    let guess = parseInt(getinput.value);

    // console.log(guess);
    // console.log(typeof guess);

    if(guess < min || guess > 10 || isNaN(guess)){
        // console.log(`Please enter a number between ${min} to ${max}`);
        // message2.innerText = `Please enter a number between ${min} to ${max}`;
        setmessage2(`Please enter a number between ${min} to ${max}`,'orange');
    }


    if(guess === winningnum){
        // Gameover Won
        // console.log('You Won');

        // disabled getinput 
        // getinput.disabled = true;

        // getinput border colot to green 
        // getinput.style.borderColor = 'green';

        // message1 alert 
            // gameover, color green
        // message1.textContent = `${winningnum} is correct!. You Won.`;
        // message1.style.color = 'green';
        // setmessage1(`${winningnum} is correct!. You Won.`,'green')

        // play again 
        // getbtn.value = 'Play Again';

        gameover(true,`${winningnum} is correct!. You Won.`)

    }else{

        // gameleft--; // 2 1 0
        gameleft -= 1; // 2 1 0 

        // console.log(gameleft);

        if(gameleft === 0){
            // Gameover Lose 

            // disabled getinput 
            // getinput.disabled = true;

            // getinput border color to red 
            // getinput.style.borderColor = 'red';

            // message1 alert 
                // gameover, red color
            // message1.textContent = `Game Over, You Lose. The Correct number is ${winningnum}.`;
            // message1.style.color = 'red';
            // setmessage1(`Game Over, You Lose. The Correct number is ${winningnum}.`,'red');
                
            // play again 
            // getbtn.value = 'Play Again';

            gameover(false,`Game Over, You Lose. The Correct number is ${winningnum}.`)

        }else{
            // Continue Game 

            // getinput border color to red 
            getinput.style.borderColor = 'red';

            // message1 alert 
                // not correct, left 
            // message1.textContent = `${guess} is not correct!, ${gameleft} guess left. `; 
            // message1.style.color = 'steelblue';  
            setmessage1(`${guess} is not correct!, ${gameleft} guess left. `,'steelblue');

            // clear getinput old value 
            getinput.value = '';

            // getinput auto focus 
            getinput.focus();
        }
    }

    e.preventDefault();
});


function setmessage1(msg,color){
    message1.textContent = msg;
    message1.style.color = color;
}

function setmessage2(msg,color){
    message2.textContent = msg;
    message2.style.color = color;

    // 1s = 1000ms 
    setTimeout(function(){
        message2.textContent = '';
    },2000);
}


function gameover(won,msg){
    
    // let color = won === true ? 'green' : 'red';

    let color;
    won === true ? color='green' : color='red';

    // disabled getinput 
        getinput.disabled = true;

        // getinput border colot to green 
        getinput.style.borderColor = color;

        // message1 alert 
            // gameover, color 
        setmessage1(msg,color)

        // play again 
        getbtn.value = 'Play Again';


        // add class 
        // getbtn.className = 'btn reload';
        // getbtn.className += ' reload';

        getbtn.classList.add('reload');

}


// click = mouseup
getgameform.addEventListener('mousedown',function(e){

    if(e.target.classList.contains("reload")){
        // console.log('hi');
        window.location.reload(); // reload page 
    }

});


function randonnum(min,max){

    let getrdm = Math.round(Math.random()*(max-min)+1);
    return getrdm;
}

// console.log(randonnum(1,10));
console.log(winningnum);

