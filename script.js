/* ===========================================
   Typing Animation
=========================================== */

const typingText = [
    "Python Developer",
    "DevOps Learner",
    "Frontend Enthusiast",
    "AWS Cloud Learner"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.querySelector(".typing");

function typeEffect() {

    if (!typingElement) return;

    const currentText = typingText[textIndex];

    if (!isDeleting) {
        typingElement.textContent =
            currentText.substring(0, charIndex++);

        if (charIndex > currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {

        typingElement.textContent =
            currentText.substring(0, charIndex--);

        if (charIndex < 0) {
            isDeleting = false;
            textIndex++;

            if (textIndex >= typingText.length)
                textIndex = 0;
        }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();


/* ===========================================
   Dark Mode
=========================================== */

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.classList.remove("fa-moon");
        themeBtn.classList.add("fa-sun");

    } else {

        themeBtn.classList.remove("fa-sun");
        themeBtn.classList.add("fa-moon");

    }

});


/* ===========================================
   Smooth Scroll
=========================================== */

document.querySelectorAll("nav a").forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(
            this.getAttribute("href")
        ).scrollIntoView({

            behavior:"smooth"

        });

    });

});


/* ===========================================
   Reveal Animation
=========================================== */

const cards = document.querySelectorAll(
".card,.project-card,.timeline-box,.skill"
);

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0px)";

        }

    });

},{threshold:.2});

cards.forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(50px)";
    card.style.transition=".8s";

    observer.observe(card);

});


/* ===========================================
   Skill Bar Animation
=========================================== */

const bars = document.querySelectorAll(".progress div");

const skillObserver = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

let width = entry.target.style.width;

entry.target.style.width = "0";

setTimeout(()=>{

entry.target.style.width = width;

},300);

}

});

},{threshold:.5});

bars.forEach(bar=>{

skillObserver.observe(bar);

});


/* ===========================================
   Active Menu
=========================================== */

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-100;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


/* ===========================================
   Back To Top Button
=========================================== */

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.bottom="30px";
topBtn.style.right="30px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.border="none";
topBtn.style.borderRadius="50%";
topBtn.style.background="#2563eb";
topBtn.style.color="#fff";
topBtn.style.fontSize="20px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.boxShadow="0 5px 15px rgba(0,0,0,.3)";

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


console.log("Portfolio Loaded Successfully!");