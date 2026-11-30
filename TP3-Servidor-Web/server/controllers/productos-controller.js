import path from 'path';
import { fileURLToPath } from 'url';
import { ProductosRepository } from '../repository/productos-repository.js';

export class ProductosController {
    static async getAll(req, res) {
        const { tipo } = req.query;
        const productos = await ProductosRepository.getAll({ tipo });
        res.json(productos);
    }

    static async getById(req, res) {
        const { id } = req.params;
        const producto = await ProductosRepository.getById({ id });
        res.json(producto);
    }

    static async create(req, res) {
        const nuevoProducto = req.body;
        const productoCreado = await ProductosRepository.create({ nuevoProducto });
        res.json(productoCreado);
    }

    static async update(req, res) {
        const { id } = req.params;
        const { nuevoProducto } = req.body;
        const productoActualizado = await ProductosRepository.update({ id, nuevoProducto });
        res.json(productoActualizado);
    }

    static async delete(req, res) {
        const { id } = req.params;
        const productoEliminado = await ProductosRepository.delete({ id });
        res.json(productoEliminado);
    }

    static async getImageById(req, res) {
        const { id } = req.params;
        const directorioImagenes = fileURLToPath(new URL('../data/img/productos/', import.meta.url));
        res.sendFile(path.join(directorioImagenes, `${id}.png`));
    }
}
