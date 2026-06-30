alert("NEW SCRIPT LOADED");

// ===============================
// Countdown to July 9, 2026 8:00 AM
// ===============================

const targetDate = new Date(2026, 6, 9, 8, 0, 0); // July = 6

function updateCountdown() {

    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();

    if (diff <= 0) {

        document.querySelector(".container").innerHTML = `
            <h1>❤️ Finally Together ❤️</h1>
        `;

        clearInterval(countdownInterval);
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

}

updateCountdown();

const countdownInterval = setInterval(updateCountdown, 1000);

// ===============================
// Floating Hearts
// ===============================

const heartsContainer = document.getElementById("hearts-container");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 18 + 10) + "px";
    heart.style.animationDuration = (Math.random() * 8 + 10) + "s";
    heart.style.setProperty("--drift", (Math.random() * 200 - 100) + "px");

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 18000);

}

setInterval(createHeart, 600);