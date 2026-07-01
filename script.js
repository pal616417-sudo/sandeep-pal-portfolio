

/* ===========================
   TYPING EFFECT
=========================== */

new Typed(".typing", {

    strings: [

        "Digital Marketing Expert",

        "Google Ads Specialist",

        "Meta Ads Expert",

        "WordPress Developer"

    ],

    typeSpeed: 80,

    backSpeed: 50,

    backDelay: 1500,

    loop: true

});


/* ===========================
   SCROLL PROGRESS
=========================== */

window.addEventListener("scroll", () => {

    let scrollTop = document.documentElement.scrollTop;

    let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let percent = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width = percent + "%";

});


/* ===========================
   BACK TO TOP
=========================== */
const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

topBtn.style.display=window.pageYOffset>300?"flex":"none";

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/* ===========================
   ACTIVE NAV LINK
=========================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ===========================
   COUNTER ANIMATION
=========================== */

const counters = document.querySelectorAll(".counter-box h2");

const speed = 80;

counters.forEach(counter => {

    const update = () => {

        const target = parseInt(counter.innerText);

        let count = +counter.getAttribute("data-count") || 0;

        const increment = Math.ceil(target / speed);

        if (count < target) {

            count += increment;

            counter.innerText = count;

            counter.setAttribute("data-count", count);

            setTimeout(update, 25);

        } else {

            counter.innerText = target + (counter.innerText.includes("%") ? "%" : "");

        }

    };

    update();

});


/* ===========================
   FADE IN ON SCROLL
=========================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll(".service-card,.timeline-item,.skill-box,.hire-card,.info-box").forEach((el) => {

    observer.observe(el);

});

/* ===========================
   WHATSAPP CONTACT FORM
=========================== */

function sendWhatsApp() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all required fields.");
        return;
    }

    const text =
`*New Inquiry*%0A%0A
Name: ${name}%0A
Email: ${email}%0A
Subject: ${subject}%0A
Message:%0A${message}`;

    const phone = "919311610461";

    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");

}

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", function(){

    nav.classList.toggle("active");

    this.querySelector("i").classList.toggle("fa-bars");
    this.querySelector("i").classList.toggle("fa-times");

});

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    });

});s