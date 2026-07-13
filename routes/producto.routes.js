const express = require('express');
const router = express.Router(); // 🔥 CORREGIDO (R mayúscula)

const productosController = require('../controller/productos.controller');

router.get('/productos', productosController.listarProductos);

module.exports = router;