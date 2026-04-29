// =====================================================
// UrbanSprout JavaScript interactions
// Includes dynamic DOM updates, product filtering,
// modal popup behavior, and form validation.
// =====================================================

/*
Test cases:
1. Navigation links should open the correct pages across the site.
2. Search filter should update products dynamically without reload.
3. Add to Cart buttons should show a modal popup.
4. Feedback form validation should catch empty fields and invalid email.
5. Feedback submission should show a success modal and reset form.
6. Blog toggle buttons should hide and reveal content sections.
7. Pages should remain readable and responsive on mobile screens.
*/

const products = [
    {
        name: "Seed Starter Kit",
        image: "images/seedkit.svg",
        actual: 1200,
        discounted: 850,
        description: "A beginner-friendly kit with soil pods, seeds, and planting guidance."
    },
    {
        name: "Compact Planter",
        image: "images/planter.svg",
        actual: 1599,
        discounted: 1199,
        description: "Modern planter with drainage support for balconies and windowsills."
    },
    {
        name: "Garden Tool Set",
        image: "images/tools.svg",
        actual: 899,
        discounted: 650,
        description: "Durable hand tools for pruning, planting, and soil mixing."
    },
    {
        name: "Smart Soil Sensor",
        image: "images/sensor.svg",
        actual: 1800,
        discounted: 1450,
        description: "Monitor moisture, light, and temperature for healthy plants."
    },
    {
        name: "Hydroponic Tray",
        image: "images/hydroponics.svg",
        actual: 2200,
        discounted: 1750,
        description: "Soilless system for fast-growing herbs and leafy greens."
    },
    {
        name: "Vertical Grow Rack",
        image: "images/planter.svg",
        actual: 2500,
        discounted: 1999,
        description: "Space-saving rack for multiple plants in small city homes."
    }
];

let currentProducts = products.slice();

// =====================================================
// Show a modal popup message
// =====================================================
function showModal(message) {
    const modalRoot = document.getElementById('modal-root') || document.body;
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    const modalBox = document.createElement('div');
    modalBox.className = 'modal-box';

    const text = document.createElement('p');
    text.textContent = message;

    const closeButton = document.createElement('button');
    closeButton.textContent = 'Close';
    closeButton.onclick = () => overlay.remove();

    modalBox.appendChild(text);
    modalBox.appendChild(closeButton);
    overlay.appendChild(modalBox);
    modalRoot.appendChild(overlay);
}

// =====================================================
// Add a product to cart and show popup
// =====================================================
function showPopup(productName) {
    showModal(`Added "${productName}" to cart.`);
}

// =====================================================
// Build the product grid dynamically
// =====================================================
function loadProducts() {
    const container = document.getElementById('product-container');
    if (!container) {
        return;
    }

    container.innerHTML = '';

    currentProducts.forEach((product) => {
        const card = document.createElement('article');
        card.className = 'product-card';

        const image = document.createElement('img');
        image.src = product.image;
        image.alt = product.name;

        const title = document.createElement('h3');
        title.textContent = product.name;

        const description = document.createElement('p');
        description.textContent = product.description;

        const price = document.createElement('div');
        price.className = 'product-price';
        price.innerHTML = `<del>Rs. ${product.actual}</del> <strong>Rs. ${product.discounted}</strong>`;

        const button = document.createElement('button');
        button.textContent = 'Add to Cart';
        button.onclick = () => showPopup(product.name);

        card.append(image, title, description, price, button);
        container.appendChild(card);
    });
}

// =====================================================
// Filter product cards dynamically by text input
// =====================================================
function filterProducts() {
    const queryEl = document.getElementById('product-search');
    if (!queryEl) {
        return;
    }

    const query = queryEl.value.trim().toLowerCase();
    currentProducts = products.filter((product) => {
        return (
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        );
    });

    loadProducts();
}

// =====================================================
// Toggle blog section visibility
// =====================================================
function toggleBlogSection(sectionId) {
    const panel = document.getElementById(sectionId);
    if (!panel) return;
    panel.classList.toggle('hidden');
}

// =====================================================
// Validate feedback form and show dynamic alerts
// =====================================================
function validateFeedbackForm(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const rating = document.getElementById('rating').value;
    const notice = document.getElementById('feedback-notice');

    notice.textContent = '';

    if (!name || !email || !message || !rating) {
        notice.textContent = 'Please complete all fields before submitting.';
        return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        notice.textContent = 'Please enter a valid email address.';
        return false;
    }

    showModal(`Thank you, ${name}! Your feedback has been received.`);
    document.getElementById('feedback-form').reset();
    return false;
}

// =====================================================
// Validate the contact form on the contact page
// =====================================================
function validateContactForm(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const notice = document.getElementById('contact-notice');

    notice.textContent = '';

    if (!name || !email || !message) {
        notice.textContent = 'Please complete all fields before sending your message.';
        return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        notice.textContent = 'Please enter a valid email address.';
        return false;
    }

    showModal(`Thanks, ${name}! We received your message and will reply soon.`);
    document.getElementById('contact-form').reset();
    return false;
}

// =====================================================
// Set active navigation link and initialize page behavior
// =====================================================
function setActiveNavLink() {
    const path = window.location.pathname.split('/').pop();
    document.querySelectorAll('.navbar a').forEach((link) => {
        if (link.getAttribute('href') === path) {
            link.classList.add('active');
        }
    });
}

function initPage() {
    setActiveNavLink();
    loadProducts();
}

document.addEventListener('DOMContentLoaded', initPage);
