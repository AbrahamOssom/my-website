//document object model
//browsers way of representing my entire page

//this rus so we can safely access elements without errors
document.addEventListener("DOMContentLoaded", () => {
  
  //displays elements that where rows will be and cost 
  const cartTableBody = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("cart-total");

  //we dont want dont want to run the code if the elements are not present
  if (!cartTableBody || !totalPriceEl) {
    console.error("Missing cart elements in HTML");
    return;
  }

  // Load cart from localStorage
  
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
  //removes items where price or quantity is not a number
  // Filter out any invalid items
  cart = cart.filter(item => item && !isNaN(item.price) && !isNaN(item.quantity));

  //clears  the table so it can be rebuilt fresh
  function renderCart() {
    cartTableBody.innerHTML = "";
    let total = 0;

    // Loop through each item in the cart and create a table row
    cart.forEach((item, index) => {
      // Ensure price and quantity are numbers, default to 0 if invalid
      const price = typeof item.price === 'number' ? item.price : 0;
      const quantity = typeof item.quantity === 'number' ? item.quantity : 1;
      const subtotal = price * quantity;
      total += subtotal;

      const row = document.createElement("tr"); //creates a new table
      // Fill the row with product details
      row.innerHTML = `
        <td>${item.name || "Unknown Product"}</td>
        <td>${quantity}</td>

        <td>Ghc ${price.toFixed(2)}</td>
        <td>Ghc ${subtotal.toFixed(2)}</td>
        <td><button class="remove-item" data-index="${index}">Remove</button></td>
      `;
      cartTableBody.appendChild(row);
    });

    totalPriceEl.textContent = `Ghc ${total.toFixed(2)}`;

    attachRemoveEvents();
  }


  function attachRemoveEvents() {

    //adds click event listeners to all remove buttons
    document.querySelectorAll(".remove-item").forEach(button => {
      button.addEventListener("click", () => {
        const index = parseInt(button.getAttribute("data-index"));

        // Ensure index is valid before removing. isnan is a rea number
        if (!isNaN(index) && index >= 0 && index < cart.length) {

          cart.splice(index, 1);//removing 1 item from the cart
          
          // Update localStorage so the removed item is reflected
          localStorage.setItem("cart", JSON.stringify(cart));
          renderCart();
        }
      });
    });
  }

  renderCart();
});