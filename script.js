const t1 = document.getElementById("time1");
const t2 = document.getElementById("time2");
const tickSound = document.getElementById("tickSound");
const clockCircle = document.getElementById("clockCircle");

let isT1Visible = true;
let lastTime = "";
let isAudioUnlocked = false; // Track if mobile has blessed the audio

// 📱 MOBILE & DESKTOP AUDIO UNLOCKER
// We use both 'click' and 'touchstart' for maximum compatibility
const unlockAudio = () => {
    if (isAudioUnlocked) return;

    tickSound.play().then(() => {
        tickSound.pause();
        tickSound.currentTime = 0;
        isAudioUnlocked = true;
        console.log("Audio successfully unlocked for mobile");
        
        // Remove listeners once unlocked to save resources
        document.removeEventListener("click", unlockAudio);
        document.removeEventListener("touchstart", unlockAudio);
    }).catch(err => {
        console.error("Audio unlock failed:", err);
    });
};

document.addEventListener("click", unlockAudio);
document.addEventListener("touchstart", unlockAudio);

function updateClock() {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0]; // HH:MM:SS

    if (timeStr !== lastTime) {

        // 🔊 Play Tick (Only if unlocked or browser allows)
        if (isAudioUnlocked || tickSound.paused) {
            tickSound.currentTime = 0;
            tickSound.volume = 0.3;
            // Catching error here prevents the script from breaking if mobile blocks it
            tickSound.play().catch(() => {
                console.log("Waiting for user interaction to play sound...");
            });
        }

        // ✨ Glow Pulse Effect
        clockCircle.classList.add("clock-pulse");
        setTimeout(() => {
            clockCircle.classList.remove("clock-pulse");
        }, 120);

        // 🔄 Morph Transition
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

// High frequency check to ensure the second transition is snappy
setInterval(updateClock, 100);