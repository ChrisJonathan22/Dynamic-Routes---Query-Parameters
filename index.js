const express = require("express");

const app = express();

const PORT = 3000;

const PRODUCTS = [
    {
        productID: 1,
        productName: "Armani T shirt",
        price: 150,
        description: "Men's Armany t shirt made of cotton",
        category: ["T shirt", "Mens"]
    },
    {
        productID: 2,
        productName: "Represent Hoodie",
        price: 120,
        description: "Men's black Represent hoodie for the winter",
        category: ["Hoodie", "Mens"]
    },
    {
        productID: 3,
        productName: "Hermes Shoes",
        price: 500,
        description: "Women's Hermes shoes for a classy look",
        category: ["Shoes", "Womens"]
    },
    {
        productID: 4,
        productName: "Louis Vuitton Jacket",
        price: 150,
        description: "Men's Louis Vuitton jacket for those windy summers",
        category: ["Jacket", "Mens"]
    },
    {
        productID: 5,
        productName: "Adidas Socks",
        price: 150,
        description: "Unisex Adidas socks made of cotton",
        category: ["Socks","Mens", "Womens"]
    }
];


app.get("/", (req,res) => {
    console.log("Request received");
    res.json({"Message": "Your request has been received"});
});

// Return the product that matches the ID

app.get("/product/:id", (req,res) => {
    let productID = Number(req.params.id);
    let productFound = PRODUCTS.filter((product) => {
        console.log("Is the product found? ", product.productID === productID);
        
        return product.productID === productID;
    });

    // console.log("This is the product", product);

    // console.log("Product ID:", productID);

    if (productFound[0]) {
        res.json({message: "Here's the product you requested.", product: productFound[0]});
    } else {
        res.json({message: "A product with the ID " + productID + " couldn't be found." });
    }
});

// Return the products that matches the category in the request

app.get("/product/category/:categoryName", (req,res) => {
    let productCategory = req.params.categoryName;
    let productsFound = PRODUCTS.filter((product) => {
        console.log("Is the product found? ", product.category.includes(productCategory));
        console.log(product.category.join(",").toLowerCase());
        const regex = new RegExp(`\\b${productCategory}\\b`);
        return regex.test(product.category.join(",").toLowerCase());
    });

    // console.log("This is the product", product);

    // console.log("Product ID:", productID);

    if (productsFound.length >= 1) {
        res.json({message: "Here's the product you requested.", products: productsFound});
    } else {
        res.json({message: "No products in the category " + productCategory + " could be found." });
    }
});

// Return the products that matches the search term

app.get("/search/:searchTerm", (req,res) => {
    let searchTerm = req.params.searchTerm;
    let productsFound = PRODUCTS.filter((product) => {
        console.log("Is the product found? ", product.productName.includes(searchTerm));
        // console.log(product.category.join(",").toLowerCase());
        const regex = new RegExp(`\\b${searchTerm}\\b`);
        return regex.test(product.productName.toLowerCase());
    });

    // console.log("This is the product", product);

    // console.log("Product ID:", productID);

    if (productsFound.length >= 1) {
        res.json({message: "Here's the product you requested.", products: productsFound});
    } else {
        res.json({message: "No products matching the search term were found. " + searchTerm + " could be found." });
    }
});

// Return the products that matches the filter < price

app.get("/filter/lowerPrice/:price", (req,res) => {
    let productPrice = req.params.price;
    let productsFound = PRODUCTS.filter((product) => {
        return product.price < productPrice;
    });

    // console.log("This is the product", product);

    // console.log("Product ID:", productID);

    if (productsFound.length >= 1) {
        res.json({message: "Here's the product you requested.", products: productsFound});
    } else {
        res.json({message: `There are no products matching < ${productPrice} found.`});
    }
});

// Return the products that matches the filter > price

app.get("/filter/higherPrice/:price", (req,res) => {
    let productPrice = req.params.price;
    let productsFound = PRODUCTS.filter((product) => {
        return product.price > productPrice;
    });

    // console.log("This is the product", product);

    // console.log("Product ID:", productID);

    if (productsFound.length >= 1) {
        res.json({message: "Here's the product you requested.", products: productsFound});
    } else {
        res.json({message: `There are no products matching > ${productPrice} found.`});
    }
});

app.listen(PORT, () => {
    console.log("Server running at port:", PORT);
});





// **1.2 Dynamic Routes & Query Parameters**

// 📌 **Task**: Create routes that accept URL parameters and query strings.

// 🔧 **Concepts Covered**: req.params, req.query, dynamic routing.

// 🛠 **Steps**:

// •	Define a route like GET /products/:id that retrieves a product by ID (req.params).

// •	Add a GET /search route that filters results using query parameters (req.query).

// •	Send different responses based on the inputs.

// 💡 **Use Case**: Filtering e-commerce products based on price, category, or search term.