

/**
 * Define la estructura de datos para cada registro de usuario.
 * @class
 */
export class Usuario {
    constructor(nombre, email, password, edad, mensaje) {
        
        this.id = Date.now(); 
        this.nombre = nombre;
        this.email = email;
        this.password = password;
        this.edad = edad;
        this.mensaje = mensaje;
    }

    // Un método simple de ejemplo
    presentarse() {
        return `Hola, mi nombre es ${this.nombre} y mi email es ${this.email}.`;
    }
}