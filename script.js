// EDIT THESE TWO
let HER_NAME="VAICHUU 💕";
let LOVE_MESSAGE="Thank you for saying yes 🥺❤️ You just made my world a little brighter ✨";

// cinematic typing
let text="For "+HER_NAME+" 💖";
let i=0;
function type(){
 if(i<text.length){
  document.getElementById("name").innerHTML+=text.charAt(i);
  i++;
  setTimeout(type,80);
 }
}
setTimeout(type,4000);

// falling hearts + roses
setInterval(()=>{
 let f=document.createElement("div");
 f.className="float";
 f.innerHTML=Math.random()>0.5?"💖":"🌹";
 f.style.left=Math.random()*100+"vw";
 f.style.fontSize=(15+Math.random()*25)+"px";
 document.body.appendChild(f);
 setTimeout(()=>f.remove(),9000);
},300);

// sparkle cursor trail
document.addEventListener("mousemove",(e)=>{
 let c=document.createElement("div");
 c.className="cursor";
 c.innerHTML="✨";
 c.style.left=e.pageX+"px";
 c.style.top=e.pageY+"px";
 document.body.appendChild(c);
 setTimeout(()=>c.remove(),500);
});

// YES click cinematic
function yesClick(){
 document.getElementById("result").innerText="💍 She Said YES! 💖";
 document.getElementById("message").innerText=LOVE_MESSAGE;
 showPopup();
 startTimer();

 for(let i=0;i<70;i++){
  let boom=document.createElement("div");
  boom.className="explode";
  boom.innerHTML="❤️";
  boom.style.left=Math.random()*100+"vw";
  boom.style.top=Math.random()*100+"vh";
  document.body.appendChild(boom);
  setTimeout(()=>boom.remove(),1200);
 }
}

function noClick(){
 document.getElementById("result").innerText="Maybe destiny says YES 😌💖";
}


// popup love letter
function showPopup(){

 let pop = document.getElementById("popup");

 if(!pop){
   console.log("Popup element missing!");
   return;
 }

 pop.innerText = "💌 Yay! ❤️ Happy Valentines Day! You just made my day extra special 😊";

 pop.style.display = "block";

 setTimeout(function(){
   pop.style.display = "none";
 },4500);
}


// love timer
function startTimer(){
 let sec=0;
 setInterval(()=>{
  sec++;
  document.getElementById("timer").innerText=
  "Our love story started "+sec+" seconds ago 💕";
 },1000);
}
