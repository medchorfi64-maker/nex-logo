let mode = 2;
let interval;
let openSound;

let size = 120;
let speed = 4000;
let volume = 0.3;

let dragEnabled = true;
let soundEnabled = true;

let isDragging = false;
let offsetX, offsetY;
let container;

const logo1 = document.getElementById("logo1");
const logo2 = document.getElementById("logo2");

window.addEventListener("DOMContentLoaded", () => {
    openSound = document.getElementById("openSound");
    container = document.querySelector(".logo-container");

    if (openSound) openSound.volume = volume;

    /* 🧲 DRAG */
    container.addEventListener("mousedown", (e) => {
        if (!dragEnabled) return;

        isDragging = true;
        offsetX = e.clientX - container.offsetLeft;
        offsetY = e.clientY - container.offsetTop;
    });

    document.addEventListener("mouseup", () => {
        if (!isDragging) return;
        isDragging = false;
        saveSettings();
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging || !dragEnabled) return;

        container.style.left = (e.clientX - offsetX) + "px";
        container.style.top = (e.clientY - offsetY) + "px";
    });
});

/* 🔊 SOUND SAFE */
function playSound(audio) {
    if (!audio || !soundEnabled) return;

    audio.currentTime = 0;
    audio.volume = volume;
    audio.play().catch(() => {});
}

/* 💾 SAVE */
function saveSettings() {
    localStorage.setItem("nexlogo_settings", JSON.stringify({
        mode,
        size,
        speed,
        volume,
        drag: dragEnabled,
        sound: soundEnabled,
        left: container?.style.left || "20px",
        top: container?.style.top || "20px"
    }));
}

/* 📥 LOAD */
function loadSettings() {
    const data = JSON.parse(localStorage.getItem("nexlogo_settings"));
    if (!data) return;

    mode = data.mode ?? 2;
    size = data.size ?? 120;
    speed = data.speed ?? 4000;
    volume = data.volume ?? 0.3;

    dragEnabled = data.drag ?? true;
    soundEnabled = data.sound ?? true;

    setSize(size);
    setSpeed(speed);

    if (container) {
        container.style.left = data.left || "20px";
        container.style.top = data.top || "20px";
    }

    updateDragButton();
    updateSoundButton();
}

/* 🔁 LOOP */
function startLoop() {
    clearInterval(interval);

    if (mode === 2) {
        interval = setInterval(() => {
            logo1?.classList.toggle("active");
            logo2?.classList.toggle("active");
        }, speed);
    } else {
        logo1?.classList.add("active");
        logo2?.classList.remove("active");
    }
}

/* ⚙️ MODE */
function setMode(m) {
    mode = m;
    startLoop();
    saveSettings();
}

/* 📍 POSITION */
function setPosition(pos) {
    if (!container) return;

    if (pos === "left") {
        container.style.left = "20px";
        container.style.right = "auto";
    } else {
        container.style.left = "auto";
        container.style.right = "20px";
    }

    saveSettings();
}

/* 📏 SIZE */
function setSize(s) {
    size = parseInt(s);

    if (!container) return;

    container.style.width = size + "px";
    container.style.height = size + "px";
}

function updateSize(v) {
    setSize(v);
    saveSettings();
}

/* ⚡ SPEED */
function setSpeed(s) {
    speed = parseInt(s);
    startLoop();
    saveSettings();
}

/* 🔊 VOLUME */
function setVolume(v) {
    volume = parseFloat(v);

    if (openSound) openSound.volume = volume;

    saveSettings();
}

/* 🌟 GLOW */
function setGlow(color) {
    document.documentElement.style.setProperty('--glow-color', color);
}

/* 🧲 DRAG TOGGLE */
function toggleDragUI() {
    dragEnabled = !dragEnabled;
    updateDragButton();
    saveSettings();
}

function updateDragButton() {
    const btn = document.getElementById("dragToggle");
    if (!btn) return;

    btn.innerText = dragEnabled ? "ON" : "OFF";
    btn.className = dragEnabled ? "drag-on" : "drag-off";
}

/* 🔊 SOUND TOGGLE */
function toggleSoundUI() {
    soundEnabled = !soundEnabled;
    updateSoundButton();
    saveSettings();
}

function updateSoundButton() {
    const btn = document.getElementById("soundToggle");
    if (!btn) return;

    btn.innerText = soundEnabled ? "ON" : "OFF";
    btn.className = soundEnabled ? "drag-on" : "drag-off";
}

/* 📂 CATEGORY */
function toggleCategory(element) {
    const category = element.parentElement;

    document.querySelectorAll(".category").forEach(cat => {
        if (cat !== category) cat.classList.remove("open");
    });

    category.classList.toggle("open");
}

/* 🔄 RESET FIX PRO */
function resetSettings() {
    localStorage.removeItem("nexlogo_settings");

    if (openSound) {
        openSound.pause();
        openSound.currentTime = 0;
    }

    mode = 2;
    size = 120;
    speed = 4000;
    volume = 0.3;
    dragEnabled = true;
    soundEnabled = true;

    setSize(size);
    setSpeed(speed);

    if (container) {
        container.style.left = "20px";
        container.style.top = "20px";
    }

    updateDragButton();
    updateSoundButton();
    startLoop();
}

/* ❌ CLOSE MENU (FIXED PRO) */
function closeMenu() {
    const menu = document.getElementById("menu");
    if (menu) menu.style.display = "none";

    fetch(`https://${GetParentResourceName()}/close`, {
        method: "POST"
    });
}

/* 📩 OPEN FROM LUA */
window.addEventListener("message", (e) => {
    if (e.data.action === "open") {
        const menu = document.getElementById("menu");
        if (menu) menu.style.display = "block";

        playSound(openSound);
    }

    if (e.data.action === "close") {
        const menu = document.getElementById("menu");
        if (menu) menu.style.display = "none";
    }
});

/* 🚀 INIT */
window.addEventListener("load", () => {
    loadSettings();
    startLoop();
});