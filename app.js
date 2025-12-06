// 1.Clase videojuego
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

// 2. Array donde se guardan todos

let catalogo = [];


// 3. Mostrar catálogo en pantalla
function mostrarCatalogo() {
    const contenedor = document.getElementById("lista");
    contenedor.innerHTML = "";

    if (catalogo.length === 0) {
        contenedor.innerHTML = "<p>No hay juegos añadidos aún.</p>";
        return;
    }

    catalogo.forEach(juego => {
        const p = document.createElement("p");
        p.textContent = juego.resumen();
        contenedor.appendChild(p);
    });
}


// 4. Procesar formulario
document.getElementById("formJuego").addEventListener("submit", function(e) {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const genero = document.getElementById("genero").value;
    const plataforma = document.getElementById("plataforma").value;
    const año = document.getElementById("año").value;

    const nuevo = new Videojuego(titulo, genero, plataforma, año);
    catalogo.push(nuevo);

    alert("Videojuego añadido:\n" + nuevo.resumen());

    mostrarCatalogo();
    this.reset();
});
