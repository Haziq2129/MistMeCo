// Checkout Page JavaScript
// Handles order display, payment selection, and success modal

// Get cart from localStorage
function getCart() {
    try {
        // Use the same key as script.js: 'mistmeco-cart'
        return JSON.parse(localStorage.getItem('mistmeco-cart')) || [];
    } catch (error) {
        console.error('Error loading cart:', error);
        return [];
    }
}

// Format category for display
function formatCategory(category) {
    const categoryMap = {
        'women': 'Women Perfume',
        'men': 'Men Perfume',
        'body-mist': 'Body Mist',
        'car-freshener': 'Car Freshener'
    };
    return categoryMap[category] || category;
}

// Calculate totals with shipping options
const STANDARD_SHIPPING_FEE = 7.00;
const EXPRESS_SHIPPING_FEE = 15.00;
const FREE_SHIPPING_THRESHOLD = 50.00;

function calculateTotals(cart, shippingMethod = 'standard') {
    const subtotal = cart.reduce((sum, item) => {
        // Cart items already have price property
        return sum + (item.price * item.quantity);
    }, 0);
    
    // Determine shipping fee
    let deliveryFee = 0;
    
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        // Free shipping for orders over RM50
        deliveryFee = 0;
    } else {
        // Apply shipping based on selected method
        deliveryFee = shippingMethod === 'express' ? EXPRESS_SHIPPING_FEE : STANDARD_SHIPPING_FEE;
    }
    
    const total = subtotal + deliveryFee;
    
    return { subtotal, deliveryFee, total };
}

// Render order items
function renderOrderItems() {
    const cart = getCart();
    const orderItemsContainer = document.getElementById('order-items');
    
    console.log('Cart data:', cart); // Debug log
    console.log('Cart length:', cart ? cart.length : 0); // Debug log
    
    if (!orderItemsContainer) {
        console.error('Order items container not found!');
        return;
    }
    
    if (!cart || cart.length === 0) {
        orderItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <div class="empty-cart-icon">🛒</div>
                <p class="empty-cart-text">Your cart is empty</p>
                <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
        
        // Update summary to show zero
        document.getElementById('summary-subtotal').textContent = 'RM0.00';
        document.getElementById('summary-total').textContent = 'RM7.00';
        return;
    }
    
    // Cart items already contain all product data (name, price, image, etc.)
    const itemsHtml = cart.map(item => {
        // The cart item already has all the product properties
        const itemTotal = item.price * item.quantity;
        const itemSize = item.size || '30ml'; // Default to 30ml if not specified
        
        return `
            <div class="order-item">
                <div class="order-item-image" style="background-image: url('${item.mainImage}');"></div>
                <div class="order-item-details">
                    <h3 class="order-item-name">${item.name}</h3>
                    <p class="order-item-category">${formatCategory(item.category)}</p>
                    <p class="order-item-size">Size: ${itemSize}</p>
                    <p class="order-item-price">RM${item.price.toFixed(2)} per unit</p>
                    <div class="order-item-quantity">
                        <span class="quantity-badge">Qty: ${item.quantity}</span>
                    </div>
                </div>
                <div class="order-item-total">
                    <span class="item-subtotal-label">Subtotal</span>
                    <span class="item-subtotal">RM${itemTotal.toFixed(2)}</span>
                </div>
            </div>
        `;
    }).join('');
    
    orderItemsContainer.innerHTML = itemsHtml;
    console.log('Order items rendered successfully'); // Debug log
    
    updateSummary(cart);
}

