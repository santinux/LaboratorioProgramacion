import { TiendasRepository } from "../repositories/tiendas-repository.js";

export const cardTienda = (props = {}) => {
    const { tienda, router } = props;

    const card = document.createElement('div');
    const img = document.createElement('img');
    const cartel = document.createElement('span');

    card.className = 'card-tienda';
    card.textContent = tienda.getNombre();

    const cargarImagen = async () => {
        const imagen = await TiendasRepository.getImagen(tienda.getImagen()); // TODO Con await
        const srcImagen = URL.createObjectURL(imagen);
        img.src = srcImagen;
        img.alt = `Imagen tienda ${tienda.getNombre()}`;
        img.onload = img.onerror = () => URL.revokeObjectURL(srcImagen);
    }
    cargarImagen();

    if (tienda.getEstado() === 'abierto') {
        cartel.className = 'tienda-abierta';
        cartel.textContent = 'Abierto';
    } else {
        cartel.className = 'tienda-cerrada';
        cartel.textContent = 'Cerrado';
    }

    card.appendChild(img);
    card.appendChild(cartel);

    return (card);
};
