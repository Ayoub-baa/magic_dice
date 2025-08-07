

var randomnumber1 = Math.floor(Math.random()*6)+1
var src1= "images/dice"+randomnumber1+".png"
document.getElementById("pl1").setAttribute("src",src1)
var randomnumber2 = Math.floor(Math.random()*6)+1
var src2= "images/dice"+randomnumber2+".png"
if (randomnumber1>randomnumber2){
    document.querySelector("h1").innerText="player1 won"
}else if(randomnumber1<randomnumber2){
    document.querySelector("h1").innerText="player2 won"

}else{
    document.querySelector("h1").innerText="draw"
}
document.getElementById("pl2").setAttribute("src",src2)
