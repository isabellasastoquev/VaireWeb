// Crear las listas de imágenes, títulos y frases
const imagenes = [
  "https://cdn.glitch.global/34a47e29-a08a-48e1-93a8-3949e9e8287d/old%20money.png?v=1747794252251",
  "https://cdn.glitch.global/34a47e29-a08a-48e1-93a8-3949e9e8287d/clean%20girl.png?v=1747794473487",
  "https://cdn.glitch.global/34a47e29-a08a-48e1-93a8-3949e9e8287d/coastal%20granddaughter.png?v=1747794943988",
  "https://cdn.glitch.global/34a47e29-a08a-48e1-93a8-3949e9e8287d/boho%20chic.png?v=1747796110937",
  "https://cdn.glitch.global/34a47e29-a08a-48e1-93a8-3949e9e8287d/pilates%20princess.png?v=1747796873049",
  "https://cdn.glitch.global/34a47e29-a08a-48e1-93a8-3949e9e8287d/stockholm%20style.png?v=1747797327555"
];

const titulos = [
  "Old Money",
  "Clean Girl",
  "Coastal Granddaughter",
  "Boho Chic",
  "Pilates Princess",
  "Stockholm Style"
];


// Trae los elementos del HTML que tienen ese id
const imagen = document.getElementById("foto");
const titulo = document.getElementById("titulo1");
const prediccion = document.getElementById("prediccion1");
const boton = document.getElementById("boton");

// Función para generar un número aleatorio entre un valor mínimo y un máximo
function numeroRandom(min, max) {
  return Math.ceil(Math.random() * (max - min) + min - 1);
}

function generarPrediccion() {
  // Para elegir la misma posición en todas las listas, generar un solo número aleatorio
  const indice = numeroRandom(0, titulos.length); // 0, 1, 2, 3

  // Reemplaza el texto del elemento 'titulo' por un título de la lista de títulos elegido aleatoriamente
  titulo.innerText = titulos[indice]; // Entre los [] se pasa el número aleatorio generado arriba

  // Reemplaza la imagen del elemento 'imagen' por una elegida aleatoriamente
  imagen.src = imagenes[indice];

  // Reemplaza el texto del elemento 'predicción' por las frases elegidas aleatoriamente
 // prediccion.innerText = frases[indice];
  
}

// Ejecuta la función generarPoema() cada vez que hago click en el botón
boton.addEventListener("click", function () {
  generarPrediccion();
});

generarPrediccion();