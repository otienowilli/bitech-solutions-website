// =====================
// Global Variables & Initialization
// =====================
let cart = [];

// Load cart from localStorage on page load
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    updateCartCount();
    initializePage();
    initializeHamburgerMenu();
});

// =====================
// Hamburger Menu
// =====================
function initializeHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// =====================
// Cart Functionality
// =====================
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(count => {
        count.textContent = cart.length;
    });
}

function addToCart(name, price, category) {
    const item = {
        id: Date.now(),
        name: name,
        price: parseFloat(price),
        category: category
    };

    cart.push(item);
    saveCart();
    showNotification('Item added to cart!');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== parseInt(id));
    saveCart();
    renderCart();
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background-color: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// =====================
// Page-Specific Initialization
// =====================
function initializePage() {
    const path = window.location.pathname;

    // Services page - Add to cart buttons
    if (path.includes('services.html')) {
        initializeServicesPage();
    }

    // Cart page
    if (path.includes('cart.html')) {
        renderCart();
    }

    // Checkout page
    if (path.includes('checkout.html')) {
        renderCheckoutSummary();
        initializeCheckoutForm();
    }

    // Contact page
    if (path.includes('contact.html')) {
        initializeContactForm();
    }
}

// =====================
// Services Page
// =====================
function initializeServicesPage() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            const price = this.getAttribute('data-price');
            const category = this.getAttribute('data-category');

            addToCart(name, price, category);
        });
    });
}

// =====================
// Cart Page


function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const tax = 0; // No tax for now
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toLocaleString()}`;
    document.getElementById('tax').textContent = `$${tax.toLocaleString()}`;
    document.getElementById('total').textContent = `$${total.toLocaleString()}`;
}

// Navigate to checkout
if (document.getElementById('checkoutBtn')) {
    document.getElementById('checkoutBtn').addEventListener('click', function() {
        if (cart.length > 0) {
            window.location.href = 'checkout.html';
        }
    });
}

// =====================
// Checkout Page
// =====================
function renderCheckoutSummary() {
    const orderItemsContainer = document.getElementById('orderItems');

    if (!orderItemsContainer) return;

    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    orderItemsContainer.innerHTML = '';
    cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <div class="order-item-name">${item.name}</div>
            <div class="order-item-category">${item.category}</div>
            <div class="order-item-price">$${item.price.toLocaleString()}</div>
        `;
        orderItemsContainer.appendChild(orderItem);
    });

    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const total = subtotal;

    document.getElementById('orderSubtotal').textContent = `$${subtotal.toLocaleString()}`;
    document.getElementById('orderTotal').textContent = `$${total.toLocaleString()}`;
}

function initializeCheckoutForm() {
    const checkoutForm = document.getElementById('checkoutForm');

    if (!checkoutForm) return;

    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Collect form data
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            companyName: document.getElementById('companyName').value,
            industry: document.getElementById('industry').value,
            companySize: document.getElementById('companySize').value,
            startDate: document.getElementById('startDate').value,
            additionalInfo: document.getElementById('additionalInfo').value,
            services: cart,
            timestamp: Date.now()
        };

        // Save to localStorage for admin panel
        const quotes = JSON.parse(localStorage.getItem('quoteRequests') || '[]');
        quotes.push(formData);
        localStorage.setItem('quoteRequests', JSON.stringify(quotes));

        console.log('Quote Request:', formData);

        // Show success message
        const messageDiv = document.getElementById('checkoutMessage');
        messageDiv.className = 'form-message success';
        messageDiv.textContent = 'Thank you for your quote request! We will contact you within 24 hours.';

        // Clear cart
        cart = [];
        saveCart();

        // Redirect to home page after 3 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 3000);
    });
}

// =====================
// Contact Form
// =====================
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Collect form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            company: document.getElementById('company').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value,
            timestamp: Date.now()
        };

        // Save to localStorage for admin panel
        const contacts = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        contacts.push(formData);
        localStorage.setItem('contactMessages', JSON.stringify(contacts));

        console.log('Contact Form:', formData);

        // Show success message
        const messageDiv = document.getElementById('formMessage');
        messageDiv.className = 'form-message success';
        messageDiv.textContent = 'Thank you for your message! We will get back to you soon.';

        // Reset form
        contactForm.reset();

        // Hide message after 5 seconds
        setTimeout(() => {
            messageDiv.className = 'form-message';
        }, 5000);
    });
}

// =====================
// CSS Animations
// =====================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// =====================
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        emptyCart.style.display = 'block';
        checkoutBtn.disabled = true;
    } else {
        cartItemsContainer.style.display = 'flex';
        emptyCart.style.display = 'none';
        checkoutBtn.disabled = false;

        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const cartItem = createCartItemElement(item);
            cartItemsContainer.appendChild(cartItem);
        });

        updateCartSummary();
    }
}

function createCartItemElement(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
        <div class="cart-item-info">
            <h3>${item.name}</h3>
            <p class="cart-item-category">${item.category}</p>
        </div>
        <div class="cart-item-price">$${item.price.toLocaleString()}</div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
    `;
    return div;
}
