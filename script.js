
/* ==================================
   CONFIGURACIÓN PERSONALIZABLE
================================== */

const CONFIG = {

    // Número de pulsaciones necesarias
    clicksRequired: 12,

    // Título de la sorpresa
    title: "Hay momentos que merecen quedarse.",

    // Mensaje personal
    message: `Quiero que sepas lo especial que eres.

Hay personas que llegan a nuestra vida
y hacen que los pequeños momentos
se conviertan en grandes recuerdos.

Gracias por cada sonrisa,
cada conversación y cada instante compartido.

Espero que este pequeño detalle sea de tu agrado 
y, recuerdes que eres muy importante en mi vida.`,

    // Firma
    signature: "Te amo madre ❤️"

};


/* ==================================
   ELEMENTOS HTML
================================== */

const heartScreen = document.getElementById("heartScreen");

const finalScreen = document.getElementById("finalScreen");

const heartButton = document.getElementById("heartButton");

const heartFill = document.getElementById("heartFill");

const counter = document.getElementById("counter");

const progressBar = document.getElementById("progressBar");

const backgroundMusic = document.getElementById("backgroundMusic");


/* ==================================
   VARIABLES
================================== */

let clicks = 0;

let completed = false;


/* ==================================
   CONFIGURAR MENSAJE
================================== */

document.getElementById("messageTitle").textContent =
    CONFIG.title;

document.getElementById("personalMessage").textContent =
    CONFIG.message;

document.getElementById("messageSignature").textContent =
    CONFIG.signature;


/* ==================================
   FUNCIÓN PRINCIPAL
================================== */

heartButton.addEventListener("click", async () => {

    // Evitar pulsaciones después de completar
    if (completed) return;

    clicks++;

    // Calcular porcentaje
    const progress = Math.min(
        (clicks / CONFIG.clicksRequired) * 100,
        100
    );

    // Actualizar corazón
    heartFill.style.setProperty(
        "--fill",
        `${progress}%`
    );

    // Actualizar contador
    counter.textContent =
        `${clicks} / ${CONFIG.clicksRequired}`;

    // Actualizar barra
    progressBar.style.width = `${progress}%`;


    // Iniciar música con la primera interacción
    if (clicks === 1) {

        try {
            await backgroundMusic.play();
        } catch (error) {
            console.log("No se pudo iniciar la música automáticamente.");
        }

    }


    // Comprobar si el corazón está lleno
    if (clicks >= CONFIG.clicksRequired) {

        completed = true;

        setTimeout(() => {

            // Ocultar corazón
            heartScreen.classList.add("hide");

            // Mostrar fotografía y mensaje
            finalScreen.classList.add("show");

        }, 600);

    }

});
