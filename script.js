const sobre = document.getElementById("sobre");
const tapa = sobre.querySelector(".tapa");
const carta = document.getElementById("carta");
const musica = document.getElementById("musica");
const botonPerdon = document.getElementById("boton-perdon");

// función para crear corazones flotantes
function crearCorazon() {
  const corazon = document.createElement("div");
  corazon.classList.add("corazon-flotante");
  corazon.innerHTML = "❤";
  corazon.style.left = Math.random() * window.innerWidth + "px";
  corazon.style.fontSize = (20 + Math.random() * 20) + "px";
  corazon.style.animationDuration = (3 + Math.random() * 5) + "s";
  document.body.appendChild(corazon);
  setTimeout(() => corazon.remove(), 8000);
}

// abrir sobre
sobre.addEventListener("click", () => {
  tapa.style.transform = "rotateX(180deg)"; // abre la tapa
  setTimeout(() => {
    sobre.style.display = "none"; // esconde el sobre
    carta.style.display = "block"; // muestra la carta

    // empieza la música
    musica.play();

    // empieza a lanzar corazones poco a poco
    setInterval(crearCorazon, 800);
  }, 800);
});

// explosión de corazones al presionar el botón
botonPerdon.addEventListener("click", () => {
  for (let i = 0; i < 30; i++) {
    setTimeout(crearCorazon, i * 100);
  }
});
