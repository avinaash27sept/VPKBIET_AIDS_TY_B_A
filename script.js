/* ===================================
   Smooth Scroll for Navigation
=================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


/* ===================================
   Back To Top Button
=================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* ===================================
   Copy Git Commands
=================================== */

document.querySelectorAll(".copy-btn").forEach(button => {

    button.addEventListener("click", () => {

        const code = button.parentElement.innerText
            .replace("Copy", "")
            .trim();

        navigator.clipboard.writeText(code);

        button.innerHTML = "Copied ✓";

        setTimeout(() => {

            button.innerHTML = "Copy";

        }, 2000);

    });

});


/* ===================================
   Search Git Commands
=================================== */

const search = document.getElementById("search");

if (search) {

    search.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".command-item");

        cards.forEach(card => {

            if (card.innerText.toLowerCase().includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}


/* ===================================
   Active Navigation
=================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ===================================
   Scroll Reveal Animation
=================================== */

const reveals = document.querySelectorAll(".card,.stat,.step,.hero-image");

function reveal() {

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";

        }

    });

}

reveals.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = ".7s ease";

});

window.addEventListener("scroll", reveal);

reveal();


/* ===================================
   Dark / Light Mode
=================================== */

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {

            themeBtn.innerHTML = "🌙";

            localStorage.setItem("theme", "light");

        } else {

            themeBtn.innerHTML = "☀";

            localStorage.setItem("theme", "dark");

        }

    });

}


window.onload = () => {

    if (localStorage.getItem("theme") === "light") {

        document.body.classList.add("light");

        if (themeBtn)
            themeBtn.innerHTML = "🌙";

    }

};


/* ===================================
   Animated Counter
=================================== */

const counters = document.querySelectorAll(".counter");

const speed = 200;

counters.forEach(counter => {

    const animate = () => {

        const value = +counter.getAttribute("data-target");

        const data = +counter.innerText;

        const time = value / speed;

        if (data < value) {

            counter.innerText = Math.ceil(data + time);

            setTimeout(animate, 15);

        } else {

            counter.innerText = value;

        }

    };

    animate();

});


/* ===================================
   Navbar Shadow
=================================== */

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";

    } else {

        header.style.boxShadow = "none";

    }

});


/* ===================================
   Hero Button Animation
=================================== */

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "translateY(-4px) scale(1.03)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "translateY(0) scale(1)";

    });

});