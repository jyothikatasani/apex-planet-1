document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const categoriesCarousel = document.getElementById('categories-carousel');
    const restaurantsGrid = document.getElementById('restaurants-grid');
    const dishesGrid = document.getElementById('dishes-grid');
    const reviewsGrid = document.getElementById('reviews-grid');
    const searchResultsGrid = document.getElementById('search-results-grid');
    const searchResultsSection = document.getElementById('search-results-section');
    const searchQueryDisplay = document.getElementById('search-query-display');

    const cartBtn = document.getElementById('cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.getElementById('close-cart');
    const overlay = document.getElementById('overlay');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartBadge = document.getElementById('cart-badge');
    const emptyCartState = document.getElementById('empty-cart-state');

    const navSearchInput = document.getElementById('nav-search-input');
    const heroSearchInput = document.getElementById('hero-search-input');
    const heroSearchBtn = document.getElementById('hero-search-btn');

    // Local State
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    // Initialize
    init();

    function init() {
        renderCategories();
        renderRestaurants(restaurants, restaurantsGrid);
        renderDishes();
        renderReviews();
        updateCartUI();
    }

    // ====== Render Functions ======

    function renderCategories() {
        categoriesCarousel.innerHTML = categories.map(cat => `
            <div class="category-card" data-id="${cat.id}">
                <img src="${cat.image}" alt="${cat.name}">
                <span>${cat.name}</span>
            </div>
        `).join('');
    }

    function renderRestaurants(data, container) {
        if (!container) return;

        if (data.length === 0) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-gray);">No restaurants found.</p>';
            return;
        }

        container.innerHTML = data.map(rest => {
            const isFav = favorites.includes(rest.id);
            const vegClass = rest.isVeg ? 'veg' : 'non-veg';

            return `
            <div class="card restaurant-card" data-id="${rest.id}">
                <div class="card-img-wrapper">
                    <img src="${rest.image}" alt="${rest.name}" class="card-img">
                    ${rest.discount ? `<span class="discount-badge">${rest.discount}</span>` : ''}
                    <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${rest.id}, this)">
                        <i class='bx ${isFav ? 'bxs-heart' : 'bx-heart'}'></i>
                    </button>
                </div>
                <div class="card-content">
                    <div class="card-title-row">
                        <h3 class="card-title">${rest.name}</h3>
                        <span class="rating-badge"><i class='bx bxs-star'></i> ${rest.rating}</span>
                    </div>
                    <div class="card-meta">
                        <span class="cuisine">${rest.cuisine}</span>
                        <span>${rest.priceForTwo} for two</span>
                    </div>
                    <div class="card-divider"></div>
                    <div class="delivery-info">
                        <i class='bx bx-time-five'></i>
                        <span>${rest.deliveryTime}</span>
                        <div style="flex:1;"></div>
                        <div class="veg-indicator ${vegClass}">
                            <div class="circle"></div>
                        </div>
                    </div>
                    <button class="add-btn" onclick="addRestaurantToCart(${rest.id})" style="width: 100%; margin-top: 15px; text-align: center; background-color: var(--primary-color); color: white; border: none;">Add to Cart</button>
                </div>
            </div>
            `;
        }).join('');
    }

    function renderDishes() {
        dishesGrid.innerHTML = dishes.map(dish => {
            return `
            <div class="dish-card" data-id="${dish.id}">
                <div class="dish-img-wrapper">
                    <img src="${dish.image}" alt="${dish.name}">
                </div>
                <div class="dish-info">
                    <div style="display:flex; justify-content:space-between; align-items:start;">
                        <h3 class="dish-title">${dish.name}</h3>
                        <div class="veg-indicator ${dish.isVeg ? 'veg' : 'non-veg'}">
                            <div class="circle"></div>
                        </div>
                    </div>
                    <div class="dish-price">$${dish.price.toFixed(2)}</div>
                    <button class="add-btn" onclick="addToCart(${dish.id})">Add to Cart</button>
                </div>
            </div>
            `;
        }).join('');
    }

    function renderReviews() {
        if (!reviewsGrid) return;
        reviewsGrid.innerHTML = reviews.map(review => {
            return `
            <div class="review-card">
                <div class="review-header">
                    <span class="reviewer">${review.author}</span>
                    <span class="review-date">${review.date}</span>
                </div>
                <div class="rating-badge" style="display:inline-flex; margin-bottom:10px; background:var(--primary-color);">
                    <i class='bx bxs-star'></i> ${review.rating}
                </div>
                <p class="review-text">${review.text}</p>
            </div>
            `;
        }).join('');
    }

    // ====== Event Listeners ======

    cartBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    overlay.addEventListener('click', toggleCart);

    [navSearchInput, heroSearchInput].forEach(input => {
        if (input) {
            input.addEventListener('keyup', (e) => {
                if (e.key === 'Enter') handleSearch(e.target.value);
            });
        }
    });

    if (heroSearchBtn) {
        heroSearchBtn.addEventListener('click', () => {
            handleSearch(heroSearchInput.value);
        });
    }

    // ====== Logic Functions ======

    function toggleCart() {
        cartSidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }

    window.toggleFavorite = function (id, btnElement) {
        const index = favorites.indexOf(id);
        const iconElement = btnElement.querySelector('i');

        if (index === -1) {
            favorites.push(id);
            btnElement.classList.add('active');
            iconElement.classList.replace('bx-heart', 'bxs-heart');
        } else {
            favorites.splice(index, 1);
            btnElement.classList.remove('active');
            iconElement.classList.replace('bxs-heart', 'bx-heart');
        }

        localStorage.setItem('favorites', JSON.stringify(favorites));
    };

    window.addToCart = function (dishId) {
        const dish = dishes.find(d => d.id === dishId);
        if (!dish) return;

        const existingItem = cart.find(item => item.id === dishId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...dish, quantity: 1 });
        }

        updateCartUI();

        // Show brief visual feedback (could be a toast)
        cartBtn.style.transform = 'scale(1.1)';
        setTimeout(() => cartBtn.style.transform = 'scale(1)', 200);
    };

    window.addRestaurantToCart = function (restId) {
        const rest = restaurants.find(r => r.id === restId);
        if (!rest) return;

        const priceNum = parseFloat(rest.priceForTwo.replace(/[^0-9.]/g, ''));

        // Since dish IDs are numbers, let's make string IDs for restaurants
        const cartId = 'rest_' + restId;
        const existingItem = cart.find(item => String(item.id) === String(cartId));

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...rest, id: cartId, name: "Meal at " + rest.name, price: priceNum, quantity: 1, isRestaurant: true });
        }

        updateCartUI();

        cartBtn.style.transform = 'scale(1.1)';
        setTimeout(() => cartBtn.style.transform = 'scale(1)', 200);
    };

    window.updateQuantity = function (dishId, change) {
        const itemIndex = cart.findIndex(item => String(item.id) === String(dishId));
        if (itemIndex === -1) return;

        cart[itemIndex].quantity += change;

        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }

        updateCartUI();
    };

    window.removeFromCart = function (dishId) {
        cart = cart.filter(item => String(item.id) !== String(dishId));
        updateCartUI();
    };

    function updateCartUI() {
        localStorage.setItem('cart', JSON.stringify(cart));

        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.innerText = totalItems;

        if (cart.length === 0) {
            emptyCartState.style.display = 'flex';
            const items = cartItemsContainer.querySelectorAll('.cart-item');
            items.forEach(item => item.remove());
            cartSubtotal.innerText = '$0.00';
            return;
        }

        emptyCartState.style.display = 'none';

        const itemsHtml = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <div class="cart-item-controls">
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart('${item.id}')">Remove</button>
                </div>
            </div>
        `).join('');

        // Find existing static elements (empty state) and keep them
        const emptyStateEl = document.getElementById('empty-cart-state');
        cartItemsContainer.innerHTML = '';
        cartItemsContainer.appendChild(emptyStateEl);
        cartItemsContainer.insertAdjacentHTML('beforeend', itemsHtml);

        const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartSubtotal.innerText = '$' + totalAmount.toFixed(2);
    }

    function handleSearch(query) {
        if (!query.trim()) {
            searchResultsSection.classList.add('hidden');
            searchResultsSection.style.display = 'none';
            return;
        }

        query = query.toLowerCase().trim();
        searchQueryDisplay.innerText = query;
        searchResultsSection.classList.remove('hidden');
        searchResultsSection.style.display = '';

        // Scroll to search results
        searchResultsSection.scrollIntoView({ behavior: 'smooth' });

        // Filter logic 
        // 1. Matches restaurant name
        // 2. Matches cuisine
        // 3. Has a dish matching the query
        const matchingDishes = dishes.filter(d => d.name.toLowerCase().includes(query));
        const matchingRestaurantIdsFromDishes = matchingDishes.map(d => d.restaurantId);

        const results = restaurants.filter(rest => {
            return rest.name.toLowerCase().includes(query) ||
                rest.cuisine.toLowerCase().includes(query) ||
                matchingRestaurantIdsFromDishes.includes(rest.id);
        });

        renderRestaurants(results, searchResultsGrid);

        // Sync inputs
        if (navSearchInput) navSearchInput.value = query;
        if (heroSearchInput) heroSearchInput.value = query;
    }
});
