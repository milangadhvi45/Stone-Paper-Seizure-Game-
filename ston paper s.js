let rock= document.getElementById("rock");
let paper = document.getElementById("paper");
let secizor = document.getElementById("secizor");
let resetbtn = document.getElementById("resetbtn");

const score = {
    wins : 0,
    losses : 0,
    ties : 0
};
updattescoreElemnet();

let isautoplaying = false;
let intervalid;

function autoplay(){
if(!isautoplaying){
intervalid = setInterval(function(){
const playermove = pickcomputermove();
playgame(playermove)
},1000);
isautoplaying = true;
document.querySelector('.autoplay').innerHTML = "stop";
}
else
{
    clearInterval(intervalid);
    isautoplaying = false;
    document.querySelector('.autoplay').innerHTML = "autoplay";
}
}



function playgame(playermove){
    const computermove = pickcomputermove();
   
    let result = '';

    if(playermove === '👊'){
        if(computermove === '👊'){
            result = 'tie'
        }
        else if(computermove === '✋'){
            result ='you loose';
        }
        else if(computermove === '✌️'){
            result ='you win';
        }
    }
    else if(playermove === '✋'){
        if(computermove === '👊'){
            result = 'you win';
        }
        else if(computermove === '✋'){
            result = 'tie';
        }else if(computermove === '✌️'){
            result = 'you loose'
        }
        
    }
    else if(playermove === '✌️'){
        if(computermove === '👊'){
            result = 'you loose';
        }
        else if(computermove === '✋'){
            result = 'you win';
        }else if(computermove === '✌️'){
            result = 'tie'
        }
    }

if(result === 'you win'){
score.wins += 1;
}else if(result === 'you loose'){
    score.losses += 1
}
else if(result === 'tie'){
    score.ties += 1;
}

//localStorage.setItem('score',JSON.stringify(score));
updattescoreElemnet();

document.querySelector('.js-result').innerHTML = result;
document.querySelector('.js-moves').innerHTML = `you ${playermove} - computer ${computermove}`;


 }
 function updattescoreElemnet(){
    document.querySelector('.js-score')
.innerHTML =  `wins: ${score.wins}  losses: ${score.losses} ties : ${score.ties}`
}

    
       function pickcomputermove(){
        let randomnumber = Math.random();

        let computermove = '';

        if(randomnumber >= 0 && randomnumber <= 1/3){
            computermove = '👊';
        }
        else if(randomnumber >= 1/3 && randomnumber <= 2/3){
            computermove = '✋';
        }
        else if(randomnumber >= 2/3 && randomnumber <= 1){
            computermove = '✌️';
        }
        return computermove;
       }   
     
rock.addEventListener('click',function(){
   playgame('👊')
}
);
paper.addEventListener('click',function(){
   playgame('✋');
});

secizor.addEventListener('click',function(){
playgame('✌️');
});

resetbtn.addEventListener('click',function(){
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
//  localStorage.removeItem('score');
  updattescoreElemnet()
})

