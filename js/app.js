let player = document.getElementById("player");
let winlose = document.getElementById("winorlose");
let dis1 = document.getElementById("dis1");
let dis2 = document.getElementById("dis2");
let score1 = document.getElementById("score1");
let score11 = document.getElementById("score2");
let restart = document.getElementById("reset");

// Variable assign
let turn = "first"
var fout = 0
var sout = 0

let rot1 = 1000;
let rot2  = 1000;

dis1.addEventListener("click",()=>{

    if(turn === "first"){

        let randomnum = Math.floor(Math.random()*6+1)
        console.log(randomnum)

        if(fout >=60 || sout >=60){
            alert("Match is win and Restart your match")
        }
        else{

            dis1.style.rotate= `${rot1}deg`
            dis1.style.backgroundColor = "white"
            dis1.style.border = "2px solid white"
            rot1 = rot1 +1000

        if(randomnum == 1){
            dis1.innerHTML= "|"
            turn = "second"
            document.getElementById("dis1").disabled = true;
            document.getElementById("dis2").disabled= false;
            dis2.style.border = "3px solid green" 
        }
        else if(randomnum === 2){
            dis1.innerHTML= "||"
            turn = "second"
            document.getElementById("dis1").disabled = true;
            document.getElementById("dis2").disabled= false; 
            dis2.style.border = "3px solid green"
           
        }
        else if(randomnum === 3){
            dis1.innerHTML= "|||"
            turn = "second"
            document.getElementById("dis1").disabled = true;
            document.getElementById("dis2").disabled= false;
            dis2.style.border = "3px solid green"
            
        }
        else if(randomnum === 4){
            dis1.innerHTML= "||||"
            turn = "second"
            document.getElementById("dis1").disabled = true;
            document.getElementById("dis2").disabled= false;    
            dis2.style.border = "3px solid green"
        }
        else if(randomnum === 5){
            dis1.innerHTML= "|||||"
            turn = "second"
            document.getElementById("dis1").disabled = true;
            document.getElementById("dis2").disabled= false;    
            dis2.style.border = "3px solid green"
           
        }
        else if(randomnum === 6){
            dis1.innerHTML= "||||||"
            turn = "first"
            document.getElementById("dis1").disabled = false;
            document.getElementById("dis2").disabled= true; 
            dis1.style.border = "3px solid green"
            dis2.style.border = "none"
            
        }

        fout = randomnum + fout
        function poo(){
            score1.innerHTML = fout
    
        if(fout<=9){
            score1.innerHTML = "0"+fout
        } 
        if(fout>=60){
            player.innerHTML = "PLAYER 1"
            winlose.innerHTML = "YOU WIN THE MATCH!!!!"
            result.style.visibility = "visible"
        }
        //  dis2.style.border = "3px solid green"
        }
        setTimeout(poo,1500)

   }   


    }
})

dis2.addEventListener("click",()=>{
    
    if(turn == "second"){

        let randomnum = Math.floor(Math.random()*6+1)
        console.log(randomnum)

    if(fout >=60 || sout >=60){
        alert("Match is win and Restart your match")
    }
    else{
        dis2.style.rotate= `${rot2}deg`
        dis2.style.backgroundColor = "white"
        dis2.style.border = "2px solid white"
        rot2 = rot2 +1000

        if(randomnum == 1){
            dis2.innerHTML= "|"
            turn = "first"
            document.getElementById("dis2").disabled = true;
            document.getElementById("dis1").disabled= false;
            dis1.style.border = "3px solid green"
        }
        else if(randomnum === 2){
            dis2.innerHTML= "||"
            turn = "first"
            document.getElementById("dis2").disabled = true;
            document.getElementById("dis1").disabled= false;
            dis1.style.border = "3px solid green"
        }
        else if(randomnum === 3){
            dis2.innerHTML= "|||"
            turn = "first"
            document.getElementById("dis2").disabled = true;
            document.getElementById("dis1").disabled= false;
            dis1.style.border = "3px solid green"
            
        }
        else if(randomnum === 4){
            dis2.innerHTML= "||||"
            turn = "first"
            document.getElementById("dis2").disabled = true;
            document.getElementById("dis1").disabled= false;
            dis1.style.border = "3px solid green"
            
        }
        else if(randomnum === 5){
            dis2.innerHTML= "|||||"
            turn = "first"
            document.getElementById("dis2").disabled = true;
            document.getElementById("dis1").disabled= false;
            dis1.style.border = "3px solid green"
        
        }
        else if(randomnum === 6){
            dis2.innerHTML= "||||||"
            turn = "second"
            document.getElementById("dis2").disabled = false;
            document.getElementById("dis1").disabled= true;
            dis2.style.border = "3px solid green"
            dis1.style.border = "none"
           
        }

            sout = randomnum + sout

        function po(){
            score11.innerHTML = sout

            if(sout<=9){
                score11.innerHTML = "0"+sout
            }
            if(sout>=60){
                player.innerHTML = "PLAYER 2"
                winlose.innerHTML = "YOU WIN THE MATCH!!!!"
                result.style.visibility = "visible"
            }
            // dis1.style.border = "3px solid green"
        }
        setTimeout(po,1500) 
        
    }  

}
});

restart.addEventListener("click",()=>{
    score1.innerHTML = "00"
    score11.innerHTML = "00"
    player.innerHTML = ""
    winlose.innerHTML = ""
    dis1.innerHTML= ""
    dis2.innerHTML= ""
    dis1.style.backgroundColor = ""
    dis2.style.backgroundColor = ""
    fout = 0
    sout = 0
    dis1.style.border = "3px solid green"
    dis2.style.border = "none"
    turn = "first"
})