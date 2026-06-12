// =========================
// WEBSITE LOADED
// =========================

window.addEventListener("load", function(){

console.log("Portfolio Loaded Successfully");

});

// =========================
// STICKY HEADER EFFECT
// =========================

window.addEventListener("scroll", function(){

const header = document.querySelector("header");

if(window.scrollY > 50){

header.classList.add("active");

}

else{

header.classList.remove("active");

}

});

// =========================
// SMOOTH BUTTON EFFECT
// =========================

const buttons = document.querySelectorAll("button");

buttons.forEach(function(btn){

btn.addEventListener("mouseenter", function(){

btn.style.transform = "scale(1.05)";

});

btn.addEventListener("mouseleave", function(){

btn.style.transform = "scale(1)";

});

});

// =========================
// WELCOME MESSAGE
// =========================

setTimeout(function(){

console.log("Welcome To Swayam Baghel Portfolio");

},1000);
// =========================
// TYPING ANIMATION
// =========================

const typingText = document.getElementById("typing-text");

const words = [

"AI & ML Student",

"Python Programmer",

"Machine Learning Enthusiast",

"Web Developer",

"Future AI Engineer"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect(){

if(!typingText){

return;

}

const currentWord = words[wordIndex];

if(!deleting){

typingText.textContent =
currentWord.substring(0,charIndex);

charIndex++;

if(charIndex > currentWord.length){

deleting = true;

setTimeout(typingEffect,1000);

return;

}

}

else{

typingText.textContent =
currentWord.substring(0,charIndex);

charIndex--;

if(charIndex < 0){

deleting = false;

wordIndex++;

if(wordIndex >= words.length){

wordIndex = 0;

}

}

}

setTimeout(typingEffect,100);

}

typingEffect();
// =========================
// ANIMATED COUNTERS
// =========================

const counters = document.querySelectorAll(".counter");

function animateCounters(){

counters.forEach(function(counter){

const target =
parseInt(counter.getAttribute("data-target"));

let count = 0;

const speed = Math.max(1, Math.ceil(target / 50));

function updateCounter(){

if(count < target){

count += speed;

if(count > target){

count = target;

}

counter.textContent = count;

requestAnimationFrame(updateCounter);

}

}

updateCounter();

});

}

window.addEventListener("load", animateCounters);
// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements =
document.querySelectorAll(".reveal");

function revealOnScroll(){

const windowHeight =
window.innerHeight;

revealElements.forEach(function(element){

const top =
element.getBoundingClientRect().top;

const visiblePoint = 120;

if(top < windowHeight - visiblePoint){

element.classList.add("show");

}

});

}

window.addEventListener(
"scroll",
revealOnScroll
);

window.addEventListener(
"load",
revealOnScroll
);
// =========================
// ACTIVE NAVIGATION
// =========================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav ul li a");

window.addEventListener(
"scroll",
function(){

let current = "";

sections.forEach(function(section){

const sectionTop =
section.offsetTop;

const sectionHeight =
section.offsetHeight;

if(
window.pageYOffset >=
sectionTop - 150
){

current = section.getAttribute("id");

}

});

navLinks.forEach(function(link){

link.classList.remove("active");

const href =
link.getAttribute("href");

if(href === "#" + current){

link.classList.add("active");

}

});

});
// =========================
// SCROLL TO TOP BUTTON
// =========================

const topButton =
document.getElementById("topBtn");

window.addEventListener(
"scroll",
function(){

if(window.scrollY > 300){

topButton.style.display =
"block";

}

else{

topButton.style.display =
"none";

}

});

topButton.addEventListener(
"click",
function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

});
// =========================
// DARK / LIGHT THEME SYSTEM
// =========================

const themeBtn =
document.getElementById("themeToggle");

const body =
document.body;

// Load saved theme
if(localStorage.getItem("theme") === "light"){
body.classList.add("light");
}

// Toggle Theme
themeBtn.addEventListener("click", function(){

body.classList.toggle("light");

if(body.classList.contains("light")){
localStorage.setItem("theme","light");
themeBtn.textContent = "🌞";
}
else{
localStorage.setItem("theme","dark");
themeBtn.textContent = "🌙";
}

});

// Set initial icon
if(body.classList.contains("light")){
themeBtn.textContent = "🌞";
}

// =========================
// SMOOTH SCROLL (ENHANCED)
// =========================

document.querySelectorAll("a[href^='#']")
.forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault();

const target =
document.querySelector(this.getAttribute("href"));

if(target){

window.scrollTo({
top: target.offsetTop - 80,
behavior: "smooth"
});

}

});

});

// =========================
// PAGE LOAD ANIMATION
// =========================

window.addEventListener("load", function(){

document.body.style.opacity = "0";

setTimeout(()=>{

document.body.style.transition = "1s";

document.body.style.opacity = "1";

},100);

});

// =========================
// EXTRA CLEAN NAV FIX
// =========================

window.addEventListener("scroll", function(){

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav ul li a");

let current = "";

sections.forEach(sec => {

if(pageYOffset >= sec.offsetTop - 150){

current = sec.id;

}

});

links.forEach(link => {

link.classList.remove("active");

if(link.getAttribute("href") === "#" + current){

link.classList.add("active");

}

});

});
// =========================
// FLOATING PARTICLES SYSTEM
// =========================

function createParticle(){

const particle =
document.createElement("div");

particle.classList.add("particle");

particle.style.left =
Math.random() * window.innerWidth + "px";

particle.style.animationDuration =
(5 + Math.random() * 5) + "s";

document.getElementById("particles")
.appendChild(particle);

// remove after animation
setTimeout(()=>{

particle.remove();

},10000);

}

setInterval(createParticle, 200);
// =========================
// MOUSE GLOW EFFECT
// =========================

const glow =
document.createElement("div");

glow.style.position = "fixed";

glow.style.width = "20px";

glow.style.height = "20px";

glow.style.borderRadius = "50%";

glow.style.background = "#38bdf8";

glow.style.pointerEvents = "none";

glow.style.opacity = "0.5";

glow.style.zIndex = "9999";

document.body.appendChild(glow);

document.addEventListener("mousemove", function(e){

glow.style.left = e.clientX + "px";

glow.style.top = e.clientY + "px";

});
// =========================
// SIMPLE PARALLAX EFFECT
// =========================

window.addEventListener("scroll", function(){

const scrollValue =
window.scrollY;

document.querySelectorAll("section")
.forEach(sec => {

sec.style.transform =
`translateY(${scrollValue * 0.02}px)`;

});

});
// =========================
// SCROLL PROGRESS BAR
// =========================

const progressBar =
document.getElementById("progressBar");

window.addEventListener("scroll", function(){

let scrollTop =
document.documentElement.scrollTop;

let scrollHeight =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

let progress =
(scrollTop / scrollHeight) * 100;

progressBar.style.width =
progress + "%";

});
// =========================
// PROJECT FILTER SYSTEM
// =========================

const filterBtns =
document.querySelectorAll("#projectFilters button");

const projects =
document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {

btn.addEventListener("click", function(){

let filter =
this.getAttribute("data-filter");

projects.forEach(project => {

if(filter === "all"){

project.style.display = "block";

}
else if(project.classList.contains(filter)){

project.style.display = "block";

}
else{

project.style.display = "none";

}

});

});

});