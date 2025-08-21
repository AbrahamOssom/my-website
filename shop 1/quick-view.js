//getting the document through from url
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');//using everything after the ? in the url as id

//checking two things to match. first our global products object and the productId from the url
if (productId && products[productId]) {
    const product = products[productId];//getting the product from the products object using the productId  

    //fill in the product details in the HTML
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-category").textContent = product.category;
    document.getElementById("product-image").src = product.image;
    document.getElementById("product-price").textContent = product.price;

    //for read more functionality
    const desc = product.description;
    const shortLength = 100;
    // Splitting the description into short and more parts
    const shortDesc = desc.length > shortLength ? desc.substring(0, shortLength) : desc;
    const moreDesc = desc.length > shortLength ? desc.substring(shortLength) : '';
    // Setting the short and more description in the HTML
    document.getElementById("short-desc").textContent = shortDesc;
    document.getElementById("more-desc").textContent = moreDesc;
    document.getElementById("read-more-btn").style.display = moreDesc ? "inline" : "none";

    // Add event listener for read more button
    document.getElementById("read-more-btn").addEventListener("click", function () {
        const moreText = document.getElementById("more-desc");
        const dots = document.getElementById("dots");

        //if the extra text is hidden, show it and change the button text to "Read less"
        //if the extra text is shown, hide it and change the button text to "Read
        if (moreText.style.display === "none") {
            moreText.style.display = "inline";
            dots.style.display = "none";
            this.textContent = "Read less";
        } else {
            moreText.style.display = "none";
            dots.style.display = "inline";
            this.textContent = "Read more";
        }
    });

    //this part loads the cart from localStorage and adds the product to the cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Check if the product is already in the cart
    //work in progress
    //logic to load up cart pageon users prescribed quantity
    document.getElementById('add-to-cart').addEventListener('click', () => {
        const cartProduct = {
            name: product.name,
            price: parseFloat(product.price),
            quantity: 1
        };
        cart.push(cartProduct);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
    });

} else {
    document.getElementById("product-view").innerHTML = "<h2>Product not found!</h2>";
}

function updateCartCount() {
    const countEl = document.querySelector('.cart-count');
    if (countEl) countEl.textContent = JSON.parse(localStorage.getItem('cart')).length;
}
updateCartCount();
