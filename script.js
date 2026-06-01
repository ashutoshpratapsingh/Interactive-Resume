// TYPING EFFECT

const roles = [
    "Full Stack Developer",
    "Java Developer",
    "MCA Student",
    "Web Developer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        typingElement.textContent =
        currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
        currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            roleIndex =
            (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect,
    isDeleting ? 50 : 100);
}

typeEffect();


// DARK MODE

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerHTML =
        '<i class="fas fa-sun"></i>';
    }
    else{
        themeBtn.innerHTML =
        '<i class="fas fa-moon"></i>';
    }
});


// SCROLL REVEAL ANIMATION

const reveals =
document.querySelectorAll(".reveal");

function revealSections(){

    reveals.forEach(section => {

        const windowHeight =
        window.innerHeight;

        const revealTop =
        section.getBoundingClientRect().top;

        const revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){

            section.classList.add("active");
        }

    });
}

window.addEventListener(
"scroll",
revealSections
);

revealSections();


// ACTIVE NAVBAR LINK

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop - 150;

        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(
        link.getAttribute("href")
        === "#" + current
        ){
            link.classList.add("active");
        }
    });
});