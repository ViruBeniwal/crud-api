const express = require('express');
const {postProducts, getProducts, getProductById, deleteProduct, updateProduct} = require('../controllers/product.controller.js')

const router = express.Router();


// to insert data in database
router.post('/', postProducts)

// to retrieve all the data
router.get('/', getProducts)

// to get a specific product using the id
router.get('/:id', getProductById)

// to update a product
router.put('/:id', updateProduct)

// to delete a product 
router.delete('/:id', deleteProduct)

module.exports = router