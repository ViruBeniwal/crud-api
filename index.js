require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const productRoutes = require('./routes/product.routes.js');

const app = express(); 

app.use(express.json()); // to read json from the request
app.use(express.urlencoded({extended:false})); // to read from the forms



mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Database connected succeessfully.");
        app.listen(3000, ()=>{
        console.log("Server is listening on port 3000...");
    })
    }).catch(()=>{
        console.log("Unable to connect");
    }  
)

app.use('/api/products', productRoutes);

