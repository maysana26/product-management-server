//the product endpoints or requests are separated from the server.js to here
//handling product CRUD operations
import express from "express";
const router = express.Router();

//here, we suppose that its from a database
let products = [

    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Phone", price: 800 },
    { id: 3, name: "Mouse", price: 25 },
    { id: 4, name: "Headphones", price: 15 }
]

//here, we get all the products if the route was /
router.get("/", (req, res) => {
    res.json(products);
});

//to get a single product based on its id
router.get("/:id", (req, res) => {

    const product = products.find(product => product.id == req.params.id); //this means, find the product which id equals the id in the request
    product ? res.json(product) : res.json({ message: "Product not found." });
});



//to post/create a product
router.post("/", (req, res) => {
    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };
    products = [...products, newProduct]; //ensure that the ew product is added to the products list
    res.status(201).json(newProduct);

});

//to put/ update a product
router.put("/:id", (req, res) => {
    const product = products.find(product => product.id == req.params.id); //this means, find the product which id equals the id in the request

    if (!product) {
        return res.status(404).json({ message: "Product not fount!" });
    }

    //now update 
    product.name = req.body.name || product.name;
    product.price = req.body.price || product.price;


    res.json(product);
});

//to delete a product
router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    products = products.filter((product) => product.id !== id);

    res.json({ message: "Product deleted successfully!" });

});

export default router;
