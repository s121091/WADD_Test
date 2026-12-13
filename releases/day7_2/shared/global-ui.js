// -- PetSupper Global UI ------

(function () {
    'use strict';

// -- Path Resolver -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    function getPathPrefix() {
        const linkEl = document.querySelector('link[href*="universalStyle.css"]');
        if (linkEl) {
            const href = linkEl.getAttribute('href') || '';
            if (href.startsWith('../')) return '../';
            if (href.startsWith('./') || !href.includes('../')) return './';
        }
        const scriptEl = document.querySelector('script[src*="global-ui.js"]');
        if (scriptEl) {
            const src = scriptEl.getAttribute('src') || '';
            if (src.startsWith('../')) return '../';
            if (src.startsWith('./') || !src.includes('../')) return './';
        }
        const p = window.location.pathname || '';
        if (p.includes('/product/') || p.includes('/retail/') || p.includes('/event/') || p.includes('/reservation/') || p.includes('/policy/') || p.includes('/giveback/') || p.includes('/account/')) {
            return '../';
        }
        return './';
    }

    const PATH_PREFIX = getPathPrefix();

    function resolveAssetPath(path) {
        if (!path) return '';
        if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
            return path;
        }
        const clean = path.replace(/^(\.\.\/|\.\/)+/, '');
        return PATH_PREFIX + clean;
    }

// -- HTML Escape Helper --------------------------------
    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

// -- UI Icons ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    const ICONS = {
        menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line></svg>',
        close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
        search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path></svg>',
        cart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
        profile: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
        sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>',
        moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'
    };

// -- UI & DOM Helpers -----------------------------------------------------
    function findParent(el, cls) {
        let node = el;
        while (node && node !== document) {
            if (node.classList && node.classList.contains(cls)) return node;
            node = node.parentNode;
        }
        return null;
    }

    function scrollToElement(el) {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const top = Math.max(0, rect.top + window.scrollY - 88);
        window.scrollTo(0, top);
    }

// -- Color Theme Toggle -----------------------------------------------------------------------------
    const THEME_STORAGE_KEY = 'petsupper_theme';

    function getActiveTheme() {
        try {
            const saved = localStorage.getItem(THEME_STORAGE_KEY);
            if (saved === 'dark' || saved === 'light') return saved;
        } catch (e) {}
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }

    function applyThemeState(theme, syncButtonOnly) {
        if (!syncButtonOnly) {
            document.documentElement.setAttribute('data-theme', theme);
        }
        const btn = document.getElementById('nav-theme-btn');
        if (btn) {
            const isDark = theme === 'dark';
            const label = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
            btn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
            btn.setAttribute('aria-label', label);
            btn.title = label;
        }
    }

    try {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme === 'dark' || savedTheme === 'light') {
            document.documentElement.setAttribute('data-theme', savedTheme);
        }
    } catch (e) {}

// -- Dialog Manager --------------------------------------
    function openDialog(el, focusSelector) {
        if (!el) return;
        el.classList.add('is-open');
        el.setAttribute('aria-hidden', 'false');
        if (focusSelector) {
            const target = el.querySelector(focusSelector);
            if (target) target.focus();
        }
    }

    function closeDialog(el) {
        if (!el) return;
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
    }

// -- Toast Notification -------------------------------------------------
    let toastElement = null;
    let toastTimeout = null;

    function showPetSupperToast(message) {
        if (!toastElement) {
            toastElement = document.querySelector('.petsupper-toast');
            if (!toastElement) {
                toastElement = document.createElement('div');
                toastElement.className = 'petsupper-toast';
                toastElement.setAttribute('role', 'status');
                toastElement.setAttribute('aria-live', 'polite');
                toastElement.setAttribute('aria-atomic', 'true');
                document.body.appendChild(toastElement);
            }
        }
        toastElement.textContent = '';
        setTimeout(() => {
            if (toastElement) toastElement.textContent = message;
        }, 16);
        toastElement.classList.add('is-visible');

        if (toastTimeout) clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            if (toastElement) toastElement.classList.remove('is-visible');
        }, 2600);
    }

