const informacion = {

    4:{
        titulo:"¿Dios de la tierra?",
        texto:"Imu sostiene la Mother Flame mientras lucha contra una gran alianza... (Teoría)",
        imagen:"img/elemento4.png"
    },
    5:{
            titulo:"¿Dios del sol?",
            texto:"Segunda interpretación: Nidhogg (Manga)...",
            imagen:"img/elemento5.png"
     },
    6:{
        titulo:"Serpiente de llamas",
        texto:"Quizá sea una metáfora de la Red Line...",
        imagen:"img/elemento6.png"
    },
    7:{
        titulo:"¿Dios del bosque?",
        texto:"",
        imagen:"img/elemento7.png"
    },
    8:{
        titulo:"",
        texto:"A la izquierda, Zunesha, el Arca Noa o Pluton, y Urano arriba. A la derecha se encuentra el Gran Reino. Hasta ahora no hay una teoría lo suficientemente fuerte como para interpretar quiénes son las personas que se encuentran en el medio de la figura...",
        imagen:"img/elemento8.png"
    },
    9:{
        titulo:"¿Dios del sol?",
        texto:"Primera interpretación: Nika / Joyboy...",
        imagen:"img/elemento9.png"
    },
    
    10:{
        titulo:"Lunarians",
        texto:"",
        imagen:"img/elemento10.png"
    },
    11:{
        titulo:"¿Diosa de la lluvia?",
        texto:"Zaza (manga)",
        imagen:"img/elemento11.png"
    },
    12:{
        titulo:"Ballenas Isla",
        texto:"Como Laboon",
        imagen:"img/elemento12.png"
    },
    13:{
        titulo:"Minks",
        texto:"",
        imagen:"img/elemento13.png"
    },
    14:{
        titulo:"Emet",
        texto:"",
        imagen:"img/elemento14.png"
    },
    15:{
        titulo:"Gigantes ancestrales",
        texto:"",
        imagen:"img/elemento15.png"
    },
    16:{
        titulo:"Gente del Gran Reino",
        texto:"",
        imagen:"img/elemento16.png"
    },
    17:{
        titulo:"Samuráis y Ninjas",
        texto:"",
        imagen:"img/elemento17.png"
    },
    18:{
        titulo:"Minks",
        texto:"",
        imagen:"img/elemento18.png"
    },
    19:{
        titulo:"Shirahoshi",
        texto:"Princesa del Reino de Ryugu...",
        imagen:"img/elemento19.png"
    },
    20:{
        titulo:"Tribu Tontatta",
        texto:"",
        imagen:"img/elemento20.png"
    },
    21:{
        titulo:"Reyes del mar",
        texto:"",
        imagen:"img/elemento21.png"
    },
    22:{
        titulo:"Gigantes",
        texto:"",
        imagen:"img/elemento22.png"
    },
    23:{
        titulo:"Caballeros de Dios",
        texto:"",
        imagen:"img/elemento23.png"
    },
    24:{
        titulo:"Otras alianzas",
        texto:"",
        imagen:"img/elemento24.png"
    }

};


//////////////////////////////
// Referencias al modal
//////////////////////////////

const modal = document.querySelector("#modal");

const imagen = document.querySelector("#imagenModal");
const titulo = document.querySelector("#tituloModal");
const texto = document.querySelector("#textoModal");

//////////////////////////////
// Referencia al sonido
//////////////////////////////

const sonidoPagina = document.querySelector("#sonidoPagina");
sonidoPagina.volume = 0.4;

//////////////////////////
// Eventos de los elementos
////////////////////////////////

document.querySelectorAll(".elemento").forEach(elemento => {

    elemento.addEventListener("click", () => {

        const id = elemento.dataset.id;

        // Evita errores si algún elemento no tiene información
        if (!informacion[id]) return;

        imagen.src = informacion[id].imagen;
        titulo.textContent = informacion[id].titulo;
        texto.textContent = informacion[id].texto;

        // Reinicia y reproduce el sonido
        sonidoPagina.pause();
        sonidoPagina.currentTime = 0;
        sonidoPagina.play().catch(error => {
            console.log("No se pudo reproducir el sonido:", error);
        });

        // Abre el modal
        modal.classList.add("activo");

    });

});

// Cerrar modal

document.querySelector(".cerrar").addEventListener("click", () => {

    modal.classList.remove("activo");

    
});

// Cerrar modal
modal.addEventListener("click", (e) => {

    // Si el clic fue sobre el fondo del modal, lo cierra
    if (e.target === modal) {
        modal.classList.remove("activo");
    }

});


// DESACTIVO EL MURAL EN MOVILES
if (window.innerWidth >= 1000) {

    document.querySelectorAll(".elemento").forEach(elemento => {

        elemento.addEventListener("click", () => {
            
        });

    });

}