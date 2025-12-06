// Clase Videojuego
class Videojuego {
    constructor(titulo, genero, plataforma, año) {
        this.titulo = titulo;
        this.genero = genero;
        this.plataforma = plataforma;
        this.año = año;
    }

    resumen() {
        return `${this.titulo} (${this.año}) - ${this.genero} en ${this.plataforma}`;
    }
}

// Array donde se guardan los juegos
let catalogo = [];

// Función para mostrar el catálogo
function mostrarCatalogo() {
    const contenedor = document.getElementById("lista");
    contenedor.innerHTML = ""; // Limpiar lista

    if (catalogo.length === 0) {
        contenedor.innerHTML = "<p>No hay juegos añadidos aún.</p>";
        return;
    }

    catalogo.forEach((juego, index) => {
        const p = document.createElement("p");
        p.textContent = `${index + 1}. ${juego.resumen()}`;
        contenedor.appendChild(p);
    });
}

// Evento al enviar el formulario
document.getElementById("formJuego").addEventListener("submit", function(e) {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const genero = document.getElementById("genero").value.trim();
    const plataforma = document.getElementById("plataforma").value.trim();
    const año = document.getElementById("año").value.trim();

    if (!titulo || !genero || !plataforma || !año) return;

    const nuevoJuego = new Videojuego(titulo, genero, plataforma, año);
    catalogo.push(nuevoJuego);

    alert("Videojuego añadido:\n" + nuevoJuego.resumen());

    mostrarCatalogo();
    this.reset(); // Limpiar formulario
});

// Mostrar la lista inicial (en caso de que esté vacía)
mostrarCatalogo();
