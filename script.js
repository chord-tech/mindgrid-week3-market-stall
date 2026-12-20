
// ==========================================
// THREAD & STYLE BOUTIQUE
// Inventory Management System
// ==========================================


// 1. PRODUCT INVENTORY

const products = [
    { name: "Ankara fabric (6 yards)", price: 8500, quantity: 12 },
    { name: "Lace fabric (5 yards)", price: 15000, quantity: 4 },
    { name: "Aso-oke set", price: 25000, quantity: 3 },
    { name: "Adire fabric (6 yards)", price: 6500, quantity: 9 },
    { name: "Plain cotton (per yard)", price: 3500, quantity: 20 },
    { name: "Buttons (pack)", price: 500, quantity: 40 },
    { name: "Zipper", price: 300, quantity: 2 },
    { name: "Sewing thread", price: 400, quantity: 30 },
    { name: "Gele (head tie)", price: 4500, quantity: 6 },
    { name: "Measuring tape", price: 700, quantity: 4 }
];


// 2. SELECT HTML ELEMENTS

const productList = document.querySelector("#product-list");
const totalValue = document.querySelector("#total-value");

const productForm = document.querySelector("#product-form");
const productName = document.querySelector("#product-name");
const productPrice = document.querySelector("#product-price");
const productQuantity = document.querySelector("#product-quantity");

const message = document.querySelector("#message");


// 3. NAIRA FORMATTER

function naira(amount) {
    return "₦" + amount.toLocaleString("en-NG");
}


// 4. RENDER FUNCTION

function render() {

    // Clear the previous product display
    productList.replaceChildren();

    // Start the total stock value at zero
    let total = 0;

    // Loop through every product
    for (const product of products) {

        // Calculate total stock value
        total += product.price * product.quantity;

        // Create a product card
        const card = document.createElement("article");
        card.classList.add("product-card");

        // Create product name
        const name = document.createElement("h3");
        name.textContent = product.name;

        // Create product price
        const price = document.createElement("p");
        price.textContent = "Price: " + naira(product.price);

        // Create product quantity
        const quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + product.quantity;

        // Add product details to card
        card.append(name, price, quantity);

        // Check if product is low in stock
        if (product.quantity < 5) {

            const stockWarning = document.createElement("p");

            stockWarning.textContent = "⚠ Low Stock!";
            stockWarning.classList.add("low-stock");

            card.append(stockWarning);
        }

        // Display card on webpage
        productList.append(card);
    }

    // Display updated stock value
    totalValue.textContent = naira(total);
}


// 5. FORM SUBMISSION AND VALIDATION

productForm.addEventListener("submit", function(event) {

    // Prevent the browser from reloading the page
    event.preventDefault();

    // Clear previous messages
    message.textContent = "";
    message.classList.remove("success", "error");

    // Read values from the form
    const name = productName.value.trim();
    const priceInput = productPrice.value.trim();
    const quantityInput = productQuantity.value.trim();

    // Convert numerical inputs
    const price = Number(priceInput);
    const quantity = Number(quantityInput);


    // VALIDATION 1: Empty product name

    if (name === "") {
        message.textContent = "Please enter a product name.";
        message.classList.add("error");
        return;
    }


    // VALIDATION 2: Empty price

    if (priceInput === "") {
        message.textContent = "Please enter a product price.";
        message.classList.add("error");
        return;
    }


    // VALIDATION 3: Invalid or negative price

    if (!Number.isFinite(price) || price < 0) {
        message.textContent = "Price must be a valid, non-negative number.";
        message.classList.add("error");
        return;
    }


    // VALIDATION 4: Empty quantity

    if (quantityInput === "") {
        message.textContent = "Please enter a product quantity.";
        message.classList.add("error");
        return;
    }


    // VALIDATION 5: Invalid or negative quantity

    if (!Number.isInteger(quantity) || quantity < 0) {
        message.textContent = "Quantity must be a non-negative whole number.";
        message.classList.add("error");
        return;
    }


    // 6. ADD PRODUCT TO INVENTORY

    products.push({
        name: name,
        price: price,
        quantity: quantity
    });


    // 7. UPDATE THE WEBPAGE

    render();


    // 8. DISPLAY SUCCESS MESSAGE

    message.textContent = name + " added successfully!";
    message.classList.add("success");


    // 9. CLEAR THE FORM

    productForm.reset();

});


// 10. INITIAL PAGE RENDER

render();
