// ========================================
// STRIKEGEAR - COMPLETE SCRIPT.JS
// ========================================

// ========================================
// 1. CART MANAGEMENT (localStorage)
// ========================================
function getCart() {
    const cart = localStorage.getItem('strikegear_cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('strikegear_cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBadges = document.querySelectorAll('.cart-count');
    cartBadges.forEach(badge => {
        if (badge) badge.textContent = totalItems;
    });
}

function addToCart(name, price, img) {
    let cart = getCart();
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: parseFloat(price),
            img: img || '',
            quantity: 1
        });
    }
    
    saveCart(cart);
    showToast(`✅ ${name} added to cart!`, 'success');
}

// ========================================
// 2. TOAST NOTIFICATION
// ========================================
let activeToast = null;

function showToast(message, type) {
    if (activeToast) {
        activeToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    activeToast = toast;
    
    setTimeout(() => {
        toast.classList.add('fade-out');
    }, 2500);
    
    setTimeout(() => {
        if (toast.parentNode) toast.remove();
        if (activeToast === toast) activeToast = null;
    }, 3000);
}

// ========================================
// 3. SCROLL REVEAL
// ========================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    revealElements.forEach(el => {
        el.classList.add('animate');
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    
    revealElements.forEach(el => observer.observe(el));
}

// ========================================
// 4. PRODUCTS DATA (12 products)
// ========================================
const allProducts = [
    { name: 'Elite Jersey', price: 59.99, category: 'Tops', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop', badge: { class: 'sale', label: 'SALE' } },
    { name: 'Compression Tee', price: 39.99, category: 'Tops', img: 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=300&fit=crop', badge: { class: '', label: '' } },
    { name: 'Training Shorts', price: 34.99, category: 'Bottoms', img: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=400&h=300&fit=crop', badge: { class: 'sale', label: 'SALE' } },
    { name: 'Legacy Joggers', price: 69.99, category: 'Bottoms', img: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=300&fit=crop', badge: { class: '', label: '' } },
    { name: 'Apex Runners', price: 119.99, category: 'Footwear', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop', badge: { class: 'bestseller', label: 'BESTSELLER' } },
    { name: 'Trainer 2.0', price: 99.99, category: 'Footwear', img: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=300&fit=crop', badge: { class: 'new', label: 'NEW' } },
    { name: 'Gym Bag', price: 49.99, category: 'Accessories', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop', badge: { class: '', label: '' } },
    { name: 'Elite Cap', price: 24.99, category: 'Accessories', img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=300&fit=crop', badge: { class: 'new', label: 'NEW' } },
    { name: 'Pro Hoodie', price: 89.99, category: 'Tops', img: 'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=400&h=300&fit=crop', badge: { class: 'bestseller', label: 'BESTSELLER' } },
    { name: 'Speed Shorts', price: 44.99, category: 'Bottoms', img: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=300&fit=crop', badge: { class: 'sale', label: 'SALE' } },
    { name: 'Running Shoes', price: 129.99, category: 'Footwear', img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=300&fit=crop', badge: { class: '', label: '' } },
    { name: 'Water Bottle', price: 19.99, category: 'Accessories', img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop', badge: { class: '', label: '' } }
];

// ========================================
// 5. SHOP PAGE FUNCTIONS
// ========================================
function renderShopProducts(category = 'all', sortBy = 'default') {
    const grid = document.getElementById('shopProductsGrid');
    const spinner = document.getElementById('loadingSpinner');
    const productCountSpan = document.getElementById('productCount');
    
    if (!grid) return;
    
    if (spinner) spinner.style.display = 'flex';
    
    setTimeout(() => {
        let filtered = category === 'all' 
            ? [...allProducts] 
            : allProducts.filter(p => p.category === category);
        
        if (sortBy === 'price-asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-desc') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'name-az') {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        }
        
        const html = filtered.map(p => {
            const badgeHtml = p.badge.label 
                ? `<div class="product-badge ${p.badge.class}">${p.badge.label}</div>` 
                : '';
            return `
                <div class="product-card">
                    ${badgeHtml}
                    <div class="product-img-wrap">
                        <img src="${p.img}" alt="${p.name}" loading="lazy">
                    </div>
                    <div class="product-info">
                        <h3>${p.name}</h3>
                        <p class="price">$${p.price.toFixed(2)}</p>
                        <button class="btn-primary add-to-cart"
                            data-name="${p.name}"
                            data-price="${p.price}"
                            data-img="${p.img}">Add to Cart</button>
                    </div>
                </div>
            `;
        }).join('');
        
        grid.innerHTML = html;
        
        if (spinner) spinner.style.display = 'none';
        if (productCountSpan) {
            productCountSpan.textContent = `Showing ${filtered.length} products`;
        }
        
        document.querySelectorAll('#shopProductsGrid .add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                addToCart(btn.dataset.name, btn.dataset.price, btn.dataset.img);
            });
        });
    }, 100);
}

function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    let currentCategory = 'all';
    let currentSort = 'default';
    
    if (filterBtns.length === 0) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderShopProducts(currentCategory, currentSort);
        });
    });
    
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderShopProducts(currentCategory, currentSort);
        });
    }
}

