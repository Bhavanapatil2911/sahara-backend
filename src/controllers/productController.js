const Product = require('../models/products');

// @desc   Fetch all products
// @route  GET /api/products
// @access Public
const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching products" });
    }
};

// @desc   Fetch single product
// @route  GET /api/products/:id
// @access Public
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching product" });
    }
};


const createProduct = async (req, res) => {
    try {
        // We take everything from req.body, AND we add the user ID from our middleware!
        const productData = {
            ...req.body,
            user: req.user._id
        };

        const product = await Product.create(productData);
        res.status(201).json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating product" });
    }
};


module.exports = {
    getProducts,
    getProductById,
    createProduct,
};
