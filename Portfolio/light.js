function toggleMenu(){ 
    document.getElementById("navbar").classList.toggle("active");
}


console.log('sarvesh')

const boxes = document.querySelectorAll('#dom');
window.addEventListener('scroll',showBoxes);

function showBoxes() {
    const triggerBottom = window.innerHeight * 0.72;


    boxes.forEach(dom => {
        const boxTop = dom.getBoundingClientRect().top;
        if(boxTop < triggerBottom){
            dom.classList.add('show');
        }
    })
}

showBoxes();

const box = document.getElementById("box");
const circle = document.getElementById("circle");
const body = document.querySelector("body");

let moved = false;

box.addEventListener("click" , () =>{
   if(moved){
    circle.style.transform = "translateX(0px)";
    circle.style.backgroundColor = "#ffffff81";
    box.style.background = "linear-gradient(180deg,#ccc,#ffffff81)";
    body.style.background = "linear-gradient(#E0E0E0,#c7e0ff,#c8f7dc,#f7f9fc)";

    moved = false;
   } else{
     circle.style.transform = "translateX(2.5em)";
       circle.style.backgroundColor = "rgb(254, 185, 45)";
       box.style.background = "#666"
       body.style.background =  "#333";
     moved = true;
   }
   
});