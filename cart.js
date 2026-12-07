(function () {
    const STORAGE_KEY = 'heros_intelligent_cart';
    const MAX_QUANTITY = 99;
    let storageWarning = '';

    function createElement(tag, className, text) {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (text) element.textContent = text;
        return element;
    }

    function createItemId(name, type) {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        return type.toLowerCase() + '-' + (slug || 'product');
    }

    function normalizeItem(item) {
        if (!item || typeof item.name !== 'string') return null;
        const name = item.name.trim();
        const type = item.type === 'Drone' || item.type === 'Robot' ? item.type : '';
        const quantity = item.quantity === undefined ? 1 : Number(item.quantity);
        if (!name || !type || !Number.isInteger(quantity) || quantity < 1) return null;
        const catalogProduct = window.herosProducts &&
            window.herosProducts.getByName(name, type);
        const savedPrice = Number(item.price);
        const price = catalogProduct ? catalogProduct.price : savedPrice;
        if (!Number.isSafeInteger(price) || price < 0) return null;

        return {
            id: createItemId(name, type),
            name: name,
            type: type,
            quantity: Math.min(quantity, MAX_QUANTITY),
            price: price
        };
    }

    function getCart() {
        let saved;
        try {
            saved = localStorage.getItem(STORAGE_KEY);
        } catch (error) {
            storageWarning = 'Your browser could not access saved cart storage.';
            console.error(storageWarning, error);
            return [];
        }
        if (!saved) return [];

        let parsed;
        try {
            parsed = JSON.parse(saved);
            if (!Array.isArray(parsed)) throw new TypeError('Saved cart data is not a list.');
        } catch (error) {
            storageWarning = 'Saved cart data was invalid and has been cleared.';
            console.error(storageWarning, error);
            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch (cleanupError) {
                console.error('Invalid cart data could not be cleared.', cleanupError);
            }
            return [];
        }

        const cart = [];
        let invalidItems = 0;
        parsed.forEach(function (item) {
            const normalized = normalizeItem(item);
            if (normalized) cart.push(normalized);
            else invalidItems += 1;
        });
        if (invalidItems) {
            storageWarning = 'Some invalid saved cart items were ignored.';
            console.warn(storageWarning);
        } else {
            storageWarning = '';
        }
        return cart;
    }

    function saveCart(items) {
        if (!Array.isArray(items)) throw new TypeError('Cart items must be a list.');
        const normalized = items.map(normalizeItem);
        if (normalized.some(function (item) { return !item; })) {
            throw new TypeError('Cart contains an invalid product.');
        }

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
            storageWarning = '';
        } catch (error) {
            storageWarning = 'Cart changes could not be saved in this browser.';
            console.error(storageWarning, error);
            throw error;
        }
        window.dispatchEvent(new Event('heros:cart-updated'));
        return normalized;
    }

    function addToCart(productName, productType, productPrice) {
        const name = typeof productName === 'string' ? productName.trim() : '';
        const type = productType === 'Drone' ? 'Drone' : 'Robot';
        if (!name) throw new TypeError('A product name is required to add it to the cart.');
        const catalogProduct = window.herosProducts &&
            window.herosProducts.getByName(name, type);
        const price = productPrice === undefined && catalogProduct ? catalogProduct.price : Number(productPrice);
        if (!Number.isSafeInteger(price) || price < 0) {
            throw new TypeError('A valid product price is required to add it to the cart.');
        }

        const cart = getCart();
        const existing = cart.find(function (item) {
            return item.name.toLowerCase() === name.toLowerCase() && item.type === type;
        });
        if (existing) {
            if (existing.quantity >= MAX_QUANTITY) {
                throw new RangeError('The maximum quantity for this product is ' + MAX_QUANTITY + '.');
            }
            existing.quantity += 1;
        } else {
            cart.push({
                id: createItemId(name, type),
                name: name,
                type: type,
                quantity: 1,
                price: price
            });
        }
        return saveCart(cart);
    }

    function updateQuantity(id, quantity) {
        const cart = getCart();
        const item = cart.find(function (entry) { return entry.id === id; });
        if (!item) return false;
        if (!Number.isInteger(quantity) || quantity < 0 || quantity > MAX_QUANTITY) {
            throw new RangeError('Choose a quantity between 0 and ' + MAX_QUANTITY + '.');
        }
        if (quantity === 0) return removeItem(id);
        item.quantity = quantity;
        saveCart(cart);
        return true;
    }

    function removeItem(id) {
        const cart = getCart();
        const updated = cart.filter(function (item) { return item.id !== id; });
        if (updated.length === cart.length) return false;
        saveCart(updated);
        return true;
    }

    function clearCart() {
        saveCart([]);
    }

    function getTotalQuantity(cart) {
        return cart.reduce(function (total, item) { return total + item.quantity; }, 0);
    }

    function updateCartBadge(cart) {
        const link = document.querySelector('.cart-nav-link');
        const badge = link && link.querySelector('.cart-nav-count');
        if (!link || !badge) return;

        const total = getTotalQuantity(Array.isArray(cart) ? cart : getCart());
        badge.textContent = String(total);
        link.setAttribute('aria-label', 'Cart, ' + total + ' ' + (total === 1 ? 'item' : 'items'));
        link.classList.toggle('has-items', total > 0);
    }

    function setCartFeedback(message, isError) {
        const feedback = document.querySelector('[data-cart-feedback]');
        if (!feedback) return;
        feedback.textContent = message;
        feedback.hidden = !message;
        feedback.classList.toggle('is-error', Boolean(isError));
        feedback.classList.toggle('is-success', Boolean(message) && !isError);
    }

    function renderCartItem(item) {
        const row = createElement('article', 'cart-item');
        row.dataset.cartItemId = item.id;

        const details = createElement('div', 'cart-item-details');
        details.append(
            createElement('h3', '', item.name),
            createElement('span', 'cart-item-type', item.type)
        );

        const pricing = createElement('div', 'cart-item-price');
        pricing.append(
            createElement('span', '', 'Unit price'),
            createElement('strong', '', window.herosProducts.formatPrice(item.price)),
            createElement('span', '', 'Line total'),
            createElement('strong', 'cart-item-line-total',
                window.herosProducts.formatPrice(item.price * item.quantity))
        );

        const actions = createElement('div', 'cart-item-actions');
        const quantityControl = createElement('div', 'cart-quantity-control');
        const decrease = createElement('button', 'cart-quantity-button', '−');
        decrease.type = 'button';
        decrease.dataset.cartAction = 'decrease';
        decrease.setAttribute('aria-label', 'Decrease quantity of ' + item.name);

        const quantity = createElement('span', 'cart-quantity', String(item.quantity));
        quantity.setAttribute('aria-label', 'Quantity ' + item.quantity);

        const increase = createElement('button', 'cart-quantity-button', '+');
        increase.type = 'button';
        increase.dataset.cartAction = 'increase';
        increase.disabled = item.quantity >= MAX_QUANTITY;
        increase.setAttribute('aria-label', 'Increase quantity of ' + item.name);
        quantityControl.append(decrease, quantity, increase);

        const remove = createElement('button', 'cart-remove-button', 'Remove');
        remove.type = 'button';
        remove.dataset.cartAction = 'remove';
        remove.setAttribute('aria-label', 'Remove ' + item.name + ' from cart');
        actions.append(quantityControl, remove);

        row.append(details, pricing, actions);
        return row;
    }

    function renderCartPage() {
        const cartItemsEl = document.querySelector('[data-cart-items]');
        const cart = getCart();
        updateCartBadge(cart);
        if (!cartItemsEl) return;

        const cartTotalEl = document.querySelector('[data-cart-total]');
        const cartProductsEl = document.querySelector('[data-cart-products]');
        const cartGrandTotalEl = document.querySelector('[data-cart-grand-total]');
        const cartEmptyEl = document.querySelector('[data-cart-empty]');
        const clearButton = document.querySelector('[data-cart-clear]');
        const billButton = document.querySelector('[data-cart-create-bill]');
        const quoteButton = document.querySelector('[data-cart-request-quote]');

        cartItemsEl.replaceChildren();
        cart.forEach(function (item) {
            cartItemsEl.appendChild(renderCartItem(item));
        });

        if (cartEmptyEl) cartEmptyEl.hidden = cart.length > 0;
        if (cartTotalEl) {
            const total = getTotalQuantity(cart);
            cartTotalEl.textContent = total + ' ' + (total === 1 ? 'item' : 'items');
        }
        if (cartProductsEl) {
            cartProductsEl.textContent = cart.length + ' ' + (cart.length === 1 ? 'product' : 'products');
        }
        if (cartGrandTotalEl) {
            const grandTotal = cart.reduce(function (total, item) {
                return total + item.price * item.quantity;
            }, 0);
            cartGrandTotalEl.textContent = window.herosProducts.formatPrice(grandTotal);
        }
        if (clearButton) clearButton.disabled = cart.length === 0;
        if (billButton) billButton.disabled = cart.length === 0;
        if (quoteButton) quoteButton.disabled = cart.length === 0;
        if (storageWarning) setCartFeedback(storageWarning, true);
    }

    function showProductFeedback(button, message) {
        let feedback = button.parentElement.querySelector('.cart-action-feedback');
        if (!feedback) {
            feedback = createElement('p', 'cart-action-feedback');
            feedback.setAttribute('role', 'status');
            feedback.setAttribute('aria-live', 'polite');
            button.insertAdjacentElement('afterend', feedback);
        }
        feedback.textContent = message;
    }

    function ensureCartButtons() {
        const buttons = document.querySelectorAll('.add-to-cart-btn');
        buttons.forEach(function (button) {
            const productType = document.body.dataset.productType ||
                (window.location.pathname.toLowerCase().includes('drone-') ? 'Drone' : 'Robot');

            button.addEventListener('click', function () {
                const title = document.querySelector('.product-detail-info h1');
                const productName = title ? title.textContent.trim() : document.title.trim();
                const pricing = document.querySelector('.product-detail-info .product-pricing');
                const productPrice = pricing ? Number(pricing.dataset.productPrice) : NaN;
                try {
                    addToCart(productName, productType, productPrice);
                    window.location.href = 'cart.html';
                } catch (error) {
                    console.error('Product could not be added to the cart.', error);
                    showProductFeedback(button, error.message || 'This product could not be added. Please try again.');
                }
            });
        });
    }

    function initializeCartPage() {
        const cartItemsEl = document.querySelector('[data-cart-items]');
        const clearButton = document.querySelector('[data-cart-clear]');
        const billButton = document.querySelector('[data-cart-create-bill]');
        const quoteButton = document.querySelector('[data-cart-request-quote]');

        if (cartItemsEl) {
            cartItemsEl.addEventListener('click', function (event) {
                const button = event.target.closest('button[data-cart-action]');
                const row = button && button.closest('[data-cart-item-id]');
                if (!button || !row) return;

                const id = row.dataset.cartItemId;
                const item = getCart().find(function (entry) { return entry.id === id; });
                if (!item) return;

                try {
                    if (button.dataset.cartAction === 'increase') updateQuantity(id, item.quantity + 1);
                    if (button.dataset.cartAction === 'decrease') updateQuantity(id, item.quantity - 1);
                    if (button.dataset.cartAction === 'remove') removeItem(id);
                    setCartFeedback('', false);
                } catch (error) {
                    setCartFeedback(error.message || 'The cart could not be updated. Please try again.', true);
                }
            });
        }

        if (clearButton) {
            clearButton.addEventListener('click', function () {
                try {
                    clearCart();
                    setCartFeedback('Your cart has been cleared.', false);
                } catch (error) {
                    setCartFeedback(error.message || 'The cart could not be cleared. Please try again.', true);
                }
            });
        }

        if (billButton) {
            billButton.addEventListener('click', function () {
                if (!getCart().length) return;
                window.location.href = 'bill.html';
            });
        }

        if (quoteButton) {
            quoteButton.addEventListener('click', function () {
                const cart = getCart();
                if (!cart.length) return;
                const products = cart.map(function (item) {
                    return item.name + ' (' + item.type + ') x ' + item.quantity +
                        ' @ ' + window.herosProducts.formatPrice(item.price) +
                        ' = ' + window.herosProducts.formatPrice(item.price * item.quantity);
                }).join('\n');
                const total = cart.reduce(function (sum, item) {
                    return sum + item.price * item.quantity;
                }, 0);
                window.location.href = 'Talk our my team.html?cart=' +
                    encodeURIComponent(products + '\n\nIllustrative estimated total: ' +
                        window.herosProducts.formatPrice(total));
            });
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        ensureCartButtons();
        initializeCartPage();
        renderCartPage();
    });
    window.addEventListener('heros:cart-updated', renderCartPage);

    window.herosCart = {
        getCart: getCart,
        saveCart: saveCart,
        addToCart: addToCart,
        updateQuantity: updateQuantity,
        removeItem: removeItem,
        clearCart: clearCart,
        updateCartBadge: updateCartBadge,
        renderCartPage: renderCartPage
    };
})();
/* Cart items are stored locally; quote requests are sent through the existing contact form. */
