const home = document.getElementById("home")
home.classList.add('active');



const cards = document.querySelectorAll(".card");

cards.forEach(wrap => {
  const arrow = wrap.querySelector(".arrowImg");
  
  wrap.addEventListener("mouseenter", () => {
    arrow.style.visibility = "visible";
  });
  
  wrap.addEventListener("mouseleave", () => {
    arrow.style.visibility = "hidden";
  });
});






// ================= SCROLLING ==================


const viewport = document.querySelector(".viewport");

document.querySelectorAll(".scroll-btns a").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault(); // ye line hona zaroori hai

    const targetId = btn.getAttribute("data-target");
    const target = document.getElementById(targetId);

    viewport.scrollTo({
      left: target.offsetLeft,
      behavior: "smooth"
    });
  });
});


// =============== MY SERVICES ===============

// let active=true

// const drop=document.getElementById("drop")
// const dropAngle=document.getElementById("dropAngle")

// drop.addEventListener("click" , ()=>{
//   if (active == true){
//     drop.style.height="270px"
//     active=false
//     dropAngle.style.transform = "rotate(180deg)";
//   }
//   else if(active == false){
//     drop.style.height="60px"
//     active=true
//     dropAngle.style.transform = "rotate(360deg)";
//   }
// })






const drops = document.querySelectorAll(".drop");

drops.forEach((drop) => {
  drop.dataset.active = "true"; // "true" = closed, "false" = open

  const dropAngle = drop.querySelector(".dropAngle");

  drop.addEventListener("click", () => {
    const isActive = drop.dataset.active === "true";

    // Pehle sab drops ko close kar do
    drops.forEach((otherDrop) => {
      otherDrop.style.height = "60px";
      otherDrop.dataset.active = "true";
      otherDrop.querySelector(".dropAngle").style.transform = "rotate(360deg)";
    });

    // Agar ye drop pehle band tha, to isko open kar do
    if (isActive) {
      drop.style.height = "270px";
      drop.dataset.active = "false";
      dropAngle.style.transform = "rotate(180deg)";
    }
  });
});



// ===================== send message ======================

const send=document.getElementById("send")
const name=document.getElementById("name")
const email=document.getElementById("email")
const message=document.getElementById("message")
const success=document.getElementById("success")


send.addEventListener("click" , ()=>{
  if (name.value == ""  ){
    name.style.boxShadow = "0 0 5px 2px red"
  }
  if (email.value == ""  ){
    email.style.boxShadow = "0 0 5px 2px red"
  }
  if (message.value == ""  ){
    message.style.boxShadow = "0 0 5px 2px red"
  }
  else if (name.value !== "" && email.value !== "" && message.value !== ""){
    name.value = ""
    email.value = ""
    message.value = ""
    success.style.visibility="visible"
     setTimeout(() => {
    success.style.display = "none";
  }, 3000);
  }
 
})

name.addEventListener("input" , ()=>{
  name.style.boxShadow = ""
})

email.addEventListener("input" , ()=>{
  email.style.boxShadow = ""
})

message.addEventListener("input" , ()=>{
  message.style.boxShadow = ""
})