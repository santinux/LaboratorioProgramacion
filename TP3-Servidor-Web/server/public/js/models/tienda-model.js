export class Tienda {
    constructor(id, tipo, nombre, descripcion, estado, imagen) {
        this.id = id;
        this.tipo = tipo;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.estado = estado;
        this.imagen = imagen;
    }

    getId() {
        return this.id;
    }

    getTipo() {
        return this.tipo;
    }

    getNombre() {
        return this.nombre;
    }

    getDescripcion() {
        return this.descripcion;
    }

    getEstado() {
        return this.estado;
    }

    getImagen() {
        return this.imagen;
    }
}
