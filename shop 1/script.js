//runs and ensures js safely manipulates elements without errors
document.addEventListener('DOMContentLoaded', function() {

  // Initialize empty cart if none exists
  if (!localStorage.getItem('cart')) {//if there is no cart saved in the browsers storage
    localStorage.setItem('cart', JSON.stringify([]));//prevents errors when trying to access the cart
  }

  // Update cart count on page load
  updateCartCount();

  // Set up event listeners for all add-to-cart buttons
  setupCartButtons();
});

function setupCartButtons() {
  // Remove all existing click handlers first
  document.querySelectorAll('.add-to-cart').forEach(button => {//finds all add to cart buttons
    button.removeEventListener('click', handleAddToCart);//removes any previous click handlers to prevent duplicates
    button.addEventListener('click', handleAddToCart);//adds a new click handler..i.e telling the browser whenever the button is clicked do something
  });
}
// Function to handle adding products to the cart
function handleAddToCart(event) {
  const button = event.currentTarget;//button that was clicked
  const productCard = button.closest('.product-card');//finds the closest parent element with the class product-card
  
  // Ensure productCard exists and creats the product object
  const product = {
    id: button.dataset.name || 'prod_' + Math.random().toString(36).substr(2, 9),
    name: productCard.querySelector('.name').textContent.trim(),
    price: parseFloat(productCard.querySelector('.current').textContent.replace('Ghc', '')) || 0,
    quantity: 1 // Always add exactly 1 item
  };

  addToCart(product);//send the product object to the addToCart function
}

function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  // Check if product already exists by matching by ID
  const existingItemIndex = cart.findIndex(item => item.id === product.id);
  
  if (existingItemIndex >= 0) {
    // Product exists - increment quantity
    cart[existingItemIndex].quantity += 1;
  } else {
    // New product - add to cart
    cart.push(product);
  }
  // Save updated cart to localStorage
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  
  // Show feedback
  //showFeedback(`${product.name} added to cart`);
}
//this part loads cart from storage,loops and sums the quantity
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  // Update the cart count element with total items
  const cartCountEl = document.querySelector('.cart-count');
  if (cartCountEl) {
    cartCountEl.textContent = totalItems;
    cartCountEl.classList.add('count-updated');
    setTimeout(() => cartCountEl.classList.remove('count-updated'), 300);
  }
}

function showFeedback(message) {
  // Remove existing feedback if any
  const existingFeedback = document.querySelector('.cart-feedback');
  // If feedback already exists, remove it to avoid duplicates
  if (existingFeedback) {
    existingFeedback.remove();
  }

  const feedback = document.createElement('div');
  feedback.className = 'cart-feedback';
  feedback.textContent = message;
  document.body.appendChild(feedback);

}