const productos = [
    { id: 1, nombre: 'Laptop', precio: 3500 },
    { id: 2, nombre: 'Teclado', precio: 500 },
    { id: 3, nombre: 'Mouse', precio: 30 },
    { id: 4, nombre: 'Monitor', precio: 1500 }
];

function obtenerProductos() {
    return productos;
}

module.exports = {
    obtenerProductos
};