// Update payment summary
function updateSummary(cart) {
    const shippingMethod = document.querySelector('input[name="shipping"]:checked')?.value || 'standard';
    const { subtotal, deliveryFee, total } = calculateTotals(cart, shippingMethod);
    
    document.getElementById('summary-subtotal').textContent = `RM${subtotal.toFixed(2)}`;
    
    // Update delivery fee display
    const deliveryFeeElement = document.querySelector('.delivery-fee');
    if (deliveryFee === 0) {
        deliveryFeeElement.innerHTML = `<span style="color: #6f4e37; text-decoration: line-through;">RM${shippingMethod === 'express' ? EXPRESS_SHIPPING_FEE.toFixed(2) : STANDARD_SHIPPING_FEE.toFixed(2)}</span> <span style="color: var(--color-caramel); font-weight: 600;">FREE</span>`;
    } else {
        deliveryFeeElement.textContent = `RM${deliveryFee.toFixed(2)}`;
    }
    
    document.getElementById('summary-total').textContent = `RM${total.toFixed(2)}`;
    
    // Show/hide free shipping notification
    const freeShippingNote = document.getElementById('free-shipping-note');
    if (freeShippingNote) {
        if (subtotal >= FREE_SHIPPING_THRESHOLD) {
            freeShippingNote.style.display = 'block';
        } else {
            freeShippingNote.style.display = 'none';
        }
    }
}

// Generate random order number
function generateOrderNumber() {
    const prefix = 'MB';
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 9000) + 1000;
    return `${prefix}${year}${random}`;
}

// Show success modal
function showSuccessModal() {
    // Get form data
    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    
    const modal = document.getElementById('success-modal');
    const orderNumber = generateOrderNumber();
    
    // Set personalized message
    document.getElementById('customer-name-display').textContent = customerName;
    document.getElementById('customer-phone-display').textContent = customerPhone;
    document.getElementById('order-number').textContent = orderNumber;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Clear cart after successful order (use correct localStorage key)
    setTimeout(() => {
        localStorage.removeItem('mistmeco-cart');
        updateCartCount();
    }, 1000);
}

// Close success modal and redirect
function closeSuccessModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Redirect to home page
    window.location.href = 'index.html';
}

// Update cart count in navigation
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = totalItems;
    });
}

// Initialize checkout page
function initializeCheckoutPage() {
    // Render order items
    renderOrderItems();
    
    // Update cart count
    updateCartCount();
    
    // Add shipping method change listener
    const shippingRadios = document.querySelectorAll('input[name="shipping"]');
    shippingRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            const cart = getCart();
            updateSummary(cart);
        });
    });
    
    // Confirm order button with form validation
    const confirmBtn = document.getElementById('confirm-order-btn');
    const deliveryForm = document.getElementById('delivery-form');
    
    if (confirmBtn && deliveryForm) {
        confirmBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Check if cart has items
            const cart = getCart();
            if (!cart || cart.length === 0) {
                alert('Your cart is empty. Please add items before checkout.');
                return;
            }
            
            // Validate form
            if (!deliveryForm.checkValidity()) {
                // Trigger HTML5 validation messages
                deliveryForm.reportValidity();
                return;
            }
            
            // Get form values
            const customerName = document.getElementById('customer-name').value.trim();
            const customerPhone = document.getElementById('customer-phone').value.trim();
            const customerAddress = document.getElementById('customer-address').value.trim();
            const customerCity = document.getElementById('customer-city').value.trim();
            const customerPostcode = document.getElementById('customer-postcode').value.trim();
            const customerState = document.getElementById('customer-state').value;
            
            // Additional validation
            if (!customerName || !customerPhone || !customerAddress || !customerCity || !customerPostcode || !customerState) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Check if payment method is selected
            const selectedPayment = document.querySelector('input[name="payment"]:checked');
            if (!selectedPayment) {
                alert('Please select a payment method.');
                return;
            }
            
            // Check if shipping method is selected
            const selectedShipping = document.querySelector('input[name="shipping"]:checked');
            if (!selectedShipping) {
                alert('Please select a shipping method.');
                return;
            }
            
            // All validations passed, show success modal
            showSuccessModal();
        });
    }
    
    // Continue shopping button in success modal
    const continueShoppingBtn = document.getElementById('continue-shopping-btn');
    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', closeSuccessModal);
    }
    
    // Close modal on overlay click
    const successOverlay = document.querySelector('.success-modal-overlay');
    if (successOverlay) {
        successOverlay.addEventListener('click', closeSuccessModal);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeCheckoutPage);