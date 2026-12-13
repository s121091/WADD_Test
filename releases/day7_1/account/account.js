// -- PetSupper Member Center Logic -------------------------------------------------

(function () {
    'use strict';

    const DATA = window.PETSUPPER_DATA;
    const UI = window.PETSUPPER_UI;
    const CART = window.PETSUPPER_CART;
    const escapeHtml = UI.escapeHtml;

    const BOOKINGS_STORAGE_KEY = 'petsupper_bookings';
    const ORDERS_STORAGE_KEY = 'petsupper_orders';
    const FAVORITES_STORAGE_KEY = 'petsupper_favorites';

    function readStoredArray(key) {
        try {
            const raw = localStorage.getItem(key);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function saveStoredArray(key, list) {
        try {
            localStorage.setItem(key, JSON.stringify(list));
        } catch (e) {}
    }

    function parseBookingDateTile(dateStr) {
        if (!dateStr) return { month: 'HK', day: '--' };
        const clean = String(dateStr).replace(/,/g, ' ').trim();
        const parts = clean.split(/\s+/);
        const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
        let offset = 0;
        if (parts.length > 0 && weekdays.indexOf(parts[0].toUpperCase()) !== -1) {
            offset = 1;
        }
        const month = parts[offset] ? parts[offset].slice(0, 3).toUpperCase() : 'HK';
        const day = parts[offset + 1] ? parts[offset + 1] : '--';
        return { month, day };
    }

    function cleanModeLabel(label) {
        if (!label) return 'Studio Session';
        if (label === 'Group Masterclass Workshop') return 'Weekend Studio Session';
        return label;
    }

// -- Render Bookings ----------------------------------------------------------------------------------------------------------------------------------------------------------------------
    function renderBookings() {
        const listEl = document.getElementById('account-bookings-list');
        const bookings = readStoredArray(BOOKINGS_STORAGE_KEY);
        if (!listEl) return;

        if (bookings.length === 0) {
            listEl.innerHTML = `<p class="account-empty-line">No upcoming studio sessions yet. <a href="../reservation/reservation.html" class="hig-text-link">Reserve a session ›</a></p>`;
            return;
        }

        const rowsHtml = [];
        for (let i = 0; i < bookings.length; i++) {
            const b = bookings[i];
            const tile = parseBookingDateTile(b.date);
            const title = b.activityTitle || 'PetSupper Studio Session';
            const modeText = cleanModeLabel(b.modeLabel);
            const refCode = b.refCode || 'CONFIRMED';
            const dateStr = b.date || 'Scheduled date';
            const timeStr = b.time || '';
            const venue = b.venue || b.location || b.store || 'PetSupper Studio';
            const guestName = b.name || 'Alex Chan';
            const phone = b.phone || '';
            const petInfo = b.pet || b.petName || 'Companion';
            const scheduleLine = timeStr ? `${dateStr} · ${timeStr}` : dateStr;
            const contactLine = `${guestName}${phone ? ' (' + phone + ')' : ''} · ${petInfo} · ${modeText} · ${refCode}`;

            rowsHtml.push(`
                <article class="booking-row" data-booking-idx="${i}">
                    <div class="booking-date-tile" aria-hidden="true">
                        <span class="booking-date-month">${escapeHtml(tile.month)}</span>
                        <span class="booking-date-day tabular-nums">${escapeHtml(tile.day)}</span>
                    </div>
                    <div class="booking-body">
                        <h3 class="booking-title">${escapeHtml(title)}</h3>
                        <p class="booking-time-line">${escapeHtml(scheduleLine)}</p>
                        <p class="booking-venue-line">${escapeHtml(venue)}</p>
                        <p class="booking-guest-line">${escapeHtml(contactLine)}</p>
                    </div>
                    <div class="booking-actions">
                        <a href="../reservation/reservation.html#my-bookings" class="hig-text-link">Modify ›</a>
                        <button type="button" class="hig-text-danger account-cancel-btn" data-cancel-idx="${i}">Cancel</button>
                    </div>
                </article>
            `);
        }

        listEl.innerHTML = rowsHtml.join('');

        const cancelBtns = listEl.querySelectorAll('.account-cancel-btn');
        for (let i = 0; i < cancelBtns.length; i++) {
            const btn = cancelBtns[i];
            btn.addEventListener('click', () => {
                const idx = Number.parseInt(btn.getAttribute('data-cancel-idx'), 10);
                const latest = readStoredArray(BOOKINGS_STORAGE_KEY);
                if (!isNaN(idx) && latest[idx]) {
                    const removed = latest.splice(idx, 1);
                    saveStoredArray(BOOKINGS_STORAGE_KEY, latest);
                    renderBookings();
                    if (UI.syncProfileState) UI.syncProfileState();
                    UI.showToast(`Cancelled booking ${removed[0].refCode || ''}.`);
                }
            });
        }
    }

// -- Render Orders ----------------------------------------------------------------------------------------------------------------------------------------------------------
    function formatOrderDate(isoStr) {
        if (!isoStr) return 'Recent';
        const d = new Date(isoStr);
        if (isNaN(d.getTime())) return 'Recent';
        const yr = d.getFullYear();
        const mo = String(d.getMonth() + 1).padStart(2, '0');
        const dy = String(d.getDate()).padStart(2, '0');
        return `${yr}-${mo}-${dy}`;
    }

    function renderOrders() {
        const listEl = document.getElementById('account-orders-list');
        const orders = readStoredArray(ORDERS_STORAGE_KEY);
        if (!listEl) return;

        if (orders.length === 0) {
            listEl.innerHTML = `<p class="account-empty-line">No orders placed yet. <a href="../index.html#shop-favorites" class="hig-text-link">Browse essentials ›</a></p>`;
            return;
        }

        const blocksHtml = [];
        for (let i = 0; i < orders.length; i++) {
            const ord = orders[i];
            const items = Array.isArray(ord.items) ? ord.items : [];
            const itemRowsHtml = [];

            for (let j = 0; j < items.length; j++) {
                const it = items[j];
                const qty = Number(it.quantity || 1);
                const unitPrice = Number(it.price || 0);
                const lineTotal = unitPrice * qty;
                const prod = it.id ? DATA.getProduct(it.id) : null;
                const imgSrc = it.img ? DATA.resolveAssetPath(it.img) : (prod ? DATA.resolveAssetPath(prod.mainImg) : '../img/dog-1.jpg');
                const prodHref = it.id ? `../product/product.html?id=${it.id}` : '../index.html#shop-favorites';
                const variantBits = [];
                if (it.colorName) variantBits.push(it.colorName);
                if (it.size) variantBits.push(it.size);
                variantBits.push(`Qty ${qty}`);

                itemRowsHtml.push(`
                    <div class="order-item">
                        <div class="order-item-left">
                            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(it.title || 'Product')}" class="order-thumb">
                            <div>
                                <a href="${prodHref}" class="order-item-title">${escapeHtml(it.title || 'PetSupper Item')}</a>
                                <div class="order-item-meta">${escapeHtml(variantBits.join(' · '))}</div>
                            </div>
                        </div>
                        <span class="order-item-price tabular-nums">${DATA.formatPrice(lineTotal)}</span>
                    </div>
                `);
            }

            const notes = [];
            notes.push(`Subtotal ${DATA.formatPrice(ord.subtotal || 0)}`);
            if (Number(ord.discount || 0) > 0) {
                notes.push(`${ord.promoCode || 'PAW100'} -${DATA.formatPrice(ord.discount)}`);
            }
            if (Number(ord.shippingCost || 0) === 0) {
                notes.push('Free Express Delivery');
            } else {
                notes.push(`Shipping ${DATA.formatPrice(ord.shippingCost)}`);
            }

            blocksHtml.push(`
                <article class="order-block">
                    <div class="order-head">
                        <div class="order-head-left">
                            <span class="order-ref tabular-nums">Order ${escapeHtml(ord.orderRef || '')}</span>
                            <span class="order-date tabular-nums">Placed ${escapeHtml(formatOrderDate(ord.createdAt))}</span>
                        </div>
                        <span class="order-total tabular-nums">${DATA.formatPrice(ord.finalTotal || 0)}</span>
                    </div>
                    <div class="order-items">
                        ${itemRowsHtml.join('')}
                    </div>
                    <p class="order-footnote tabular-nums">${escapeHtml(notes.join(' · '))}</p>
                </article>
            `);
        }

        listEl.innerHTML = blocksHtml.join('');
    }

// -- Render Wishlist ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    function renderWishlist() {
        const gridEl = document.getElementById('account-wishlist-grid');
        const favIds = readStoredArray(FAVORITES_STORAGE_KEY);
        const validProducts = [];

        for (let i = 0; i < favIds.length; i++) {
            const prod = DATA.getProduct(favIds[i]);
            if (prod) validProducts.push(prod);
        }

        if (!gridEl) return;

        if (validProducts.length === 0) {
            gridEl.innerHTML = `<p class="account-empty-line" style="grid-column: 1 / -1;">No saved items yet. <a href="../index.html#shop-favorites" class="hig-text-link">Explore collection ›</a></p>`;
            return;
        }

        const cardsHtml = [];
        for (let i = 0; i < validProducts.length; i++) {
            const p = validProducts[i];
            const imgPath = DATA.resolveAssetPath(p.mainImg);
            cardsHtml.push(`
                <article class="account-wish-card">
                    <a href="../product/product.html?id=${p.id}" class="account-wish-visual">
                        <img src="${escapeHtml(imgPath)}" alt="${escapeHtml(p.title)}">
                    </a>
                    <div class="account-wish-body">
                        <div class="account-wish-top">
                            <a href="../product/product.html?id=${p.id}" class="account-wish-title">${escapeHtml(p.title)}</a>
                            <span class="account-wish-price tabular-nums">${DATA.formatPrice(p.price)}</span>
                        </div>
                        <div class="account-wish-actions">
                            <button type="button" class="button account-wish-add" data-pid="${p.id}">Add to Bag</button>
                            <button type="button" class="hig-text-danger account-wish-remove" data-remove-pid="${p.id}">Remove</button>
                        </div>
                    </div>
                </article>
            `);
        }

        gridEl.innerHTML = cardsHtml.join('');

        const addBtns = gridEl.querySelectorAll('.account-wish-add');
        for (let i = 0; i < addBtns.length; i++) {
            const btn = addBtns[i];
            btn.addEventListener('click', () => {
                const pid = btn.getAttribute('data-pid');
                const p = DATA.getProduct(pid);
                if (!p || !CART) return;
                const firstSw = (p.swatches && p.swatches[0]) ? p.swatches[0] : null;
                const firstDim = (p.dimensions && p.dimensions[0]) ? p.dimensions[0].label : 'Standard';
                const defaultSize = p.specType === 'wearable'
                    ? 'S'
                    : ((p.specType === 'carrier' || p.specType === 'habitat') ? firstDim : 'One Size');
                CART.addItem({
                    id: p.id,
                    title: p.title,
                    price: p.price,
                    colorName: firstSw ? firstSw.name : 'Default',
                    size: defaultSize,
                    img: DATA.resolveAssetPath(firstSw ? firstSw.img : p.mainImg),
                    quantity: 1
                });
                UI.showToast(`Added to bag: ${p.title}`);
            });
        }

        const removeBtns = gridEl.querySelectorAll('.account-wish-remove');
        for (let i = 0; i < removeBtns.length; i++) {
            const btn = removeBtns[i];
            btn.addEventListener('click', () => {
                const pid = btn.getAttribute('data-remove-pid');
                const current = readStoredArray(FAVORITES_STORAGE_KEY);
                const next = [];
                for (let j = 0; j < current.length; j++) {
                    if (current[j] !== pid) next.push(current[j]);
                }
                saveStoredArray(FAVORITES_STORAGE_KEY, next);
                renderWishlist();
                if (UI.syncProfileState) UI.syncProfileState();
                UI.showToast('Removed from wishlist.');
            });
        }
    }

    renderBookings();
    renderOrders();
    renderWishlist();
})();