function initShopSearch() {
    const searchInput = document.getElementById('shopSearch');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const productCards = document.querySelectorAll('#shopProductsGrid .product-card');
        let visibleCount = 0;
        
        productCards.forEach(card => {
            const productName = card.querySelector('.product-info h3')?.textContent.toLowerCase() || '';
            if (productName.includes(searchTerm)) {
                card.style.display = '';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        const productCountSpan = document.getElementById('productCount');
        if (productCountSpan) {
            productCountSpan.textContent = `Showing ${visibleCount} products`;
        }
    });
}

function initShopSort() {
    const sortSelect = document.getElementById('sortSelect');
    if (!sortSelect) return;
    
    sortSelect.addEventListener('change', () => {
        const currentFilter = document.querySelector('.filter-btn.active')?.dataset.category || 'all';
        renderShopProducts(currentFilter, sortSelect.value);
    });
}

// ========================================
// 6. CART PAGE FUNCTIONS
// ========================================
function renderCartPage() {
    const container = document.getElementById('cartItemsList');
    if (!container) return;
    
    const cart = getCart();
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <a href="shop.html" class="btn-primary" style="margin-top: 1rem; display: inline-block;">Start Shopping</a>
            </div>
        `;
        updateCartSummary();
        return;
    }
    
    const cartHtml = cart.map((item, index) => `
        <div class="cart-item" data-index="${index}">
            <div class="product-img-wrap" style="width: 80px; height: 80px; margin: 0;">
                <img src="${item.img || 'https://placehold.co/80x80/0D0D0D/FFFFFF?text=Product'}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
            </div>
            <div class="quantity-controls">
                <button class="qty-minus" data-name="${item.name}">-</button>
                <span>${item.quantity}</span>
                <button class="qty-plus" data-name="${item.name}">+</button>
            </div>
            <div class="cart-item-total">
                <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
            <button class="remove-item" data-name="${item.name}">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `).join('');
    
    container.innerHTML = cartHtml;
    updateCartSummary();
    attachCartEvents();
}

function attachCartEvents() {
    document.querySelectorAll('.qty-plus').forEach(btn => {
        btn.removeEventListener('click', handleQtyPlus);
        btn.addEventListener('click', handleQtyPlus);
    });
    
    document.querySelectorAll('.qty-minus').forEach(btn => {
        btn.removeEventListener('click', handleQtyMinus);
        btn.addEventListener('click', handleQtyMinus);
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.removeEventListener('click', handleRemoveItem);
        btn.addEventListener('click', handleRemoveItem);
    });
}

function handleQtyPlus(e) {
    let cart = getCart();
    const item = cart.find(i => i.name === e.currentTarget.dataset.name);
    if (item) {
        item.quantity++;
        saveCart(cart);
        renderCartPage();
    }
}

function handleQtyMinus(e) {
    let cart = getCart();
    const itemIndex = cart.findIndex(i => i.name === e.currentTarget.dataset.name);
    if (itemIndex !== -1) {
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity--;
            saveCart(cart);
            renderCartPage();
        }
    }
}

function handleRemoveItem(e) {
    let cart = getCart();
    cart = cart.filter(i => i.name !== e.currentTarget.dataset.name);
    saveCart(cart);
    renderCartPage();
}

function updateCartSummary() {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

let promoApplied = false;

function initPromoCode() {
    const applyBtn = document.getElementById('applyPromo');
    if (!applyBtn) return;
    
    applyBtn.addEventListener('click', () => {
        const promoInput = document.getElementById('promoInput');
        const promoSuccess = document.getElementById('promoSuccess');
        const promoError = document.getElementById('promoError');
        
        if (!promoInput) return;
        
        const code = promoInput.value.trim().toUpperCase();
        
        if (code === 'STRIKE20' && !promoApplied) {
            promoApplied = true;
            const cart = getCart();
            const subtotal = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
            const discount = subtotal * 0.2;
            const afterDiscount = subtotal - discount;
            const tax = afterDiscount * 0.08;
            const total = afterDiscount + tax;
            
            if (promoSuccess) {
                promoSuccess.style.display = 'block';
                promoSuccess.textContent = '✅ STRIKE20 applied! 20% off';
            }
            if (promoError) promoError.style.display = 'none';
            
            const subtotalEl = document.getElementById('subtotal');
            const taxEl = document.getElementById('tax');
            const totalEl = document.getElementById('total');
            
            if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
            if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
            if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
            
            showToast('🎉 Promo code applied! 20% off your order.', 'success');
            promoInput.value = '';
        } else if (code === 'STRIKE20' && promoApplied) {
            if (promoError) {
                promoError.textContent = '❌ Promo code already applied';
                promoError.style.display = 'block';
            }
            if (promoSuccess) promoSuccess.style.display = 'none';
        } else {
            if (promoError) {
                promoError.textContent = '❌ Invalid promo code';
                promoError.style.display = 'block';
            }
            if (promoSuccess) promoSuccess.style.display = 'none';
        }
    });
}

function initClearCart() {
    const clearBtn = document.getElementById('clearCartBtn');
    if (!clearBtn) return;
    
    clearBtn.addEventListener('click', () => {
        if (confirm('Remove all items from cart?')) {
            localStorage.removeItem('strikegear_cart');
            promoApplied = false;
            renderCartPage();
            updateCartCount();
            showToast('🗑 Cart cleared successfully', 'success');
        }
    });
}

function initCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (!checkoutBtn) return;
    
    checkoutBtn.addEventListener('click', () => {
        showToast('🚀 Checkout coming soon!', 'error');
    });
}

// ========================================
// 7. CONTACT PAGE FUNCTIONS
// ========================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('contactName')?.value.trim() || '';
        const email = document.getElementById('contactEmail')?.value.trim() || '';
        const subject = document.getElementById('contactSubject')?.value.trim() || '';
        const message = document.getElementById('messageTextarea')?.value.trim() || '';
        
        let isValid = true;
        
        const nameError = document.getElementById('nameError');
        if (name === '') {
            if (nameError) nameError.textContent = 'Full name is required';
            isValid = false;
        } else if (nameError) {
            nameError.textContent = '';
        }
        
        const emailError = document.getElementById('emailError');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '' || !emailRegex.test(email)) {
            if (emailError) emailError.textContent = 'Valid email address is required';
            isValid = false;
        } else if (emailError) {
            emailError.textContent = '';
        }
        
        const subjectError = document.getElementById('subjectError');
        if (subject === '') {
            if (subjectError) subjectError.textContent = 'Subject is required';
            isValid = false;
        } else if (subjectError) {
            subjectError.textContent = '';
        }
        
        const messageError = document.getElementById('messageError');
        if (message === '') {
            if (messageError) messageError.textContent = 'Message cannot be empty';
            isValid = false;
        } else if (messageError) {
            messageError.textContent = '';
        }
        
        if (isValid) {
            contactForm.style.display = 'none';
            const successCard = document.getElementById('successCard');
            if (successCard) successCard.style.display = 'block';
            showToast('✅ Message sent! We\'ll be in touch soon.', 'success');
            contactForm.reset();
        }
    });
}

function initCharCounter() {
    const messageTextarea = document.getElementById('messageTextarea');
    const charCounter = document.getElementById('charCounter');
    
    if (!messageTextarea || !charCounter) return;
    
    messageTextarea.addEventListener('input', () => {
        const length = messageTextarea.value.length;
        charCounter.textContent = `${length} / 500 characters`;
        charCounter.style.color = length > 500 ? '#E01010' : '#888';
    });
}

// ========================================
// 8. FAQ PAGE FUNCTIONS
// ========================================
function initFaq() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                faqItems.forEach(i => i.classList.remove('active'));
                if (!isActive) item.classList.add('active');
            });
        }
    });
}

function initFaqSearch() {
    const faqSearch = document.getElementById('faqSearch');
    if (!faqSearch) return;
    
    faqSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const questionText = item.querySelector('.faq-question')?.textContent.toLowerCase() || '';
            if (questionText.includes(searchTerm)) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
}

// ========================================
// 9. NEWSLETTER
// ========================================
function initNewsletter() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        if (emailInput) emailInput.value = '';
        showToast('🎉 You\'re in the crew! Check your inbox.', 'success');
    });
}

// ========================================
// 10. HAMBURGER MENU
// ========================================
function initHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
}

// ========================================
// 11. ACTIVE NAV LINK
// ========================================
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ========================================
// 12. ANIMATED NUMBER COUNTER (About Page)
// ========================================
function animateCounter(el, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            el.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            el.textContent = target;
        }
    };
    
    requestAnimationFrame(updateCounter);
}

function initCounters() {
    const statNumbers = document.querySelectorAll('.stat-item h3[data-target]');
    if (statNumbers.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                animateCounter(el, target, 2000);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(el => observer.observe(el));
}

// ========================================
// 13. DOMContentLoaded - INIT EVERYTHING
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    initHamburger();
    setActiveNav();
    initScrollReveal();
    initNewsletter();
    initCounters();
    
    const page = window.location.pathname;
    
    // Shop Page
    if (page.includes('shop.html')) {
        renderShopProducts('all', 'default');
        initFilters();
        initShopSearch();
        initShopSort();
    }
    
    // Cart Page
    if (page.includes('cart.html')) {
        renderCartPage();
        initPromoCode();
        initClearCart();
        initCheckout();
    }
    
    // Contact Page
    if (page.includes('contact.html')) {
        initContactForm();
        initCharCounter();
    }
    
    // FAQ Page
    if (page.includes('faq.html')) {
        initFaq();
        initFaqSearch();
    }
    
    // Homepage Add to Cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(btn.dataset.name, btn.dataset.price, btn.dataset.img);
        });
    });
});

// ========================================
// EXPORT FOR GLOBAL USE
// ========================================
window.getCart = getCart;
window.saveCart = saveCart;
window.updateCartCount = updateCartCount;
window.addToCart = addToCart;
window.showToast = showToast;
window.renderCartPage = renderCartPage;
window.renderShopProducts = renderShopProducts;