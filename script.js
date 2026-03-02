const t1 = document.getElementById("time1");
const t2 = document.getElementById("time2");
const tickSound = document.getElementById("tickSound");
const clockCircle = document.getElementById("clockCircle");

let isT1Visible = true;
let lastTime = "";

// Unlock audio on first click (browser restriction fix)
document.addEventListener("click", () => {
    tickSound.play().then(() => {
        tickSound.pause();
        tickSound.currentTime = 0;
    });
}, { once: true });

function updateClock() {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0]; // HH:MM:SS

    if (timeStr !== lastTime) {

        // 🔊 Play Tick
        tickSound.currentTime = 0;
        tickSound.volume = 0.3;
        tickSound.play();

        // ✨ Glow Pulse Effect
        clockCircle.classList.add("clock-pulse");
setTimeout(() => {
    clockCircle.classList.remove("clock-pulse");
}, 120);

        // 🔄 Morph Transition (YOUR ORIGINAL LOGIC PRESERVED)
        if (isT1Visible) {
            t2.textContent = timeStr;
            t1.style.opacity = "0";
            t1.style.filter = "blur(15px)";
            t2.style.opacity = "1";
            t2.style.filter = "blur(0px)";
        } else {
            t1.textContent = timeStr;
            t2.style.opacity = "0";
            t2.style.filter = "blur(15px)";
            t1.style.opacity = "1";
            t1.style.filter = "blur(0px)";
        }

        isT1Visible = !isT1Visible;
        lastTime = timeStr;
    }
}

// Initial State
t1.textContent = new Date().toTimeString().split(' ')[0];
t1.style.opacity = "1";
t2.style.opacity = "0";

setInterval(updateClock, 200);