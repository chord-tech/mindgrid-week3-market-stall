# Thread & Style Boutique – Inventory Management System

A simple inventory management system built with HTML, CSS, and JavaScript for a fictional fabric and clothing store.

## What it does

Thread & Style Boutique helps manage a small shop's product inventory through a simple web interface.

The application includes:

- **Product Inventory:** Displays products with their names, prices, and available quantities.
- **Total Stock Value:** Automatically calculates the total value of all products in stock using their prices and quantities. All prices are displayed in Nigerian Naira (₦).
- **Low-Stock Warning:** Automatically displays a warning when a product's quantity falls below 5.
- **Add-Product Form:** Allows users to add new products by entering a product name, price, and quantity.
- **Form Validation:** Checks for empty fields, invalid prices, negative values, and quantities that are not whole numbers.
- **Automatic Updates:** Refreshes the inventory and recalculates the total stock value whenever a new product is added.

## How to use it

You can run the application locally without installing any additional software.

1. Download or clone this repository to your computer.
2. Open the project folder.
3. Locate the `index.html` file.
4. Double-click `index.html` to open it in your web browser.
5. View the existing inventory and total stock value.
6. Use the add-product form to enter a new product, its price, and quantity.
7. Submit the form to see the updated inventory.

**Note:** Products added through the form are stored in the JavaScript inventory array while the page is running. They are not permanently saved, so refreshing the page restores the original inventory.

https://chord-tech.github.io/mindgrid-week3-market-stall/

## What I learned

While building this project, I strengthened my understanding of JavaScript and how it interacts with HTML elements.

Some of the concepts I practised include:

- Working with arrays of objects to represent product inventory.
- Using `for...of` loops to iterate through products and calculate stock value.
- Creating and manipulating HTML elements with the DOM.
- Writing reusable functions to organize application logic.
- Handling form submissions and preventing default browser behaviour.
- Using conditional statements for low-stock warnings.
- Validating user input before processing data.
- Updating webpage content dynamically without reloading the page.

**AI-use note:** ChatGPT was used as a learning and coding assistant during this project. In an earlier conversation, it helped explain JavaScript concepts, guide the implementation of the inventory calculator, provide code examples, and review the solution against the assignment requirements. I also used ChatGPT to understand the code and work through implementation decisions. 

## Screenshot

![Phone view at 375px after adding a product](screenshots/phone-after-add.png)

![Laptop view after adding a product](screenshots/laptop-after-add.png)