// -- Cart Manager ---------------------------------------------------------------------------------------------------------------------------------------------------------
    const CART_STORAGE_KEY = 'petsupper_cart';
    const PROMO_STORAGE_KEY = 'petsupper_promo';
    const ORDERS_STORAGE_KEY = 'petsupper_orders';
    const FREE_SHIPPING_THRESHOLD = 600; // HK$600
    const STANDARD_SHIPPING_FEE = 40;    // HK$40

    function getStoredCart() {
        try {
            const raw = localStorage.getItem(CART_STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    function setStoredCart(cartItems) {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
        } catch (e) {}
    }

    const CartManager = {
        getItems() {
            return getStoredCart();
        },

        addItem(productData) {
            const cart = getStoredCart();
            let existingIdx = -1;
            const targetColor = productData.colorName || '';
            const targetSize = productData.size || '';
            for (let i = 0; i < cart.length; i++) {
                if (cart[i].id === productData.id && cart[i].colorName === targetColor && cart[i].size === targetSize) {
                    existingIdx = i;
                    break;
                }
            }

            const qty = Math.max(1, Number.parseInt(productData.quantity, 10) || 1);
            const cleanImg = String(productData.img || 'img/dog-1.jpg').replace(/^(\.\.\/|\.\/)+/, '');

            if (existingIdx > -1) {
                cart[existingIdx].quantity = (cart[existingIdx].quantity || 1) + qty;
                cart[existingIdx].img = cleanImg;
            } else {
                cart.push({
                    id: productData.id,
                    title: productData.title,
                    price: Math.round(Number(productData.price) || 0),
                    colorName: productData.colorName || 'Default',
                    size: productData.size || '',
                    img: cleanImg,
                    quantity: qty
                });
            }

            setStoredCart(cart);
            this.syncUI();
            this.openDrawer();

            const badges = document.querySelectorAll('.cart-nav-badge');
            for (let i = 0; i < badges.length; i++) {
                const b = badges[i];
                b.classList.remove('is-bumped');
                setTimeout(() => {
                    b.classList.add('is-bumped');
                }, 16);
            }
        },

        removeItem(index) {
            const cart = getStoredCart();
            if (cart[index]) {
                const title = cart[index].title;
                cart.splice(index, 1);
                setStoredCart(cart);
                this.syncUI();
                showPetSupperToast(`Removed ${title} from bag`);
            }
        },

        updateQuantity(index, delta) {
            const cart = getStoredCart();
            if (cart[index]) {
                const newQty = (cart[index].quantity || 1) + delta;
                if (newQty <= 0) {
                    this.removeItem(index);
                } else {
                    cart[index].quantity = Math.min(10, newQty);
                    setStoredCart(cart);
                    this.syncUI();
                }
            }
        },

        getTotalCount() {
            const items = getStoredCart();
            let total = 0;
            for (let i = 0; i < items.length; i++) {
                total += (items[i].quantity || 1);
            }
            return total;
        },

        getSubtotal() {
            const items = getStoredCart();
            let total = 0;
            for (let i = 0; i < items.length; i++) {
                total += (items[i].price || 0) * (items[i].quantity || 1);
            }
            return total;
        },

        openDrawer() {
            ensureCartDrawerMarkup();
            const drawer = document.getElementById('cart-drawer');
            const overlay = document.getElementById('cart-overlay');
            if (overlay) overlay.classList.add('is-open');
            this.renderDrawer();
            if (drawer) {
                openDialog(drawer, '#cart-drawer-close');
            }
        },

        closeDrawer() {
            const drawer = document.getElementById('cart-drawer');
            const overlay = document.getElementById('cart-overlay');
            if (overlay) overlay.classList.remove('is-open');
            if (drawer) {
                closeDialog(drawer);
            }
        },

        syncUI() {
            const count = this.getTotalCount();
            const badges = document.querySelectorAll('.cart-nav-badge');
            for (let i = 0; i < badges.length; i++) {
                badges[i].textContent = count;
                badges[i].style.display = count > 0 ? 'inline-flex' : 'none';
            }
            this.renderDrawer();
        },

        renderDrawer() {
            const items = getStoredCart();
            const countEl = document.getElementById('cart-drawer-count');
            const itemsContainer = document.getElementById('cart-items-container');
            const subtotalVal = document.getElementById('cart-subtotal-val');
            const shippingVal = document.getElementById('cart-shipping-val');
            const totalVal = document.getElementById('cart-total-val');
            const shippingFill = document.getElementById('cart-shipping-fill');
            const shippingMsg = document.getElementById('cart-shipping-msg');

            const promoAppliedRow = document.getElementById('cart-promo-applied');
            const promoInputRow = document.getElementById('cart-promo-input-row');
            const discountVal = document.getElementById('cart-discount-val');
            const promoCodeName = document.getElementById('cart-promo-code-name');

            const totalCount = this.getTotalCount();
            if (countEl) countEl.textContent = `(${totalCount})`;

            if (!itemsContainer) return;

            if (items.length === 0) {
                itemsContainer.innerHTML = '<div class="cart-empty-message">Your shopping bag is currently empty.</div>';
                if (subtotalVal) subtotalVal.textContent = 'HK$0';
                if (shippingVal) shippingVal.textContent = 'HK$0';
                if (totalVal) totalVal.textContent = 'HK$0';
                if (shippingFill) {
                    shippingFill.style.width = '0%';
                    shippingFill.classList.remove('is-unlocked');
                }
                if (shippingMsg) shippingMsg.textContent = `Free Express Delivery on orders over HK$${FREE_SHIPPING_THRESHOLD}`;
                if (promoAppliedRow) promoAppliedRow.style.display = 'none';
                if (promoInputRow) promoInputRow.style.display = 'flex';
                return;
            }

            const subtotal = this.getSubtotal();
            const storedPromo = (localStorage.getItem(PROMO_STORAGE_KEY) || '').toUpperCase();
            const isPromoValid = (storedPromo === 'PAW100' && subtotal >= 300);
            const discount = isPromoValid ? 100 : 0;

            const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
            const shippingCost = qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
            const finalTotal = Math.max(0, subtotal - discount) + shippingCost;

            if (promoAppliedRow && promoInputRow) {
                if (isPromoValid) {
                    promoAppliedRow.style.display = 'block';
                    promoInputRow.style.display = 'none';
                    if (discountVal) discountVal.textContent = '-HK$100';
                    if (promoCodeName) promoCodeName.textContent = storedPromo;
                } else {
                    promoAppliedRow.style.display = 'none';
                    promoInputRow.style.display = 'flex';
                }
            }

            itemsContainer.innerHTML = items.map((item, idx) => {
                const resolvedImg = resolveAssetPath(String(item.img || 'img/dog-1.jpg').replace(/^(\.\.\/|\.\/)+/, ''));
                const itemTotal = (item.price || 0) * (item.quantity || 1);
                const variantInfo = [
                    item.colorName || '',
                    item.size ? `Size ${item.size}` : ''
                ].filter(Boolean).join(' · ');

                return `
                    <div class="cart-item-card" data-cart-index="${idx}">
                        <img src="${escapeHtml(resolvedImg)}" alt="${escapeHtml(item.title)}" class="cart-item-img" onerror="this.onerror=null; this.style.display='none';">
                        <div class="cart-item-details">
                            <strong class="cart-item-title">${escapeHtml(item.title)}</strong>
                            ${variantInfo ? `<span class="cart-item-variant">${escapeHtml(variantInfo)}</span>` : ''}
                            <span class="cart-item-price">HK$${itemTotal.toLocaleString('en-US')}</span>
                            <div class="cart-item-stepper-row">
                                <div class="cart-item-stepper">
                                    <button type="button" class="cart-minus-btn" data-idx="${idx}" aria-label="Decrease quantity">−</button>
                                    <span>${item.quantity || 1}</span>
                                    <button type="button" class="cart-plus-btn" data-idx="${idx}" aria-label="Increase quantity">+</button>
                                </div>
                                <button type="button" class="cart-item-remove-btn" data-idx="${idx}">Remove</button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            if (subtotalVal) subtotalVal.textContent = `HK$${subtotal.toLocaleString('en-US')}`;
            if (shippingVal) shippingVal.textContent = qualifiesFreeShipping ? 'FREE' : `HK$${shippingCost}`;
            if (totalVal) totalVal.textContent = `HK$${finalTotal.toLocaleString('en-US')}`;

            if (shippingFill) {
                const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
                shippingFill.style.width = `${progressPct}%`;
                if (qualifiesFreeShipping) {
                    shippingFill.classList.add('is-unlocked');
                } else {
                    shippingFill.classList.remove('is-unlocked');
                }
            }

            if (shippingMsg) {
                if (qualifiesFreeShipping) {
                    shippingMsg.textContent = 'Free HK Express Delivery unlocked.';
                } else {
                    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
                    shippingMsg.textContent = `Add HK$${remaining.toLocaleString('en-US')} more for Free Express Delivery`;
                }
            }
        }
    };

    window.PETSUPPER_CART = CartManager;

// -- Shared Modals Injection -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    function ensureCartDrawerMarkup() {
        if (document.getElementById('cart-drawer')) return;

        const overlay = document.createElement('div');
        overlay.id = 'cart-overlay';
        overlay.className = 'cart-overlay';

        const drawer = document.createElement('aside');
        drawer.id = 'cart-drawer';
        drawer.className = 'cart-drawer';
        drawer.setAttribute('role', 'dialog');
        drawer.setAttribute('aria-modal', 'true');
        drawer.setAttribute('aria-labelledby', 'cart-drawer-title');
        drawer.setAttribute('aria-hidden', 'true');

        drawer.innerHTML = `
            <div class="cart-drawer-header">
                <span class="cart-drawer-title" id="cart-drawer-title">Shopping Bag <span id="cart-drawer-count" class="tabular-nums">(0)</span></span>
                <button type="button" class="cart-drawer-close" id="cart-drawer-close" aria-label="Close Shopping Bag">
                    ${ICONS.close}
                </button>
            </div>
            <div class="cart-shipping-banner">
                <div id="cart-shipping-msg">Free Express Delivery on orders over HK$600</div>
                <div class="cart-shipping-bar">
                    <div class="cart-shipping-fill" id="cart-shipping-fill"></div>
                </div>
            </div>
            <div class="cart-items-container" id="cart-items-container"></div>
            <div class="cart-drawer-footer">
                <div class="cart-promo-row" id="cart-promo-input-row">
                    <input type="text" id="cart-promo-input" class="cart-promo-input" placeholder="Promo code (e.g. PAW100)" aria-label="Promo code">
                    <button type="button" class="cart-promo-btn" id="cart-promo-btn">Apply</button>
                </div>
                <div id="cart-promo-applied" style="display: none;">
                    <div class="cart-subtotal-row cart-discount-row">
                        <span>Discount (<span id="cart-promo-code-name">PAW100</span>)</span>
                        <div class="cart-discount-value-wrap">
                            <strong id="cart-discount-val">-HK$100</strong>
                            <button type="button" class="cart-promo-remove-btn" id="cart-promo-remove-btn" aria-label="Remove promo code">×</button>
                        </div>
                    </div>
                </div>
                <div class="cart-subtotal-row">
                    <span>Subtotal</span>
                    <strong id="cart-subtotal-val">HK$0</strong>
                </div>
                <div class="cart-subtotal-row">
                    <span>Estimated Shipping</span>
                    <span id="cart-shipping-val">HK$0</span>
                </div>
                <div class="cart-total-row">
                    <span>Total</span>
                    <strong id="cart-total-val">HK$0</strong>
                </div>
                <button type="button" class="cart-checkout-btn" id="cart-checkout-btn">Checkout</button>
            </div>
        `;

        document.body.appendChild(overlay);
        document.body.appendChild(drawer);

        const drawerCloseBtn = document.getElementById('cart-drawer-close');
        if (drawerCloseBtn) {
            drawerCloseBtn.addEventListener('click', () => CartManager.closeDrawer());
        }
        overlay.addEventListener('click', () => CartManager.closeDrawer());

        const promoInput = document.getElementById('cart-promo-input');
        const promoBtn = document.getElementById('cart-promo-btn');
        const promoRemoveBtn = document.getElementById('cart-promo-remove-btn');

        if (promoBtn) {
            promoBtn.addEventListener('click', () => {
                const code = (promoInput ? promoInput.value : '').trim().toUpperCase();
                if (!code) return;
                if (code === 'PAW100') {
                    const subtotal = CartManager.getSubtotal();
                    if (subtotal >= 300) {
                        localStorage.setItem(PROMO_STORAGE_KEY, 'PAW100');
                        showPetSupperToast('Promo code PAW100 applied: HK$100 off.');
                        if (promoInput) promoInput.value = '';
                        CartManager.renderDrawer();
                    } else {
                        showPetSupperToast('Order subtotal must be at least HK$300 to use PAW100.');
                    }
                } else {
                    showPetSupperToast('Invalid promo code.');
                }
            });
        }

        if (promoRemoveBtn) {
            promoRemoveBtn.addEventListener('click', () => {
                localStorage.removeItem(PROMO_STORAGE_KEY);
                showPetSupperToast('Promo code removed.');
                CartManager.renderDrawer();
            });
        }

        const itemsContainer = document.getElementById('cart-items-container');
        if (itemsContainer) {
            itemsContainer.addEventListener('click', (e) => {
                const minusBtn = findParent(e.target, 'cart-minus-btn');
                const plusBtn = findParent(e.target, 'cart-plus-btn');
                const removeBtn = findParent(e.target, 'cart-item-remove-btn');

                if (minusBtn) {
                    const idx = Number.parseInt(minusBtn.getAttribute('data-idx'), 10);
                    CartManager.updateQuantity(idx, -1);
                } else if (plusBtn) {
                    const idx = Number.parseInt(plusBtn.getAttribute('data-idx'), 10);
                    CartManager.updateQuantity(idx, 1);
                } else if (removeBtn) {
                    const idx = Number.parseInt(removeBtn.getAttribute('data-idx'), 10);
                    CartManager.removeItem(idx);
                }
            });
        }

        const checkoutBtn = document.getElementById('cart-checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                const items = CartManager.getItems();
                if (items.length === 0) {
                    showPetSupperToast('Your shopping bag is empty.');
                    return;
                }

                const subtotal = CartManager.getSubtotal();
                const storedPromo = (localStorage.getItem(PROMO_STORAGE_KEY) || '').toUpperCase();
                const isPromoValid = (storedPromo === 'PAW100' && subtotal >= 300);
                const discount = isPromoValid ? 100 : 0;
                const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
                const shippingCost = qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
                const finalTotal = Math.max(0, subtotal - discount) + shippingCost;
                const orderRef = 'PAW-' + Math.floor(100000 + Math.random() * 900000);

                const orderDetails = {
                    orderRef,
                    items,
                    subtotal,
                    discount,
                    promoCode: isPromoValid ? storedPromo : '',
                    shippingCost,
                    finalTotal,
                    createdAt: new Date().toISOString()
                };

                try {
                    const existingOrders = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '[]');
                    const updatedOrders = Array.isArray(existingOrders)
                        ? [orderDetails].concat(existingOrders).slice(0, 20)
                        : [orderDetails];
                    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updatedOrders));
                } catch (e) {}

                setStoredCart([]);
                localStorage.removeItem(PROMO_STORAGE_KEY);
                CartManager.syncUI();
                CartManager.closeDrawer();

                showOrderConfirmationModal(orderDetails);
            });
        }
    }

    function showOrderConfirmationModal(details) {
        let modal = document.getElementById('checkout-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'checkout-modal';
            modal.className = 'app-modal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('aria-labelledby', 'checkout-modal-title');
            modal.setAttribute('aria-hidden', 'true');
            document.body.appendChild(modal);
        }

        const itemsHtml = details.items.map(it => `
            <div class="checkout-summary-item">
                <span class="checkout-item-title">${escapeHtml(it.title)}${it.size ? ` (${escapeHtml(it.size)})` : ''} × ${it.quantity}</span>
                <span class="checkout-item-price">HK$${((it.price || 0) * (it.quantity || 1)).toLocaleString('en-US')}</span>
            </div>
        `).join('');

        modal.innerHTML = `
            <div class="modal-backdrop" id="checkout-backdrop"></div>
            <div class="modal-dialog checkout-dialog">
                <div class="checkout-success-badge">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h2 class="checkout-title" id="checkout-modal-title">Order Confirmed</h2>
                <div class="checkout-order-ref">${escapeHtml(details.orderRef)}</div>
                <p class="checkout-msg">Thank you for shopping with PetSupper. We are preparing your companion's essentials with care. A confirmation email has been dispatched.</p>
                <div class="checkout-items-preview">
                    ${itemsHtml}
                    <div class="checkout-summary-item checkout-summary-divider">
                        <span>Subtotal</span>
                        <span>HK$${details.subtotal.toLocaleString('en-US')}</span>
                    </div>
                    ${details.discount > 0 ? `
                    <div class="checkout-summary-item checkout-discount-row">
                        <span>Discount (${escapeHtml(details.promoCode)})</span>
                        <strong>-HK$${details.discount.toLocaleString('en-US')}</strong>
                    </div>` : ''}
                    <div class="checkout-summary-item">
                        <span>Shipping</span>
                        <span>${details.shippingCost === 0 ? 'FREE' : `HK$${details.shippingCost}`}</span>
                    </div>
                    <div class="checkout-summary-item checkout-summary-total">
                        <strong>Total (HKD)</strong>
                        <strong>HK$${details.finalTotal.toLocaleString('en-US')}</strong>
                    </div>
                </div>
                <button type="button" class="button" id="checkout-done-btn">Done</button>
            </div>
        `;

        openDialog(modal, '#checkout-done-btn');

        const closeModal = () => closeDialog(modal);

        const checkoutBackdrop = modal.querySelector('#checkout-backdrop');
        const checkoutDoneBtn = modal.querySelector('#checkout-done-btn');
        if (checkoutBackdrop) checkoutBackdrop.addEventListener('click', closeModal);
        if (checkoutDoneBtn) checkoutDoneBtn.addEventListener('click', closeModal);
    }

    function ensureMobileMenuMarkup() {
        if (document.getElementById('mobile-menu-drawer')) return;

        const overlay = document.createElement('div');
        overlay.id = 'mobile-menu-overlay';
        overlay.className = 'mobile-menu-overlay';

        const drawer = document.createElement('aside');
        drawer.id = 'mobile-menu-drawer';
        drawer.className = 'mobile-menu-drawer';
        drawer.setAttribute('role', 'dialog');
        drawer.setAttribute('aria-modal', 'true');
        drawer.setAttribute('aria-label', 'Mobile Navigation');
        drawer.setAttribute('aria-hidden', 'true');

        drawer.innerHTML = `
            <div class="mobile-menu-header">
                <a href="${PATH_PREFIX}index.html" class="storeName">PetSupper</a>
                <button type="button" class="mobile-menu-close" id="mobile-menu-close" aria-label="Close Navigation Menu">
                    ${ICONS.close}
                </button>
            </div>
            <ul class="mobile-menu-links">
                <li><a href="${PATH_PREFIX}index.html#dog-favorites">Dog Essentials <span>›</span></a></li>
                <li><a href="${PATH_PREFIX}index.html#cat-favorites">Cat Collection <span>›</span></a></li>
                <li><a href="${PATH_PREFIX}index.html#exotic-favorites">Exotic Pet Habitats <span>›</span></a></li>
                <li><a href="${PATH_PREFIX}retail/retail.html">Studio Locator <span>›</span></a></li>
                <li><a href="${PATH_PREFIX}index.html#events">Workshops &amp; Events <span>›</span></a></li>
                <li><a href="${PATH_PREFIX}giveback/giveback.html">About &amp; Give Back <span>›</span></a></li>
                <li><a href="${PATH_PREFIX}account/account.html">Member Center <span>›</span></a></li>
            </ul>
            <div class="mobile-menu-footer">
                <p>PetSupper Studio · Hong Kong</p>
            </div>
        `;

        document.body.appendChild(overlay);
        document.body.appendChild(drawer);

        const closeMobileMenu = () => {
            overlay.classList.remove('is-open');
            const hBtn = document.getElementById('nav-hamburger-btn');
            if (hBtn) hBtn.setAttribute('aria-expanded', 'false');
            closeDialog(drawer);
        };

        const mobileCloseBtn = document.getElementById('mobile-menu-close');
        if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileMenu);
        overlay.addEventListener('click', closeMobileMenu);

        const drawerLinks = drawer.querySelectorAll('a');
        for (let i = 0; i < drawerLinks.length; i++) {
            const a = drawerLinks[i];
            a.addEventListener('click', (e) => {
                if (a.id === 'mobile-menu-profile-link') {
                    e.preventDefault();
                    closeMobileMenu();
                    openProfileSheet();
                    return;
                }
                closeMobileMenu();
            });
        }
    }

    function openMobileMenu() {
        ensureMobileMenuMarkup();
        const drawer = document.getElementById('mobile-menu-drawer');
        const overlay = document.getElementById('mobile-menu-overlay');
        if (overlay) overlay.classList.add('is-open');
        const hBtn = document.getElementById('nav-hamburger-btn');
        if (hBtn) hBtn.setAttribute('aria-expanded', 'true');
        if (drawer) {
            openDialog(drawer, '#mobile-menu-close');
        }
    }

// -- Spotlight Search ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    function renderSharedSearchResults(query) {
        const searchResults = document.getElementById('search-results-list');
        const searchStatusLive = document.getElementById('search-status-live');
        const DATA = window.PETSUPPER_DATA;
        if (!searchResults || !DATA || !DATA.products) return;

        const q = (query || '').trim().toLowerCase();
        if (!q) {
            searchResults.innerHTML = '<div class="search-empty-state">Type a keyword to discover essentials...</div>';
            if (searchStatusLive) searchStatusLive.textContent = '';
            return;
        }

        const keys = Object.keys(DATA.products);
        const matches = [];
        for (let i = 0; i < keys.length; i++) {
            const p = DATA.products[keys[i]];
            if (
                p.title.toLowerCase().includes(q) ||
                p.desc.toLowerCase().includes(q) ||
                p.cat.toLowerCase().includes(q) ||
                p.pet.toLowerCase().includes(q)
            ) {
                matches.push(p);
            }
        }

        if (matches.length === 0) {
            searchResults.innerHTML = `<div class="search-empty-state">No products found matching "${escapeHtml(q)}".</div>`;
            if (searchStatusLive) searchStatusLive.textContent = `No products found matching ${q}.`;
            return;
        }

        if (searchStatusLive) {
            searchStatusLive.textContent = `${matches.length} product${matches.length === 1 ? '' : 's'} found for ${q}.`;
        }

        searchResults.innerHTML = matches.map(p => {
            const resolvedImg = resolveAssetPath(p.mainImg);
            return `
                <a href="${PATH_PREFIX}product/product.html?id=${p.id}" class="search-result-row">
                    <img src="${escapeHtml(resolvedImg)}" alt="${escapeHtml(p.title)}" class="search-result-img">
                    <div>
                        <div class="search-result-title">${escapeHtml(p.title)}</div>
                        <div class="search-result-meta">${escapeHtml(p.pet.toUpperCase())} · ${escapeHtml(p.cat)}</div>
                    </div>
                    <div class="search-result-price">${DATA.formatPrice ? DATA.formatPrice(p.price) : `HK$${p.price}`}</div>
                </a>
            `;
        }).join('');
    }

    function ensureSearchModalMarkup() {
        if (document.getElementById('search-modal')) return;

        const modal = document.createElement('div');
        modal.id = 'search-modal';
        modal.className = 'app-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Search PetSupper catalog');
        modal.setAttribute('aria-hidden', 'true');

        modal.innerHTML = `
            <div class="modal-backdrop" id="search-backdrop"></div>
            <div class="modal-dialog search-dialog">
                <div class="search-header">
                    ${ICONS.search}
                    <input type="text" id="search-input" class="search-input" placeholder="Search by product name, pet, or category..." aria-label="Search by product name, pet, or category" autocomplete="off">
                </div>
                <button type="button" class="modal-close-btn" id="search-close-btn" aria-label="Close search">
                    ${ICONS.close}
                </button>
                <div class="search-tags-row">
                    <span>Popular:</span>
                    <button type="button" class="search-tag-chip" data-query="Harness">Harness</button>
                    <button type="button" class="search-tag-chip" data-query="Leash">Leash</button>
                    <button type="button" class="search-tag-chip" data-query="Carrier">Carrier</button>
                    <button type="button" class="search-tag-chip" data-query="Bed">Bed</button>
                    <button type="button" class="search-tag-chip" data-query="Terrarium">Terrarium</button>
                </div>
                <div id="search-status-live" class="sr-only" aria-live="polite"></div>
                <div class="search-results-list" id="search-results-list">
                    <div class="search-empty-state">Type a keyword to discover essentials...</div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const closeSearch = () => closeDialog(modal);
        const searchBackdrop = modal.querySelector('#search-backdrop');
        const searchCloseBtn = modal.querySelector('#search-close-btn');
        if (searchBackdrop) searchBackdrop.addEventListener('click', closeSearch);
        if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);

        const input = modal.querySelector('#search-input');
        if (input) {
            input.addEventListener('input', (e) => renderSharedSearchResults(e.target.value));
        }

        const chips = modal.querySelectorAll('.search-tag-chip');
        for (let i = 0; i < chips.length; i++) {
            const chip = chips[i];
            chip.addEventListener('click', () => {
                const term = chip.getAttribute('data-query') || '';
                if (input) {
                    input.value = term;
                    input.focus();
                    renderSharedSearchResults(term);
                }
            });
        }
    }

    function openSearchSheet() {
        if (window.PETSUPPER_HOME_MODALS && typeof window.PETSUPPER_HOME_MODALS.open === 'function') {
            window.PETSUPPER_HOME_MODALS.open('search-modal', '#search-input');
            return;
        }
        ensureSearchModalMarkup();
        const modal = document.getElementById('search-modal');
        if (modal) {
            openDialog(modal, '#search-input');
        }
    }

// -- Member Profile Pass --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    function syncSharedProfileState() {
        const wishlistEl = document.getElementById('profile-wishlist-count');
        if (wishlistEl) {
            try {
                const favs = JSON.parse(localStorage.getItem('petsupper_favorites') || '[]');
                wishlistEl.textContent = `${Array.isArray(favs) ? favs.length : 0} saved`;
            } catch (e) {
                wishlistEl.textContent = '0 saved';
            }
        }

        const badgeEl = document.getElementById('profile-bookings-count-badge');
        const latestEl = document.getElementById('profile-bookings-latest');
        if (badgeEl && latestEl) {
            try {
                const bookings = JSON.parse(localStorage.getItem('petsupper_bookings') || '[]');
                if (Array.isArray(bookings) && bookings.length > 0) {
                    badgeEl.textContent = `${bookings.length} upcoming`;
                    const first = bookings[0];
                    const dateStr = first.date || 'Upcoming date';
                    const timeStr = first.time || '';
                    const locationStr = first.venue || first.location || first.store || 'Studio';
                    const petNameStr = first.pet || first.petName || '';
                    const guestStr = petNameStr ? ` · ${petNameStr}` : '';
                    latestEl.innerHTML = `<span style="font-weight: 500; color: var(--hig-label);">${escapeHtml(dateStr)} ${escapeHtml(timeStr)}</span> · ${escapeHtml(locationStr)}${escapeHtml(guestStr)}`;
                } else {
                    badgeEl.textContent = '0 upcoming';
                    latestEl.textContent = 'No upcoming sessions booked yet.';
                }
            } catch (e) {
                badgeEl.textContent = '0 upcoming';
                latestEl.textContent = 'No upcoming sessions booked yet.';
            }
        }

        const ordersBadge = document.getElementById('profile-orders-count-badge');
        const ordersLatest = document.getElementById('profile-orders-latest');
        if (ordersBadge && ordersLatest) {
            try {
                const orders = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '[]');
                if (Array.isArray(orders) && orders.length > 0) {
                    ordersBadge.textContent = `${orders.length} order${orders.length === 1 ? '' : 's'}`;
                    const latest = orders[0];
                    let itemCount = 1;
                    if (Array.isArray(latest.items)) {
                        itemCount = 0;
                        for (let i = 0; i < latest.items.length; i++) {
                            itemCount += (latest.items[i].quantity || 1);
                        }
                    }
                    ordersLatest.innerHTML = `<span style="font-weight: 500; color: var(--hig-label);">${escapeHtml(latest.orderRef)}</span> · ${itemCount} item${itemCount === 1 ? '' : 's'} · HK$${Number(latest.finalTotal || 0).toLocaleString('en-US')}`;
                } else {
                    ordersBadge.textContent = '0 orders';
                    ordersLatest.textContent = 'No orders placed yet.';
                }
            } catch (e) {
                ordersBadge.textContent = '0 orders';
                ordersLatest.textContent = 'No orders placed yet.';
            }
        }
    }

    function ensureProfileModalMarkup() {
        if (document.getElementById('profile-modal')) return;

        const modal = document.createElement('div');
        modal.id = 'profile-modal';
        modal.className = 'app-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'profile-modal-title');
        modal.setAttribute('aria-hidden', 'true');

        modal.innerHTML = `
            <div class="modal-backdrop" id="profile-backdrop"></div>
            <div class="modal-dialog profile-dialog">
                <div class="profile-sheet-topbar">
                    <span class="profile-sheet-title">Member Pass</span>
                    <button type="button" class="modal-close-btn" id="profile-close-btn" aria-label="Close profile">
                        ${ICONS.close}
                    </button>
                </div>

                <div class="profile-sheet-body">
                    <div class="profile-wallet-card">
                        <div class="wallet-top-row">
                            <span class="wallet-brand">PetSupper Studio</span>
                            <span class="wallet-tier-pill">VIP Gold Member</span>
                        </div>

                        <div class="wallet-identity-row">
                            <div class="wallet-avatar" aria-hidden="true">AC</div>
                            <div class="wallet-identity-meta">
                                <h2 class="profile-name" id="profile-modal-title">Alex Chan</h2>
                                <span class="wallet-companions">Companions: Mochi, Luna</span>
                            </div>
                        </div>

                        <div class="wallet-bottom-bar">
                            <div class="wallet-metrics">
                                <div class="wallet-metric-item">
                                    <span class="wallet-metric-label">Paw Points</span>
                                    <strong class="wallet-metric-val tabular-nums">1,250</strong>
                                </div>
                                <div class="wallet-metric-item">
                                    <span class="wallet-metric-label">Wishlist</span>
                                    <strong class="wallet-metric-val tabular-nums" id="profile-wishlist-count">0 saved</strong>
                                </div>
                            </div>
                            <span class="wallet-voucher-badge">PAW100</span>
                        </div>
                        <p class="wallet-perk-caption">Active Perk: HK$100 off Walk Kits, Harnesses &amp; studio events</p>
                    </div>

                    <div class="profile-activity-group">
                        <a href="${PATH_PREFIX}account/account.html#bookings" class="profile-activity-row profile-activity-link" id="profile-bookings-preview">
                            <div class="activity-icon-tile" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                            </div>
                            <div class="activity-row-content">
                                <div class="activity-row-head">
                                    <strong>Upcoming Bookings</strong>
                                    <div class="activity-row-meta">
                                        <span class="activity-count-pill tabular-nums" id="profile-bookings-count-badge">0 upcoming</span>
                                        <span class="profile-row-chevron" aria-hidden="true">›</span>
                                    </div>
                                </div>
                                <p id="profile-bookings-latest">No upcoming sessions booked yet.</p>
                            </div>
                        </a>

                        <a href="${PATH_PREFIX}account/account.html#orders" class="profile-activity-row profile-activity-link" id="profile-orders-preview">
                            <div class="activity-icon-tile" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                            </div>
                            <div class="activity-row-content">
                                <div class="activity-row-head">
                                    <strong>Recent Orders</strong>
                                    <div class="activity-row-meta">
                                        <span class="activity-count-pill tabular-nums" id="profile-orders-count-badge">0 orders</span>
                                        <span class="profile-row-chevron" aria-hidden="true">›</span>
                                    </div>
                                </div>
                                <p id="profile-orders-latest">No orders placed yet.</p>
                            </div>
                        </a>
                    </div>

                    <div class="profile-quick-actions">
                        <a href="${PATH_PREFIX}account/account.html" class="buttonStroke" id="profile-to-bookings">Open Member Center</a>
                        <a href="${PATH_PREFIX}index.html#shop-favorites" class="button" id="profile-to-shop">Browse Essentials</a>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const closeProfile = () => closeDialog(modal);
        const profileBackdrop = modal.querySelector('#profile-backdrop');
        const profileCloseBtn = modal.querySelector('#profile-close-btn');
        if (profileBackdrop) profileBackdrop.addEventListener('click', closeProfile);
        if (profileCloseBtn) profileCloseBtn.addEventListener('click', closeProfile);
    }

    function openProfileSheet() {
        if (window.PETSUPPER_HOME_MODALS && typeof window.PETSUPPER_HOME_MODALS.open === 'function') {
            window.PETSUPPER_HOME_MODALS.open('profile-modal');
            return;
        }
        ensureProfileModalMarkup();
        syncSharedProfileState();
        const modal = document.getElementById('profile-modal');
        if (modal) {
            openDialog(modal);
        }
    }

// -- Navigation & Scroll State ------------------------------------------------------------------------------------------------------------------------------------------------------------------
    function initGlobalNavbar() {
        const nav = document.querySelector('.global-nav') || document.querySelector('nav');
        if (!nav) return;

        let hamburgerBtn = nav.querySelector('.nav-hamburger');
        if (!hamburgerBtn) {
            hamburgerBtn = document.createElement('button');
            hamburgerBtn.type = 'button';
            hamburgerBtn.className = 'nav-hamburger';
            hamburgerBtn.id = 'nav-hamburger-btn';
            hamburgerBtn.setAttribute('aria-label', 'Open Navigation Menu');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
            hamburgerBtn.setAttribute('aria-controls', 'mobile-menu-drawer');
            hamburgerBtn.innerHTML = ICONS.menu;

            const navLeft = nav.querySelector('.nav-left');
            if (navLeft) {
                navLeft.appendChild(hamburgerBtn);
            } else {
                nav.appendChild(hamburgerBtn);
            }
        }
        hamburgerBtn.addEventListener('click', openMobileMenu);

        // Active nav link
        const path = (window.location.pathname || '').toLowerCase();
        if (path.includes('/retail/')) {
            const studioLink = nav.querySelector('.nav-link[data-nav="retail"]');
            if (studioLink) {
                studioLink.classList.add('active-nav');
                studioLink.setAttribute('aria-current', 'page');
            }
        } else if (path.includes('/giveback/')) {
            const aboutLink = nav.querySelector('.nav-link[data-nav="about"]');
            if (aboutLink) {
                aboutLink.classList.add('active-nav');
                aboutLink.setAttribute('aria-current', 'page');
            }
        }

        // Header shadow on scroll
        const headerEl = document.querySelector('.site-header');
        if (headerEl) {
            const onScroll = () => {
                if (window.scrollY > 8) {
                    headerEl.classList.add('is-scrolled');
                } else {
                    headerEl.classList.remove('is-scrolled');
                }
            };
            window.addEventListener('scroll', onScroll);
            onScroll();
        }

        // Logo click
        const storeNameEl = nav.querySelector('.storeName');
        if (storeNameEl && storeNameEl.tagName !== 'A') {
            storeNameEl.style.cursor = 'pointer';
            storeNameEl.addEventListener('click', () => {
                window.location.href = `${PATH_PREFIX}index.html`;
            });
        }

        const targetMap = {
            'dog': `${PATH_PREFIX}index.html#dog-favorites`,
            'cat': `${PATH_PREFIX}index.html#cat-favorites`,
            'exotic': `${PATH_PREFIX}index.html#exotic-favorites`,
            'retail': `${PATH_PREFIX}retail/retail.html`,
            'studios': `${PATH_PREFIX}retail/retail.html`,
            'about': `${PATH_PREFIX}giveback/giveback.html`,
            'events': `${PATH_PREFIX}index.html#events`
        };

        const navSpans = nav.querySelectorAll('.nav-left > span');
        for (let i = 0; i < navSpans.length; i++) {
            const el = navSpans[i];
            const rawText = el.textContent.trim().toLowerCase();
            const navAttr = (el.getAttribute('data-nav') || '').toLowerCase();
            const targetKey = navAttr || (rawText.includes('dog') ? 'dog' : rawText.includes('cat') ? 'cat' : rawText.includes('exotic') ? 'exotic' : rawText.includes('studio') ? 'retail' : '');

            if (targetMap[targetKey]) {
                el.style.cursor = 'pointer';
                el.addEventListener('click', (e) => {
                    e.preventDefault();
                    window.location.href = targetMap[targetKey];
                });
            }
        }

        const searchTriggers = nav.querySelectorAll('[data-nav="search"], #nav-search-btn');
        for (let i = 0; i < searchTriggers.length; i++) {
            searchTriggers[i].addEventListener('click', (e) => {
                e.preventDefault();
                openSearchSheet();
            });
        }

        const profileTriggers = nav.querySelectorAll('[data-nav="profile"], #nav-profile-btn');
        for (let i = 0; i < profileTriggers.length; i++) {
            profileTriggers[i].addEventListener('click', (e) => {
                e.preventDefault();
                openProfileSheet();
            });
        }

        const cartTriggers = nav.querySelectorAll('[data-nav="cart"], #nav-cart-btn, .cart-nav-badge');
        for (let i = 0; i < cartTriggers.length; i++) {
            cartTriggers[i].addEventListener('click', (e) => {
                e.preventDefault();
                CartManager.openDrawer();
            });
        }

        const footerProfileLinks = document.querySelectorAll('footer a[href$="#profile"]');
        for (let i = 0; i < footerProfileLinks.length; i++) {
            footerProfileLinks[i].addEventListener('click', (e) => {
                e.preventDefault();
                openProfileSheet();
            });
        }

        CartManager.syncUI();

        applyThemeState(getActiveTheme(), true);
        const themeBtn = document.getElementById('nav-theme-btn');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                const nextTheme = getActiveTheme() === 'dark' ? 'light' : 'dark';
                try {
                    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
                } catch (e) {}
                applyThemeState(nextTheme, false);
                showPetSupperToast(nextTheme === 'dark' ? 'Dark Mode enabled' : 'Light Mode enabled');
            });
        }
    }

