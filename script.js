
// ======================================
// 1. Dark Mode and Light Mode
// ======================================

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    document.body.classList.toggle("light-mode", theme === "light");

    themeToggle.textContent = theme === "light" ? "🌙" : "☀️";
    themeToggle.setAttribute(
        "aria-label",
        theme === "light" ? "Switch to dark mode" : "Switch to light mode"
    );
}

const savedTheme = localStorage.getItem("theme") || "dark";

applyTheme(savedTheme);

themeToggle.addEventListener("click", function () {

    const isLight = document.body.classList.contains("light-mode");

    const newTheme = isLight ? "dark" : "light";

    applyTheme(newTheme);

    localStorage.setItem("theme", newTheme);

});


// ======================================
// 2. Responsive Mobile Navigation
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.setAttribute("aria-expanded", "false");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ======================================
// 3. Animated Statistics Counters
// ======================================

const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {

    const target = Number(counter.dataset.target);

    let count = 0;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        counter.textContent = target;
        return;
    }

    const timer = setInterval(function () {

        count++;

        counter.textContent = count;

        if (count >= target) {

            clearInterval(timer);

        }

    }, 150);

}

const counterObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            animateCounter(entry.target);

            counterObserver.unobserve(entry.target);

        }

    });

}, { threshold: 0.5 });

counters.forEach(function (counter) {

    counterObserver.observe(counter);

});


// ======================================
// 4. Interactive CI/CD Pipeline
// ======================================

const pipelineData = {

    checkout: {

        title: "Stage 1: Checkout",

        description:
            "Jenkins retrieves the latest source code from GitHub " +
            "and stores it in the Jenkins workspace.",

        command: "checkout scm"

    },

    build: {

        title: "Stage 2: Build Docker Image",

        description:
            "Docker reads the Dockerfile, copies the website files " +
            "into the Nginx image and creates a versioned image.",

        command: "docker build -t tech-expert:${BUILD_NUMBER} ."

    },

    deploy: {

        title: "Stage 3: Deploy Container",

        description:
            "Jenkins stops and removes the existing application " +
            "container and starts a new container using the latest image.",

        command:
            "docker run -d --name tech-expert-app " +
            "--restart unless-stopped -p 80:80 tech-expert:${BUILD_NUMBER}"

    },

    verify: {

        title: "Stage 4: Verify Website",

        description:
            "Jenkins sends an HTTP request to verify that the " +
            "application is accessible after deployment.",

        command: "curl -f http://localhost:80"

    }

};

const pipelineSteps = document.querySelectorAll(".pipeline-step");

const pipelineDetails = document.getElementById("pipelineDetails");

pipelineSteps.forEach(function (step) {

    step.addEventListener("click", function () {

        pipelineSteps.forEach(function (item) {

            item.classList.remove("active");

        });

        step.classList.add("active");

        const stage = pipelineData[step.dataset.stage];

        const heading = document.createElement("h3");
        heading.textContent = stage.title;

        const description = document.createElement("p");
        description.textContent = stage.description;

        const command = document.createElement("code");
        command.textContent = stage.command;

        pipelineDetails.replaceChildren(
            heading,
            description,
            command
        );

    });

});


// ======================================
// 5. Application Availability Check
// ======================================

const appStatus = document.getElementById("appStatus");

const lastChecked = document.getElementById("lastChecked");

const refreshStatus = document.getElementById("refreshStatus");

async function checkApplicationStatus() {

    appStatus.textContent = "Checking...";

    appStatus.classList.remove("online", "offline");

    refreshStatus.disabled = true;

    const controller = new AbortController();

    const timeout = setTimeout(function () {

        controller.abort();

    }, 5000);

    try {

        const response = await fetch("/index.html", {

            method: "HEAD",

            cache: "no-store",

            signal: controller.signal

        });

        if (!response.ok) {

            throw new Error("HTTP request failed");

        }

        appStatus.textContent = "● Online";

        appStatus.classList.add("online");

    } catch (error) {

        appStatus.textContent = "● Unreachable";

        appStatus.classList.add("offline");

    } finally {

        clearTimeout(timeout);

        refreshStatus.disabled = false;

        lastChecked.textContent =
            "Last checked: " + new Date().toLocaleString();

    }

}

refreshStatus.addEventListener("click", checkApplicationStatus);

checkApplicationStatus();


// ======================================
// 6. Contact Form Validation
// ======================================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const service = document.getElementById("service").value;

    const message = document.getElementById("message").value.trim();

    formMessage.className = "";

    if (!name || !email || !service || !message) {

        formMessage.textContent = "Please complete all fields.";

        formMessage.classList.add("error");

        return;

    }

    if (name.length < 2) {

        formMessage.textContent =
            "Please enter a valid name.";

        formMessage.classList.add("error");

        return;

    }

    if (message.length < 10) {

        formMessage.textContent =
            "Please enter a message with at least 10 characters.";

        formMessage.classList.add("error");

        return;

    }

    formMessage.textContent =
        "Thank you, " + name +
        "! Your enquiry has been validated successfully. " +
        "This is a demo form; no message has been sent.";

    formMessage.classList.add("success");

    contactForm.reset();

});


// ======================================
// 7. Back to Top Button
// ======================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    backToTop.classList.toggle("show", window.scrollY > 400);

});

backToTop.addEventListener("click", function () {

    const reducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({

        top: 0,

        behavior: reducedMotion ? "auto" : "smooth"

    });

});


// ======================================
// 8. Application Information
// ======================================

console.log("Tech Expert Website");

console.log("Application Version: 3.0");

console.log("Deployment Platform: Docker");

console.log("CI/CD Tool: Jenkins");

console.log("Infrastructure: AWS EC2");
