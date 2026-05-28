// ================= MOBILE MENU =================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ================= BUTTON ALERT =================

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        if(button.innerText !== "Learn More"){
            alert("Thank you for showing interest in She Can Foundation!");
        }

    });

});

// ================= SCROLL ANIMATION =================

const fadeElements = document.querySelectorAll(".fade-up");

window.addEventListener("scroll", () => {

    fadeElements.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;

        if(elementTop < window.innerHeight - 100){
            element.classList.add("show");
        }

    });

});

