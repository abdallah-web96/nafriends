/*==========================================
        LOADER
==========================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1800);

});

/*==========================================
        SCROLL PROGRESS BAR
==========================================*/

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar").style.width =
        progress + "%";

});

/*==========================================
        BACK TO TOP BUTTON
==========================================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*==========================================
        MOBILE MENU
==========================================*/

const menuBtn = document.querySelector(".menu-btn");

const navMenu = document.querySelector("nav ul");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});

/*==========================================
        CLOSE MENU AFTER CLICK
==========================================*/

document.querySelectorAll("nav ul a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});

/*==========================================
        SCROLL REVEAL
==========================================*/

const revealItems = document.querySelectorAll(
    ".glass, .timeline-card, .gallery-item, .card"
);

const revealObserver = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-up");

        }

    });

},

{

    threshold: 0.2

}

);

revealItems.forEach(item => {

    revealObserver.observe(item);

});

/*==========================================
        HERO FLOAT EFFECT
==========================================*/

document.querySelectorAll(".floating-icons span")
.forEach((icon, index) => {

    icon.style.animationDelay =
        `${index * 0.8}s`;

});

/*==========================================
        BUTTON RIPPLE EFFECT
==========================================*/

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function(e){

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        ripple.style.left =
            e.offsetX + "px";

        ripple.style.top =
            e.offsetY + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});
/*==========================================
        FRIENDSHIP QUOTES
==========================================*/

const quotes = [

"A true friend is one soul living in two hearts. 💜",

"Friendship isn't about who you've known the longest; it's about who never left your side. ✨",

"Every memory with a true friend becomes a treasure. 🌸",

"Friends make ordinary moments extraordinary. 🦋",

"Life is more beautiful with a friend like you. 💖"

];

const quoteElement = document.getElementById("quote");

let currentQuote = 0;

function changeQuote() {

    if (!quoteElement) return;

    quoteElement.style.opacity = "0";

    setTimeout(() => {

        currentQuote = (currentQuote + 1) % quotes.length;

        quoteElement.textContent = quotes[currentQuote];

        quoteElement.style.opacity = "1";

    }, 400);

}

setInterval(changeQuote, 5000);

/*==========================================
        MUSIC BUTTON
==========================================*/

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

if (musicBtn && bgMusic) {

    let playing = false;

    musicBtn.addEventListener("click", () => {

        if (!playing) {

            bgMusic.play();

            musicBtn.innerHTML =
            '<i class="fa-solid fa-pause"></i>';

            playing = true;

        } else {

            bgMusic.pause();

            musicBtn.innerHTML =
            '<i class="fa-solid fa-music"></i>';

            playing = false;

        }

    });

}

/*==========================================
        PARALLAX EFFECT
==========================================*/

window.addEventListener("mousemove", (e) => {

    document.querySelectorAll(".blur-circle")
    .forEach((circle, index) => {

        const speed = (index + 1) * 0.01;

        const x = (window.innerWidth / 2 - e.clientX) * speed;

        const y = (window.innerHeight / 2 - e.clientY) * speed;

        circle.style.transform =
            `translate(${x}px, ${y}px)`;

    });

});

/*==========================================
        TYPING EFFECT
==========================================*/

const heading = document.querySelector(".hero h1");

if (heading) {

    heading.style.animation =
        "fadeUp 1.2s ease";

}

/*==========================================
        CURRENT YEAR
==========================================*/

const footerYear = document.querySelector("footer p:last-child");

if (footerYear) {

    footerYear.innerHTML =
    `© ${new Date().getFullYear()} All Rights Reserved`;

}

/*==========================================
        END
==========================================*/

console.log("💜 Friendship Website Loaded Successfully");