// -- Scroll Reveal -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    function initScrollReveal() {
        const selector = '.categoryProductContainer, .specificFlowProductContainer, .studio-feature-band, .activitySectionBand, .giveback-impact-band, .product-features-section, .lifestyle-spotlight-section, .reviews-section, .related-products-section, .store-list-section, .store-services-section, .store-workshops-banner, .store-directory-section, .studio-info-section, .studio-sessions-section, .studio-siblings-section, .giveback-mission, .giveback-partners, .account-section, .event-highlights-section, .event-agenda-section, .event-prep-section, .reserve-info-section, .policy-body';
        const targets = document.querySelectorAll(selector);
        if (!targets || targets.length === 0) return;

        for (let i = 0; i < targets.length; i++) {
            const el = targets[i];
            el.classList.add('reveal-on-scroll');
            if (el.getBoundingClientRect().top < window.innerHeight - 40) {
                el.classList.add('is-revealed');
            }
        }

        const checkReveal = () => {
            const vh = window.innerHeight || document.documentElement.clientHeight;
            for (let i = 0; i < targets.length; i++) {
                const el = targets[i];
                if (!el.classList.contains('is-revealed') && el.getBoundingClientRect().top < vh - 60) {
                    el.classList.add('is-revealed');
                }
            }
        };

        window.addEventListener('scroll', checkReveal);
    }

// -- DOM Initialization -------------------------------------------------------------------------------------
    function mount() {
        ensureCartDrawerMarkup();
        ensureMobileMenuMarkup();
        initGlobalNavbar();
        initScrollReveal();
        CartManager.syncUI();

        const newsletterForms = document.querySelectorAll('.footerNewsletterForm, .giveback-newsletter-form');
        for (let i = 0; i < newsletterForms.length; i++) {
            const form = newsletterForms[i];
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                showPetSupperToast('Thank you for subscribing to PetSupper.');
                const emailInput = form.querySelector('input[type="email"]');
                if (emailInput) emailInput.value = '';
            });
        }

        if (window.location.hash === '#search') {
            openSearchSheet();
        } else if (window.location.hash === '#profile') {
            openProfileSheet();
        }
    }

    mount();

// -- Global UI Export ----------------------------
    window.PETSUPPER_UI = {
        resolveAssetPath,
        escapeHtml,
        scrollToElement,
        showPetSupperToast,
        showToast: showPetSupperToast,
        openDialog,
        closeDialog,
        openSearchSheet,
        openProfileSheet,
        syncProfileState: syncSharedProfileState
    };
    window.escapeHtml = escapeHtml;
    window.showPetSupperToast = showPetSupperToast;
})();
