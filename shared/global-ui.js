/**
 * PawOne Shared Global UI Architecture — Apple HIG Edition
 * Handles Cross-Page Liquid Glass Navigation, In-Place Spotlight Search & Profile Sheets,
 * Floating Cart Inspector, Segmented Control Keyboard Navigation & XSS Sanitization.
 * 100% Offline / file:// Protocol Compatible
 */

(function () {
    'use strict';

    // =========================================================================
    // 1. Environment & Relative Path Resolver
    // =========================================================================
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
        if (p.includes('/product/') || p.includes('/retail/') || p.includes('/event/') || p.includes('/reservation/')) {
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

    // =========================================================================
    // 2. Safe DOM Rendering & XSS Protection Helper
    // =========================================================================
    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // =========================================================================
    // 3. Standard Inline SVGs (18x18, SF-Inspired 1.5 Stroke)
    // =========================================================================
    const ICONS = {
        menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line></svg>',
        close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
        search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path></svg>',
        cart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
        profile: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>'
    };

    // =========================================================================
    // 3B. Accessible Dialog Manager (inert, Focus Trap, Focus Restoration)
    // =========================================================================
    const dialogStack = [];
    const dialogTriggerMap = new WeakMap();

    function getFocusableElements(container) {
        if (!container) return [];
        const selector = 'a[href], area[href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])';
        return Array.from(container.querySelectorAll(selector)).filter(el => {
            if (el.closest('[inert]')) return false;
            const style = window.getComputedStyle(el);
            return style.display !== 'none' && style.visibility !== 'hidden';
        });
    }

    function openDialog(el, focusTargetSelector) {
        if (!el) return;
        if (!dialogTriggerMap.has(el) || !el.classList.contains('is-open')) {
            dialogTriggerMap.set(el, document.activeElement);
        }
        el.inert = false;
        el.removeAttribute('inert');
        el.classList.add('is-open');
        el.setAttribute('aria-hidden', 'false');

        const existingIdx = dialogStack.indexOf(el);
        if (existingIdx > -1) dialogStack.splice(existingIdx, 1);
        dialogStack.push(el);

        setTimeout(() => {
            let target = focusTargetSelector ? el.querySelector(focusTargetSelector) : null;
            if (!target) {
                const focusables = getFocusableElements(el);
                target = focusables[0] || el;
            }
            if (target && typeof target.focus === 'function') {
                target.focus();
            }
        }, 40);
    }

    function closeDialog(el) {
        if (!el) return;
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
        el.inert = true;

        const idx = dialogStack.indexOf(el);
        if (idx > -1) dialogStack.splice(idx, 1);

        const trigger = dialogTriggerMap.get(el);
        dialogTriggerMap.delete(el);
        if (trigger && typeof trigger.focus === 'function' && document.contains(trigger)) {
            trigger.focus();
        }
    }

    window.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab' || dialogStack.length === 0) return;
        const activeDialog = dialogStack[dialogStack.length - 1];
        if (!activeDialog || !activeDialog.classList.contains('is-open')) return;

        const focusables = getFocusableElements(activeDialog);
        if (focusables.length === 0) {
            e.preventDefault();
            return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === first || !activeDialog.contains(document.activeElement)) {
                e.preventDefault();
                last.focus();
            }
        } else {
            if (document.activeElement === last || !activeDialog.contains(document.activeElement)) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    // =========================================================================
    // 3C. Apple HIG Segmented Control Keyboard Navigation Helper
    // =========================================================================
    function enhanceSegmentedControl(container) {
        if (!container || container.dataset.higSegmentedInit === 'true') return;
        container.dataset.higSegmentedInit = 'true';

        container.addEventListener('keydown', (e) => {
            const buttons = Array.from(container.querySelectorAll('button:not([disabled])'));
            if (buttons.length === 0) return;
            const currentIdx = buttons.indexOf(document.activeElement);
            if (currentIdx === -1) return;

            let nextIdx = -1;
            if (e.key === 'ArrowRight') {
                nextIdx = (currentIdx + 1) % buttons.length;
            } else if (e.key === 'ArrowLeft') {
                nextIdx = (currentIdx - 1 + buttons.length) % buttons.length;
            } else if (e.key === 'Home') {
                nextIdx = 0;
            } else if (e.key === 'End') {
                nextIdx = buttons.length - 1;
            }

            if (nextIdx > -1) {
                e.preventDefault();
                buttons[nextIdx].focus();
                buttons[nextIdx].click();
            }
        });
    }

    // =========================================================================
    // 4. Unified Floating Liquid Glass Toast Notification
    // =========================================================================
    let toastElement = null;
    let toastTimeout = null;

    function showPawOneToast(message) {
        if (!toastElement) {
            toastElement = document.querySelector('.pawone-toast');
            if (!toastElement) {
                toastElement = document.createElement('div');
                toastElement.className = 'pawone-toast';
                toastElement.setAttribute('role', 'status');
                toastElement.setAttribute('aria-live', 'polite');
                toastElement.setAttribute('aria-atomic', 'true');
                document.body.appendChild(toastElement);
            }
        }
        toastElement.textContent = '';
        if (typeof window.requestAnimationFrame === 'function') {
            window.requestAnimationFrame(() => {
                if (toastElement) toastElement.textContent = message;
            });
        } else {
            toastElement.textContent = message;
        }
        toastElement.classList.add('is-visible');

        if (toastTimeout) clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            if (toastElement) toastElement.classList.remove('is-visible');
        }, 2600);
    }

    // =========================================================================
    // 5. Cross-Page Shopping Cart Manager (window.PAWONE_CART)
    // =========================================================================
    const CART_STORAGE_KEY = 'pawone_cart';
    const PROMO_STORAGE_KEY = 'pawone_promo';
    const ORDERS_STORAGE_KEY = 'pawone_orders';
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
            const existingIdx = cart.findIndex(it =>
                it.id === productData.id &&
                it.colorName === (productData.colorName || '') &&
                it.size === (productData.size || '')
            );

            const qty = Math.max(1, parseInt(productData.quantity, 10) || 1);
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
            badges.forEach(b => {
                b.classList.remove('is-bumped');
                void b.offsetWidth;
                b.classList.add('is-bumped');
            });
        },

        removeItem(index) {
            const cart = getStoredCart();
            if (cart[index]) {
                const title = cart[index].title;
                cart.splice(index, 1);
                setStoredCart(cart);
                this.syncUI();
                showPawOneToast(`Removed ${title} from bag`);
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
            return getStoredCart().reduce((sum, item) => sum + (item.quantity || 1), 0);
        },

        getSubtotal() {
            return getStoredCart().reduce((sum, item) => sum + ((item.price || 0) * (item.quantity || 1)), 0);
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
            document.querySelectorAll('.cart-nav-badge').forEach(badge => {
                badge.textContent = count;
                badge.style.display = count > 0 ? 'inline-flex' : 'none';
            });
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
                shippingFill.classList.toggle('is-unlocked', qualifiesFreeShipping);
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

    window.PAWONE_CART = CartManager;

    // =========================================================================
    // 6. DOM Injection: Cart Sheet, Mobile Sheet, Spotlight Search & Member Pass
    // =========================================================================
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
        drawer.inert = true;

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

        document.getElementById('cart-drawer-close')?.addEventListener('click', () => CartManager.closeDrawer());
        overlay.addEventListener('click', () => CartManager.closeDrawer());

        const promoInput = document.getElementById('cart-promo-input');
        const promoBtn = document.getElementById('cart-promo-btn');
        const promoRemoveBtn = document.getElementById('cart-promo-remove-btn');

        promoBtn?.addEventListener('click', () => {
            const code = (promoInput?.value || '').trim().toUpperCase();
            if (!code) return;
            if (code === 'PAW100') {
                const subtotal = CartManager.getSubtotal();
                if (subtotal >= 300) {
                    localStorage.setItem(PROMO_STORAGE_KEY, 'PAW100');
                    showPawOneToast('Promo code PAW100 applied: HK$100 off.');
                    if (promoInput) promoInput.value = '';
                    CartManager.renderDrawer();
                } else {
                    showPawOneToast('Order subtotal must be at least HK$300 to use PAW100.');
                }
            } else {
                showPawOneToast('Invalid promo code.');
            }
        });

        promoInput?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                promoBtn?.click();
            }
        });

        promoRemoveBtn?.addEventListener('click', () => {
            localStorage.removeItem(PROMO_STORAGE_KEY);
            showPawOneToast('Promo code removed.');
            CartManager.renderDrawer();
        });

        const itemsContainer = document.getElementById('cart-items-container');
        itemsContainer?.addEventListener('click', (e) => {
            const minusBtn = e.target.closest('.cart-minus-btn');
            const plusBtn = e.target.closest('.cart-plus-btn');
            const removeBtn = e.target.closest('.cart-item-remove-btn');

            if (minusBtn) {
                const idx = parseInt(minusBtn.getAttribute('data-idx'), 10);
                CartManager.updateQuantity(idx, -1);
            } else if (plusBtn) {
                const idx = parseInt(plusBtn.getAttribute('data-idx'), 10);
                CartManager.updateQuantity(idx, 1);
            } else if (removeBtn) {
                const idx = parseInt(removeBtn.getAttribute('data-idx'), 10);
                CartManager.removeItem(idx);
            }
        });

        const checkoutBtn = document.getElementById('cart-checkout-btn');
        checkoutBtn?.addEventListener('click', () => {
            const items = CartManager.getItems();
            if (items.length === 0) {
                showPawOneToast('Your shopping bag is empty.');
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
                const updatedOrders = Array.isArray(existingOrders) ? [orderDetails, ...existingOrders].slice(0, 20) : [orderDetails];
                localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updatedOrders));
            } catch (e) {}

            setStoredCart([]);
            localStorage.removeItem(PROMO_STORAGE_KEY);
            CartManager.syncUI();
            CartManager.closeDrawer();

            showOrderConfirmationModal(orderDetails);
        });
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
            modal.inert = true;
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
                <p class="checkout-msg">Thank you for shopping with PawOne. We are preparing your companion's essentials with care. A confirmation email has been dispatched.</p>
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

        modal.querySelector('#checkout-backdrop')?.addEventListener('click', closeModal);
        modal.querySelector('#checkout-done-btn')?.addEventListener('click', closeModal);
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
        drawer.inert = true;

        drawer.innerHTML = `
            <div class="mobile-menu-header">
                <a href="${PATH_PREFIX}index.html" class="storeName">PawOne</a>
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
                <li><a href="${PATH_PREFIX}index.html#give-back">About &amp; Give Back <span>›</span></a></li>
                <li><a href="#profile" id="mobile-menu-profile-link">Member Profile <span>›</span></a></li>
            </ul>
            <div class="mobile-menu-footer">
                <p>PawOne Studio · Hong Kong</p>
            </div>
        `;

        document.body.appendChild(overlay);
        document.body.appendChild(drawer);

        const closeMobileMenu = () => {
            overlay.classList.remove('is-open');
            document.getElementById('nav-hamburger-btn')?.setAttribute('aria-expanded', 'false');
            closeDialog(drawer);
        };

        document.getElementById('mobile-menu-close')?.addEventListener('click', closeMobileMenu);
        overlay.addEventListener('click', closeMobileMenu);
        drawer.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', (e) => {
                if (a.id === 'mobile-menu-profile-link') {
                    e.preventDefault();
                    closeMobileMenu();
                    openProfileSheet();
                    return;
                }
                closeMobileMenu();
            });
        });
    }

    function openMobileMenu() {
        ensureMobileMenuMarkup();
        const drawer = document.getElementById('mobile-menu-drawer');
        const overlay = document.getElementById('mobile-menu-overlay');
        if (overlay) overlay.classList.add('is-open');
        document.getElementById('nav-hamburger-btn')?.setAttribute('aria-expanded', 'true');
        if (drawer) {
            openDialog(drawer, '#mobile-menu-close');
        }
    }

    // =========================================================================
    // 6B. Unified In-Place Spotlight Search Sheet (Works on All 5 Pages)
    // =========================================================================
    function renderSharedSearchResults(query) {
        const searchResults = document.getElementById('search-results-list');
        const searchStatusLive = document.getElementById('search-status-live');
        const DATA = window.PAWONE_DATA;
        if (!searchResults || !DATA || !DATA.products) return;

        const q = (query || '').trim().toLowerCase();
        if (!q) {
            searchResults.innerHTML = '<div class="search-empty-state">Type a keyword to discover essentials...</div>';
            if (searchStatusLive) searchStatusLive.textContent = '';
            return;
        }

        const matches = Object.values(DATA.products).filter(p =>
            p.title.toLowerCase().includes(q) ||
            p.desc.toLowerCase().includes(q) ||
            p.cat.toLowerCase().includes(q) ||
            p.pet.toLowerCase().includes(q)
        );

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
                <a href="${PATH_PREFIX}product/product.html?id=${encodeURIComponent(p.id)}" class="search-result-row">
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
        modal.setAttribute('aria-label', 'Search PawOne catalog');
        modal.setAttribute('aria-hidden', 'true');
        modal.inert = true;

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
        modal.querySelector('#search-backdrop')?.addEventListener('click', closeSearch);
        modal.querySelector('#search-close-btn')?.addEventListener('click', closeSearch);

        const input = modal.querySelector('#search-input');
        input?.addEventListener('input', (e) => renderSharedSearchResults(e.target.value));

        modal.querySelectorAll('.search-tag-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                const term = chip.getAttribute('data-query') || '';
                if (input) {
                    input.value = term;
                    input.focus();
                    renderSharedSearchResults(term);
                }
            });
        });
    }

    function openSearchSheet() {
        if (window.PAWONE_HOME_MODALS && typeof window.PAWONE_HOME_MODALS.open === 'function') {
            window.PAWONE_HOME_MODALS.open('search-modal', '#search-input');
            return;
        }
        ensureSearchModalMarkup();
        const modal = document.getElementById('search-modal');
        if (modal) {
            openDialog(modal, '#search-input');
        }
    }

    // =========================================================================
    // 6C. Unified In-Place Member Profile Pass Sheet (Works on All 5 Pages)
    // =========================================================================
    function syncSharedProfileState() {
        const wishlistEl = document.getElementById('profile-wishlist-count');
        if (wishlistEl) {
            try {
                const favs = JSON.parse(localStorage.getItem('pawone_favorites') || '[]');
                wishlistEl.textContent = `${Array.isArray(favs) ? favs.length : 0} saved`;
            } catch (e) {
                wishlistEl.textContent = '0 saved';
            }
        }

        const badgeEl = document.getElementById('profile-bookings-count-badge');
        const latestEl = document.getElementById('profile-bookings-latest');
        if (badgeEl && latestEl) {
            try {
                const bookings = JSON.parse(localStorage.getItem('pawone_bookings') || '[]');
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
                    const itemCount = Array.isArray(latest.items)
                        ? latest.items.reduce((sum, it) => sum + (it.quantity || 1), 0)
                        : 1;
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
        modal.inert = true;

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
                            <span class="wallet-brand">PawOne Studio</span>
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
                            <button type="button" class="wallet-copy-btn" id="copy-voucher-btn">Copy PAW100</button>
                        </div>
                        <p class="wallet-perk-caption">Active Perk: HK$100 off Walk Kits, Harnesses &amp; studio events</p>
                    </div>

                    <div class="profile-activity-group">
                        <div class="profile-activity-row" id="profile-bookings-preview">
                            <div class="activity-icon-tile" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                            </div>
                            <div class="activity-row-content">
                                <div class="activity-row-head">
                                    <strong>Upcoming Bookings</strong>
                                    <span class="activity-count-pill tabular-nums" id="profile-bookings-count-badge">0 upcoming</span>
                                </div>
                                <p id="profile-bookings-latest">No upcoming sessions booked yet.</p>
                            </div>
                        </div>

                        <div class="profile-activity-row" id="profile-orders-preview">
                            <div class="activity-icon-tile" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                            </div>
                            <div class="activity-row-content">
                                <div class="activity-row-head">
                                    <strong>Recent Orders</strong>
                                    <span class="activity-count-pill tabular-nums" id="profile-orders-count-badge">0 orders</span>
                                </div>
                                <p id="profile-orders-latest">No orders placed yet.</p>
                            </div>
                        </div>
                    </div>

                    <div class="profile-quick-actions">
                        <a href="${PATH_PREFIX}reservation/reservation.html#my-bookings" class="buttonStroke" id="profile-to-bookings">View Bookings</a>
                        <a href="${PATH_PREFIX}index.html#shop-favorites" class="button" id="profile-to-shop">Browse Essentials</a>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const closeProfile = () => closeDialog(modal);
        modal.querySelector('#profile-backdrop')?.addEventListener('click', closeProfile);
        modal.querySelector('#profile-close-btn')?.addEventListener('click', closeProfile);

        modal.querySelector('#copy-voucher-btn')?.addEventListener('click', () => {
            try {
                navigator.clipboard.writeText('PAW100');
                showPawOneToast('Voucher code PAW100 copied to clipboard.');
            } catch (e) {
                showPawOneToast('Voucher Code: PAW100');
            }
        });
    }

    function openProfileSheet() {
        if (window.PAWONE_HOME_MODALS && typeof window.PAWONE_HOME_MODALS.open === 'function') {
            window.PAWONE_HOME_MODALS.open('profile-modal');
            return;
        }
        ensureProfileModalMarkup();
        syncSharedProfileState();
        const modal = document.getElementById('profile-modal');
        if (modal) {
            openDialog(modal);
        }
    }

    // =========================================================================
    // 7. Policy Modal (Refund, Privacy, Terms, Shipping)
    // =========================================================================
    function showPolicyModal(type) {
        let modal = document.getElementById('policy-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'policy-modal';
            modal.className = 'app-modal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('aria-labelledby', 'policy-modal-title');
            modal.setAttribute('aria-hidden', 'true');
            modal.inert = true;
            document.body.appendChild(modal);
        }

        const POLICIES = {
            refund: {
                title: 'Refund & Exchange Policy',
                body: `
                    <p>PawOne accepts returns and exchanges for unwashed, unworn items in original packaging within <strong>30 days of delivery</strong>.</p>
                    <p>Fittings can also be exchanged directly at any of our four Hong Kong studios (Tsim Sha Tsui, Causeway Bay, Mong Kok, Sai Kung).</p>
                    <p>Custom or hygiene-sealed items are final sale once opened. Return shipping fees are waived for studio drop-offs.</p>
                `
            },
            privacy: {
                title: 'Privacy Policy',
                body: `
                    <p>We respect your privacy. PawOne collects only the information necessary to fulfill your orders and studio workshop reservations (such as your name, contact phone, and companion details).</p>
                    <p>We never sell, rent, or distribute your personal details to third parties. All online checkouts and bookings are processed securely.</p>
                `
            },
            terms: {
                title: 'Terms of Service',
                body: `
                    <p>Welcome to PawOne. By browsing our site, purchasing gear, or booking a studio session, you agree to our terms.</p>
                    <p>All workshop reservations may be rescheduled or cancelled with full credit up to 24 hours prior to the session time. Studio fittings are complimentary for PawOne companions.</p>
                `
            },
            shipping: {
                title: 'Shipping & Delivery Policy',
                body: `
                    <p>We offer <strong>Free HK Express Delivery</strong> on all orders of <strong>HK$600 or above</strong> via SF Express.</p>
                    <p>For orders below HK$600, a flat standard delivery rate of <strong>HK$40</strong> applies across Hong Kong, Kowloon, and the New Territories. Delivery usually takes 1–3 business days.</p>
                    <p>Complimentary same-day studio pickup is also available across our 4 Hong Kong studios.</p>
                `
            }
        };

        const pol = POLICIES[type] || POLICIES.terms;

        modal.innerHTML = `
            <div class="modal-backdrop" id="policy-backdrop"></div>
            <div class="modal-dialog policy-dialog">
                <div class="policy-dialog-header">
                    <h3 class="policy-dialog-title" id="policy-modal-title">${pol.title}</h3>
                    <button type="button" class="modal-close-btn" id="policy-close-btn" aria-label="Close policy">
                        ${ICONS.close}
                    </button>
                </div>
                <div class="policy-dialog-body">${pol.body}</div>
                <div class="modal-footer modal-footer--flush">
                    <button type="button" class="button" id="policy-ok-btn">Done</button>
                </div>
            </div>
        `;

        openDialog(modal, '#policy-ok-btn');

        const closePolicy = () => closeDialog(modal);

        modal.querySelector('#policy-backdrop')?.addEventListener('click', closePolicy);
        modal.querySelector('#policy-close-btn')?.addEventListener('click', closePolicy);
        modal.querySelector('#policy-ok-btn')?.addEventListener('click', closePolicy);
    }

    // =========================================================================
    // 8. Navigation Bar, Scroll-Edge State & Active Route Highlighting
    // =========================================================================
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
                navLeft.insertBefore(hamburgerBtn, navLeft.firstChild);
            } else {
                nav.insertBefore(hamburgerBtn, nav.firstChild);
            }
        }
        hamburgerBtn.addEventListener('click', openMobileMenu);

        // Highlight active route in navigation
        const path = (window.location.pathname || '').toLowerCase();
        if (path.includes('/retail/')) {
            const studioLink = nav.querySelector('.nav-link[data-nav="retail"]');
            if (studioLink) {
                studioLink.classList.add('active-nav');
                studioLink.setAttribute('aria-current', 'page');
            }
        }

        // Scroll-edge Liquid Glass header elevation
        const headerEl = document.querySelector('.site-header');
        if (headerEl) {
            const onScroll = () => {
                headerEl.classList.toggle('is-scrolled', window.scrollY > 8);
            };
            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll();
        }

        // Store Name / Logo click (non-anchor fallback)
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
            'about': `${PATH_PREFIX}index.html#give-back`,
            'events': `${PATH_PREFIX}index.html#events`
        };

        nav.querySelectorAll('.nav-left > span').forEach(el => {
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
        });

        // Search trigger (opens in-place Spotlight Search on all 5 pages)
        const searchTriggers = nav.querySelectorAll('[data-nav="search"], #nav-search-btn');
        searchTriggers.forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                openSearchSheet();
            });
        });

        // Profile trigger (opens in-place Member Pass on all 5 pages)
        const profileTriggers = nav.querySelectorAll('[data-nav="profile"], #nav-profile-btn');
        profileTriggers.forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                openProfileSheet();
            });
        });

        // Cart trigger
        const cartTriggers = nav.querySelectorAll('[data-nav="cart"], #nav-cart-btn, .cart-nav-badge');
        cartTriggers.forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                CartManager.openDrawer();
            });
        });

        // Footer profile links open Member Pass sheet in-place
        document.querySelectorAll('footer a[href$="#profile"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                openProfileSheet();
            });
        });

        CartManager.syncUI();
    }

    // =========================================================================
    // 9. Auto-Mount on Document Load
    // =========================================================================
    function mount() {
        ensureCartDrawerMarkup();
        ensureMobileMenuMarkup();
        initGlobalNavbar();
        CartManager.syncUI();

        document.querySelectorAll('.footerNewsletterForm').forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                showPawOneToast('Thank you for subscribing to PawOne.');
                form.reset();
            });
        });

        document.querySelectorAll('.footerLegalLinks a').forEach(a => {
            a.addEventListener('click', (e) => {
                e.preventDefault();
                const href = a.getAttribute('href') || '';
                const type = href.replace(/^#/, '').toLowerCase();
                showPolicyModal(type);
            });
        });

        // Global Cmd+K / Ctrl+K Spotlight Search Shortcut & Escape Key Handler
        window.addEventListener('keydown', (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                const activeTag = document.activeElement?.tagName;
                if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') {
                    if (document.activeElement?.id !== 'search-input') return;
                }
                e.preventDefault();
                const searchModal = document.getElementById('search-modal');
                if (searchModal && searchModal.classList.contains('is-open')) {
                    if (window.PAWONE_HOME_MODALS?.close) {
                        window.PAWONE_HOME_MODALS.close('search-modal');
                    } else {
                        closeDialog(searchModal);
                    }
                } else {
                    openSearchSheet();
                }
                return;
            }

            if (e.key !== 'Escape') return;

            const cartDrawer = document.getElementById('cart-drawer');
            if (cartDrawer && cartDrawer.classList.contains('is-open')) {
                CartManager.closeDrawer();
            }

            const mobileDrawer = document.getElementById('mobile-menu-drawer');
            const mobileOverlay = document.getElementById('mobile-menu-overlay');
            if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
                if (mobileOverlay) mobileOverlay.classList.remove('is-open');
                document.getElementById('nav-hamburger-btn')?.setAttribute('aria-expanded', 'false');
                closeDialog(mobileDrawer);
            }

            document.querySelectorAll('.app-modal.is-open').forEach(modal => {
                if (window.PAWONE_HOME_MODALS && typeof window.PAWONE_HOME_MODALS.close === 'function' && (modal.id === 'search-modal' || modal.id === 'profile-modal' || modal.id === 'quickview-modal' || modal.id === 'giveback-modal')) {
                    window.PAWONE_HOME_MODALS.close(modal.id);
                } else {
                    closeDialog(modal);
                }
            });
        });

        if (window.location.hash === '#search') {
            openSearchSheet();
        } else if (window.location.hash === '#profile') {
            openProfileSheet();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount);
    } else {
        mount();
    }

    // =========================================================================
    // 10. Global UI Interface Export
    // =========================================================================
    window.PAWONE_UI = {
        resolveAssetPath,
        escapeHtml,
        showPawOneToast,
        showToast: showPawOneToast,
        showPolicyModal,
        openDialog,
        closeDialog,
        openSearchSheet,
        openProfileSheet,
        enhanceSegmentedControl
    };
    window.escapeHtml = escapeHtml;
    window.showPawOneToast = showPawOneToast;
})();
