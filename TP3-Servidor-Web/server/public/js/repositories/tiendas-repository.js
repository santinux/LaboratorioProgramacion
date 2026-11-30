/**
 * Repositorio encargado de obtener información de tiendas desde la API.
 *
 * Centraliza las operaciones de consulta relacionadas con tiendas y expone
 * métodos estáticos para recuperar el listado completo o una tienda específica
 * mediante su identificador.
 */
export class TiendasRepository {
    /**
     * TODO Implementar la lógica de paginación
     * @returns {Promise<any>}
     */
    static async getTiendas() {
        const response = await fetch('/api/tiendas')
            .then(response => response.json())
            .catch(error => console.error(error));
        return (response);
    }

    static async getById(id) {
        const response = await fetch(`/api/tiendas/${id}`)
            .then(response => response.json())
            .catch(error => console.error(error));
        return (response);
    }

    /**
     * No decido cual dejar, técnicamente sería mejor recuperar la ruta de la
     * imagen del response, pero el otro método se ve mas intuitivo (?)
     *
     * @param ruta
     * @returns {Promise<Blob|void>}
     */
    static async getImagen(ruta) {
        const response = await fetch(ruta)
            .then(response => response.blob())
            .catch(error => console.error(error));
        return (response);
    }

    static getImagenById(id) {
        const response = fetch(`/api/tiendas/${id}/imagen`)
            .then(response => response.blob())
            .catch(error => console.error(error));
        return (response);
    }
}
