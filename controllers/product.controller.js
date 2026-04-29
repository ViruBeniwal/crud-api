const Product = require('../model/product.model.js');

const postProducts = async (req, res)=>{
    try{
        const product = await Product.create(req.body);
        res.status(200).json(product);
    }catch(err){
        res.status(400).json({message : err.message});
    }
}

const getProducts = async (req, res)=>{
    try{
        const products = await Product.find({});
        res.status(200).json(products);
    }catch(err){
        res.status(400).json({message : err.message});
    }
}

const getProductById = async (req, res)=>{
    try{
        const {id} = req.params;
        const product = await Product.findById(id);

        if(!product) return res.status(400).send("Product not found");

        res.status(200).json(product);
    }catch(err){
        res.status(400).json({message:err.message});
    }
}

const updateProduct = async(req, res)=>{
    try{
        const { id } = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body);
        if(!product) return res.status(400).json({message:"No product found"});

        const newProduct = await Product.findById(id);
        res.status(200).json(newProduct);
    }catch(err){
        res.status(400).json({message:err.message});
    }
}

const deleteProduct = async (req, res)=>{
    try{
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);

        if(!product) return res.status(400).send("Product not found");

        res.status(200).send("Product deleted successfully");
    }catch(err){
        res.status(400).json({message : err.message});
    }
}

module.exports = {
    postProducts,
    getProducts, 
    getProductById, 
    updateProduct,
    deleteProduct
}