const productosModel = require('../models/productos.models');

function listarProductos(req, res) {
    const productos = productosModel.obtenerProductos();
    res.render('productos', { productos });
}

module.exports = {
    listarProductos
};