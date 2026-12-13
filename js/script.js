"use strict";
console.log("JavaScript est bien chargé !");
// Format horaire : "12" ou "24"
const TIME_FORMAT = "12";

// Langue ; en-US ou fr-FR
const LANGUAGE = "en-US";

const clockElement = document.getElementById("clock");
const dateElement = document.getElementById("date");

function formatTime(date) {
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");

    if (TIME_FORMAT === "12") {
        hours = hours % 12 || 12;
    }
    hours = String(hours).padStart(2, "0");

    return `${hours}:${minutes}`;
}


function formatDate(date) {
    return new Intl.DateTimeFormat(LANGUAGE, {
        weekday: "short",
        month: "short",
        day: "numeric"
    }).format(date);
}

function updateClock() {

    const now = new Date();

    clockElement.textContent = formatTime(now);

    dateElement.textContent = formatDate(now);

}
// Affichage immédiat
updateClock();

//Actualisation chaque seconde
setInterval (updateClock, 1000);

/* =================================
   7. RÉCUPÉRATION DES COMPOSANTS
================================= */

const flashlightButton = document.getElementById("flashlight");
const cameraButton = document.getElementById("camera");

const dynamicIsland = document.getElementById("dynamicIsland");
const islandTitle = document.getElementById("islandTitle");
const islandMessage = document.getElementById("islandMessage");

const cameraOverlay = document.getElementById("cameraOverlay");
const closeCameraButton = document.getElementById("closeCamera");
const captureButton = document.getElementById("capturePhoto");
const cameraMessage = document.getElementById("cameraMessage");

/* =================================
   8. GESTION DE LA LAMPE TORCHE
================================= */

let flashlightActive = false;

function toggleFlashlight() {
    flashlightActive = !flashlightActive;

    // Modifier l'apparence du bouton
    flashlightButton.classList.toggle(
        "active",
        flashlightActive
    );

    // Mettre à jour son état d'accessibilité
    flashlightButton.setAttribute(
        "aria-pressed",
        String(flashlightActive)
    );

    // Mettre à jour les informations de l'encoche
    if (flashlightActive) {
        islandTitle.textContent = "Lampe torche";
        islandMessage.textContent = "Simulation activée";
    } else {
        islandTitle.textContent = "Écran verrouillé";
        islandMessage.textContent = "Bienvenue, Juvsen";
    }
}

flashlightButton.addEventListener(
    "click",
    toggleFlashlight

);

/* =================================
   9. ENCOCHE DYNAMIQUE
================================= */

function toggleIsland() {
    const expanded = dynamicIsland.classList.toggle(
        "expanded"
    );
    dynamicIsland.setAttribute(
    "aria-expanded",
    String(expanded)
);

}

dynamicIsland.addEventListener(
    "click",
    toggleIsland
);

dynamicIsland.addEventListener("keydown", (event) => {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();
        toggleIsland();
    }
});

/* =================================
   10. OUVERTURE DE L'APPAREIL PHOTO
================================= */

function openCamera() {

    cameraOverlay.classList.add("visible");

    cameraOverlay.setAttribute(
        "aria-hidden",
        "false"
    );
    cameraMessage.textContent = "Prêt à photographier";
}
cameraButton.addEventListener(
    "click",
    openCamera
);

/* =================================
   11. FERMETURE DE L'APPAREIL PHOTO
================================= */

function closeCamera() {

    cameraOverlay.classList.remove("visible");

    cameraOverlay.setAttribute(
        "aria-hidden",
        "true"
    );

}

closeCameraButton.addEventListener(
    "click",
    closeCamera
);

/* =================================
   12. SIMULATION DE CAPTURE PHOTO
================================= */

function capturePhoto() {

    cameraMessage.textContent = "Photo simulée !";

    captureButton.classList.add("captured");

    setTimeout(() => {

        captureButton.classList.remove("captured");
    }, 200);

}

captureButton.addEventListener(
    "click",
    capturePhoto
);

/* =================================
   13. FERMETURE AVEC LA TOUCHE ÉCHAP
================================= */

/* =================================
   FERMETURE AVEC LA TOUCHE ÉCHAP
================================= */

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {

        // Fermer la caméra
        cameraOverlay.classList.remove("visible");
        cameraOverlay.setAttribute("aria-hidden", "true");

        // Réduire la Dynamic Island
        dynamicIsland.classList.remove("expanded");
        dynamicIsland.setAttribute("aria-expanded", "false");

        console.log("Interfaces fermées avec Échap.");
    }
}, true);
/* =================================
   14. PARTICULES LUMINEUSES
================================= */

const particlesContainer = document.getElementById("particles");

if (particlesContainer) {
    for (let i = 0 ; i < 35; i++) {
        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random()  * 100}%`;

        particle.style.setProperty(
            "--size",
            `${Math.random() * 3 + 2}px`
        );

        particle.style.setProperty(
            "--duration",
            `${Math.random() * 8 + 6}s`
        );
        
        particle.style.setProperty(
            "--delay",
            `${Math.random() * -12}s`
        );

        particle.style.setProperty(
            "--drift",
            `${Math.random() * 100 - 50}px`
        );
        particlesContainer.appendChild(particle)
    }
}

/* =================================
   15. EFFET DE PARALLAXE
================================= */

const lockScreen = document.querySelector(".lock-screen");

lockScreen.addEventListener("pointermove",(event) => {
    const rect = lockScreen.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) /  rect.height;
    
    const moveX = (0.5 - x) * 20;
    const moveY = (0.5 - y) * 20;

    lockScreen.style.setProperty("--parallax-x", `${moveX}px`);
    lockScreen.style.setProperty("--parallax-y", `${moveY}px`);
} );

lockScreen.addEventListener("pointerleave", () => {
    lockScreen.style.setProperty("--parallax-x", "0px");
    lockScreen.style.setProperty("--parallax-y", "0px");
})