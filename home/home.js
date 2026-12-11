/**
 * PawOne Home Page Logic (home.js)
 * High-Fashion Editorial Minimalist Experience
 * Features: Dynamic Curated Product Flow (4 Default -> 12 Expandable),
 *           Category Cross-Filtering, Pure Image Swatch Swapping,
 *           Integrated Wishlist, Search & Profile Modal Controls.
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const DATA = window.PAWONE_DATA;
    const CART = window.PAWONE_CART;
    const escapeHtml = window.escapeHtml || (str => String(str || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));

    if (!DATA || !DATA.products) {
        console.error('PawOne: site-data.js not loaded prior to home.js');
        return;
    }

    // =========================================================================
    // 1. Wishlist / Favorites State
    // =========================================================================
    let favorites = new Set();
    try {
        favorites = new Set(JSON.parse(localStorage.getItem('pawone_favorites') || '[]'));
    } catch (e) {
        favorites = new Set();
    }

    function saveFavorites() {
        try {
            localStorage.setItem('pawone_favorites', JSON.stringify(Array.from(favorites)));
        } catch (e) {}
    }

    function toggleFavorite(productId, productTitle, btnEl) {
        if (favorites.has(productId)) {
            favorites.delete(productId);
            if (btnEl) btnEl.classList.remove('is-favorited');
            window.showPawOneToast(`Removed from wishlist: ${productTitle}`);
        } else {
            favorites.add(productId);
            if (btnEl) btnEl.classList.add('is-favorited');
            window.showPawOneToast(`Saved to wishlist: ${productTitle}`);
        }
        saveFavorites();
        syncFavoriteButtons();
    }

    function syncFavoriteButtons() {
        document.querySelectorAll('.flowProductFavoriteBtn').forEach(btn => {
            const pid = btn.getAttribute('data-id');
            if (pid) {
                const isFav = favorites.has(pid);
                btn.classList.toggle('is-favorited', isFav);
                btn.setAttribute('aria-pressed', isFav ? 'true' : 'false');
            }
        });
    }

    // =========================================================================
    // 2. Curated Product Flow Grid (Dynamic Rendering)
    // =========================================================================
    const sectionExpanded = {
        dog: false,
        cat: false,
        exotic: false
    };

    let activeCategoryFilter = null; // null | 'walk-kits' | 'harnesses' | 'boop-bags' | 'furniture'
    let activeCompanionFilter = 'all'; // 'all' | 'dog' | 'cat' | 'exotic'

    function updateCompanionVisibility() {
        ['dog', 'cat', 'exotic'].forEach(pet => {
            const sec = document.querySelector(`.specificFlowProductContainer[data-pet-section="${pet}"]`);
            if (!sec) return;
            const visible = activeCompanionFilter === 'all' || activeCompanionFilter === pet;
            sec.style.display = visible ? 'block' : 'none';
        });
    }

    function renderProducts() {
        const pets = ['dog', 'cat', 'exotic'];

        pets.forEach(pet => {
            const gridEl = document.getElementById(`grid-${pet}`);
            const viewAllBtn = document.querySelector(`.flowProductViewAllBtn[data-section="${pet}"]`);
            if (!gridEl) return;

            let items = Object.values(DATA.products).filter(p => p.pet === pet);

            // Apply category filter if active
            if (activeCategoryFilter) {
                items = items.filter(p => p.cat === activeCategoryFilter);
            }

            // Determine display slice
            const isExpanded = sectionExpanded[pet] || activeCategoryFilter !== null;
            const displayItems = isExpanded ? items : items.slice(0, 4);

            gridEl.innerHTML = displayItems.map(p => {
                const isFav = favorites.has(p.id);
                const resolvedMainImg = DATA.resolveAssetPath(p.mainImg);
                const swatchesHtml = (p.swatches || []).slice(0, 5).map((sw, sIdx) => {
                    const resolvedSwImg = DATA.resolveAssetPath(sw.img);
                    let bgStyle = `background-color: ${sw.hex};`;
                    if (sw.hex === 'split') {
                        bgStyle = 'background: linear-gradient(135deg, #E09F3E 50%, #5B7C99 50%);';
                    }
                    return `
                        <button type="button" 
                                class="flowProductSwatch ${sIdx === 0 ? 'flowProductIsActive' : ''}" 
                                style="${bgStyle}" 
                                title="${escapeHtml(sw.name)}"
                                data-img="${escapeHtml(resolvedSwImg)}"
                                data-color-name="${escapeHtml(sw.name)}"
                                aria-label="Color ${escapeHtml(sw.name)}"
                                aria-pressed="${sIdx === 0 ? 'true' : 'false'}"></button>
                    `;
                }).join('');

                return `
                    <article class="flowProductCard" data-id="${p.id}" data-pet="${p.pet}" data-cat="${p.cat}">
                        <div class="flowProductVisualWrapper">
                            <div class="flowProductImgFrame">
                                ${p.badge ? `<span class="flowProductBadge">${escapeHtml(p.badge)}</span>` : ''}
                                <button type="button" class="flowProductFavoriteBtn ${isFav ? 'is-favorited' : ''}" data-id="${p.id}" data-title="${escapeHtml(p.title)}" aria-label="Save ${escapeHtml(p.title)} to wishlist" aria-pressed="${isFav ? 'true' : 'false'}">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                                    </svg>
                                </button>
                                <img src="${escapeHtml(resolvedMainImg)}" alt="${escapeHtml(p.title)}" class="flowProductMainImg" loading="lazy">
                            </div>
                            <button type="button" class="flowProductQuickAddBtn" data-id="${p.id}">
                                <span class="quick-add-desktop">Quick Add — ${DATA.formatPrice(p.price)}</span>
                                <span class="quick-add-mobile">+ Add</span>
                            </button>
                        </div>
                        <div class="flowProductInfo">
                            <div class="flowProductTopRow">
                                <a href="product/product.html?id=${p.id}" class="flowProductTitle">${escapeHtml(p.title)}</a>
                                <div class="flowProductPrice">${DATA.formatPrice(p.price)}</div>
                            </div>
                            <p class="flowProductDesc">${escapeHtml(p.desc)}</p>
                            ${swatchesHtml ? `<div class="flowProductColorSwatches">${swatchesHtml}</div>` : ''}
                        </div>
                    </article>
                `;
            }).join('');

            // Update View All button text & visibility
            if (viewAllBtn) {
                if (activeCategoryFilter !== null) {
                    viewAllBtn.style.display = 'none';
                } else {
                    viewAllBtn.style.display = 'inline-flex';
                    viewAllBtn.textContent = sectionExpanded[pet] ? 'Show fewer' : 'View all 12 ›';
                    viewAllBtn.setAttribute('aria-expanded', sectionExpanded[pet] ? 'true' : 'false');
                }
            }
        });

        updateCompanionVisibility();
        bindProductGridEvents();
    }

    function bindProductGridEvents() {
        // Swatch click: Pure image swap without CSS filters
        document.querySelectorAll('.flowProductSwatch').forEach(swatchBtn => {
            swatchBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const card = swatchBtn.closest('.flowProductCard');
                if (!card) return;

                card.querySelectorAll('.flowProductSwatch').forEach(s => {
                    s.classList.remove('flowProductIsActive');
                    s.setAttribute('aria-pressed', 'false');
                });
                swatchBtn.classList.add('flowProductIsActive');
                swatchBtn.setAttribute('aria-pressed', 'true');

                const targetImg = swatchBtn.getAttribute('data-img');
                const mainImg = card.querySelector('.flowProductMainImg');
                if (mainImg && targetImg) {
                    mainImg.style.opacity = '0.6';
                    setTimeout(() => {
                        mainImg.src = targetImg;
                        mainImg.style.opacity = '1';
                    }, 80);
                }
            });
        });

        // Favorite button click
        document.querySelectorAll('.flowProductFavoriteBtn').forEach(favBtn => {
            favBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const pid = favBtn.getAttribute('data-id');
                const pTitle = favBtn.getAttribute('data-title') || 'Product';
                toggleFavorite(pid, pTitle, favBtn);
            });
        });

        // Quick Add button click
        document.querySelectorAll('.flowProductQuickAddBtn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const pid = btn.getAttribute('data-id');
                const product = DATA.getProduct(pid);
                if (!product) return;

                const activeSwatch = btn.closest('.flowProductCard')?.querySelector('.flowProductSwatch.flowProductIsActive');
                const colorName = activeSwatch?.getAttribute('data-color-name') || product.swatches?.[0]?.name || 'Default';
                const imgSrc = activeSwatch?.getAttribute('data-img') || DATA.resolveAssetPath(product.mainImg);

                const defaultSize = product.specType === 'wearable'
                    ? 'S'
                    : ((product.specType === 'carrier' || product.specType === 'habitat')
                        ? (product.dimensions?.[0]?.label || 'Standard')
                        : 'One Size');

                CART.addItem({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    colorName: colorName,
                    size: defaultSize,
                    img: imgSrc,
                    quantity: 1
                });

                window.showPawOneToast(`Added to bag: ${product.title}`);
            });
        });

        // Card click: Open Quick View on desktop, link to product page
        document.querySelectorAll('.flowProductCard').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('button') || e.target.closest('a')) return;
                const pid = card.getAttribute('data-id');
                if (pid) {
                    openQuickView(pid);
                }
            });
        });
    }

    renderProducts();

    // =========================================================================
    // 3. View All Expand / Collapse Toggles
    // =========================================================================
    document.querySelectorAll('.flowProductViewAllBtn').forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.getAttribute('data-section');
            if (section && sectionExpanded.hasOwnProperty(section)) {
                sectionExpanded[section] = !sectionExpanded[section];
                renderProducts();
            }
        });
    });

    // =========================================================================
    // 3B. Companion Quick-Switch Bar (All / Dogs / Cats / Exotics)
    // =========================================================================
    function setCompanionFilter(companion) {
        activeCompanionFilter = companion || 'all';
        document.querySelectorAll('.companion-switch-btn').forEach(btn => {
            const isMatch = btn.getAttribute('data-companion') === activeCompanionFilter;
            btn.classList.toggle('is-active', isMatch);
            btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        });
        if (activeCompanionFilter !== 'all') {
            sectionExpanded[activeCompanionFilter] = true;
        }
        renderProducts();
        const liveStatus = document.getElementById('catalog-live-status');
        if (liveStatus) {
            liveStatus.textContent = activeCompanionFilter === 'all'
                ? 'Showing all companion collections.'
                : `Showing ${activeCompanionFilter} collection.`;
        }
    }

    document.querySelectorAll('.companion-switch-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const comp = btn.getAttribute('data-companion') || 'all';
            setCompanionFilter(comp);
        });
    });

    if (window.PAWONE_UI?.enhanceSegmentedControl) {
        window.PAWONE_UI.enhanceSegmentedControl(document.querySelector('.companion-switch-bar'));
    }

    // Ensure navbar section anchor clicks (#dog-favorites, etc.) reveal target section if filtered
    document.querySelectorAll('a[href^="#dog-favorites"], a[href^="#cat-favorites"], a[href^="#exotic-favorites"]').forEach(link => {
        link.addEventListener('click', () => {
            if (activeCompanionFilter !== 'all') {
                setCompanionFilter('all');
            }
        });
    });

    // =========================================================================
    // 4. Category Cross-Filter Bar (Walk Kits, Harnesses, Poop & Care, Furniture)
    // =========================================================================
    const activeFilterChip = document.getElementById('active-category-filter-chip');
    const activeFilterLabel = document.getElementById('active-category-filter-label');

    function syncActiveCategoryChip(labelText) {
        if (!activeFilterChip) return;
        if (activeCategoryFilter) {
            if (activeFilterLabel) activeFilterLabel.textContent = `Category: ${labelText || activeCategoryFilter}`;
            activeFilterChip.hidden = false;
        } else {
            activeFilterChip.hidden = true;
        }
    }

    function clearCategoryFilter() {
        activeCategoryFilter = null;
        document.querySelectorAll('.categoryProduct').forEach(c => {
            c.classList.remove('is-active-filter');
            c.setAttribute('aria-pressed', 'false');
        });
        syncActiveCategoryChip('');
        const liveStatus = document.getElementById('catalog-live-status');
        if (liveStatus) liveStatus.textContent = 'Showing curated essentials across all categories.';
        renderProducts();
    }

    activeFilterChip?.addEventListener('click', clearCategoryFilter);

    document.querySelectorAll('.categoryProduct').forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-filter-cat');
            const label = card.querySelector('.catTitle')?.textContent?.trim() || cat;
            const liveStatus = document.getElementById('catalog-live-status');
            if (activeCategoryFilter === cat) {
                clearCategoryFilter();
            } else {
                document.querySelectorAll('.categoryProduct').forEach(c => {
                    c.classList.remove('is-active-filter');
                    c.setAttribute('aria-pressed', 'false');
                });
                activeCategoryFilter = cat;
                card.classList.add('is-active-filter');
                card.setAttribute('aria-pressed', 'true');
                syncActiveCategoryChip(label);
                if (liveStatus) liveStatus.textContent = `Filtered by ${label}.`;
                renderProducts();
            }

            const shopSection = document.getElementById('shop-favorites');
            if (shopSection) {
                shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // =========================================================================
    // 5. Hero Banner Quick Add (Flagship Convertible Dog Travel Carrier)
    // =========================================================================
    document.getElementById('hero-quick-add-btn')?.addEventListener('click', () => {
        const carrier = DATA.getProduct('dog-3');
        if (carrier) {
            CART.addItem({
                id: carrier.id,
                title: carrier.title,
                price: carrier.price,
                colorName: carrier.swatches?.[0]?.name || 'Obsidian Black',
                size: 'Standard',
                img: DATA.resolveAssetPath(carrier.mainImg),
                quantity: 1
            });
            window.showPawOneToast(`Added to bag: ${carrier.title}`);
        }
    });

    // =========================================================================
    // 6. Generic Modal Helpers (Delegated to window.PAWONE_UI for inert & focus trap)
    // =========================================================================
    function openModal(id, focusTargetSelector) {
        const modal = document.getElementById(id);
        if (!modal) return;
        if (id === 'profile-modal') {
            syncProfileBookings();
            syncProfileOrdersAndWishlist();
        }
        if (window.PAWONE_UI && typeof window.PAWONE_UI.openDialog === 'function') {
            window.PAWONE_UI.openDialog(modal, focusTargetSelector);
        } else {
            modal.inert = false;
            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
        }
    }

    function closeModal(id) {
        const modal = document.getElementById(id);
        if (!modal) return;
        if (window.PAWONE_UI && typeof window.PAWONE_UI.closeDialog === 'function') {
            window.PAWONE_UI.closeDialog(modal);
        } else {
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            modal.inert = true;
        }
    }

    window.PAWONE_HOME_MODALS = {
        open: openModal,
        close: closeModal
    };

    document.querySelectorAll('.app-modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-backdrop') || e.target.closest('.modal-close-btn')) {
                closeModal(modal.id);
            }
        });
    });

    // Give Back Mission Modal Trigger
    document.getElementById('giveback-learn-more-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('giveback-modal');
    });
    document.getElementById('giveback-ok-btn')?.addEventListener('click', () => {
        closeModal('giveback-modal');
    });

    // =========================================================================
    // 7. Quick View Modal Management
    // =========================================================================
    let qvQuantity = 1;
    let qvSelectedColor = 'Default';
    let qvSelectedImg = '';
    let currentQvProduct = null;

    function openQuickView(productId) {
        const product = DATA.getProduct(productId);
        if (!product) return;
        currentQvProduct = product;

        qvQuantity = 1;
        qvSelectedColor = product.swatches?.[0]?.name || 'Default';
        qvSelectedImg = DATA.resolveAssetPath(product.swatches?.[0]?.img || product.mainImg);

        const imgEl = document.getElementById('quickview-img');
        const badgeEl = document.getElementById('quickview-badge');
        const titleEl = document.getElementById('quickview-title');
        const priceEl = document.getElementById('quickview-price');
        const descEl = document.getElementById('quickview-desc');
        const colorLabel = document.getElementById('quickview-selected-color');
        const swatchesContainer = document.getElementById('quickview-swatches');
        const qtyVal = document.getElementById('qv-qty-val');
        const viewFullBtn = document.getElementById('quickview-view-product-btn');
        const favBtn = document.getElementById('quickview-fav-btn');

        if (imgEl) {
            imgEl.src = qvSelectedImg;
            imgEl.alt = product.title;
        }
        if (badgeEl) {
            badgeEl.textContent = product.badge || 'SIGNATURE';
            badgeEl.style.display = product.badge ? 'inline-block' : 'none';
        }
        if (titleEl) titleEl.textContent = product.title;
        if (priceEl) priceEl.textContent = DATA.formatPrice(product.price);
        if (descEl) descEl.textContent = product.desc;
        if (colorLabel) colorLabel.textContent = qvSelectedColor;
        if (qtyVal) qtyVal.textContent = qvQuantity;
        if (viewFullBtn) viewFullBtn.href = `product/product.html?id=${product.id}`;

        if (favBtn) {
            const isSaved = favorites.has(product.id);
            favBtn.textContent = isSaved ? 'Saved in Wishlist' : 'Save to Wishlist';
            favBtn.setAttribute('aria-pressed', isSaved ? 'true' : 'false');
        }

        // Render Swatches
        if (swatchesContainer) {
            swatchesContainer.innerHTML = (product.swatches || []).map((sw, idx) => {
                const resolved = DATA.resolveAssetPath(sw.img);
                let bgStyle = `background-color: ${sw.hex};`;
                if (sw.hex === 'split') {
                    bgStyle = 'background: linear-gradient(135deg, #E09F3E 50%, #5B7C99 50%);';
                }
                return `
                    <button type="button" 
                            class="quickview-swatch ${idx === 0 ? 'is-active' : ''}" 
                            style="${bgStyle}" 
                            data-img="${escapeHtml(resolved)}"
                            data-name="${escapeHtml(sw.name)}"
                            aria-label="Color ${escapeHtml(sw.name)}"
                            aria-pressed="${idx === 0 ? 'true' : 'false'}"></button>
                `;
            }).join('');

            swatchesContainer.querySelectorAll('.quickview-swatch').forEach(sw => {
                sw.addEventListener('click', () => {
                    swatchesContainer.querySelectorAll('.quickview-swatch').forEach(s => {
                        s.classList.remove('is-active');
                        s.setAttribute('aria-pressed', 'false');
                    });
                    sw.classList.add('is-active');
                    sw.setAttribute('aria-pressed', 'true');

                    const swName = sw.getAttribute('data-name');
                    const swImg = sw.getAttribute('data-img');
                    qvSelectedColor = swName || 'Default';
                    qvSelectedImg = swImg;

                    if (colorLabel) colorLabel.textContent = qvSelectedColor;
                    if (imgEl && swImg) {
                        imgEl.style.opacity = '0.5';
                        setTimeout(() => {
                            imgEl.src = swImg;
                            imgEl.style.opacity = '1';
                        }, 75);
                    }
                });
            });
        }

        openModal('quickview-modal');
    }

    // Quick View Stepper
    document.getElementById('qv-qty-minus')?.addEventListener('click', () => {
        if (qvQuantity > 1) {
            qvQuantity--;
            const val = document.getElementById('qv-qty-val');
            if (val) val.textContent = qvQuantity;
        }
    });

    document.getElementById('qv-qty-plus')?.addEventListener('click', () => {
        if (qvQuantity < 10) {
            qvQuantity++;
            const val = document.getElementById('qv-qty-val');
            if (val) val.textContent = qvQuantity;
        }
    });

    // Quick View Add to Bag
    document.getElementById('quickview-add-cart-btn')?.addEventListener('click', () => {
        if (!currentQvProduct) return;
        const defaultQvSize = currentQvProduct.specType === 'wearable'
            ? 'S'
            : ((currentQvProduct.specType === 'carrier' || currentQvProduct.specType === 'habitat')
                ? (currentQvProduct.dimensions?.[0]?.label || 'Standard')
                : 'One Size');
        CART.addItem({
            id: currentQvProduct.id,
            title: currentQvProduct.title,
            price: currentQvProduct.price,
            colorName: qvSelectedColor,
            size: defaultQvSize,
            img: qvSelectedImg || DATA.resolveAssetPath(currentQvProduct.mainImg),
            quantity: qvQuantity
        });
        closeModal('quickview-modal');
        window.showPawOneToast(`Added to bag: ${currentQvProduct.title}`);
    });

    // Quick View Wishlist
    document.getElementById('quickview-fav-btn')?.addEventListener('click', () => {
        if (!currentQvProduct) return;
        const favBtn = document.getElementById('quickview-fav-btn');
        toggleFavorite(currentQvProduct.id, currentQvProduct.title, null);
        if (favBtn) {
            const isSaved = favorites.has(currentQvProduct.id);
            favBtn.textContent = isSaved ? 'Saved in Wishlist' : 'Save to Wishlist';
            favBtn.setAttribute('aria-pressed', isSaved ? 'true' : 'false');
        }
    });

    // =========================================================================
    // 8. Search Modal Management
    // =========================================================================
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results-list');
    const searchStatusLive = document.getElementById('search-status-live');

    function renderSearchResults(query) {
        if (!searchResults) return;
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
            const resolvedImg = DATA.resolveAssetPath(p.mainImg);
            return `
                <a href="product/product.html?id=${p.id}" class="search-result-row">
                    <img src="${escapeHtml(resolvedImg)}" alt="${escapeHtml(p.title)}" class="search-result-img">
                    <div>
                        <div class="search-result-title">${escapeHtml(p.title)}</div>
                        <div class="search-result-meta">${escapeHtml(p.pet.toUpperCase())} · ${escapeHtml(p.cat)}</div>
                    </div>
                    <div class="search-result-price">${DATA.formatPrice(p.price)}</div>
                </a>
            `;
        }).join('');
    }

    searchInput?.addEventListener('input', (e) => {
        renderSearchResults(e.target.value);
    });

    document.querySelectorAll('.search-tag-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const term = chip.getAttribute('data-query') || '';
            if (searchInput) {
                searchInput.value = term;
                searchInput.focus();
                renderSearchResults(term);
            }
        });
    });

    // =========================================================================
    // 9. Profile Modal Actions & Bookings Sync
    // =========================================================================
    function syncProfileBookings() {
        const badgeEl = document.getElementById('profile-bookings-count-badge');
        const latestEl = document.getElementById('profile-bookings-latest');
        if (!badgeEl || !latestEl) return;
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
                latestEl.innerHTML = `<span style="font-weight: 500; color: var(--text-main);">${escapeHtml(dateStr)} ${escapeHtml(timeStr)}</span> · ${escapeHtml(locationStr)}${escapeHtml(guestStr)}`;
            } else {
                badgeEl.textContent = '0 upcoming';
                latestEl.textContent = 'No upcoming sessions booked yet.';
            }
        } catch (e) {
            badgeEl.textContent = '0 upcoming';
            latestEl.textContent = 'No upcoming sessions booked yet.';
        }
    }

    function syncProfileOrdersAndWishlist() {
        const wishlistEl = document.getElementById('profile-wishlist-count');
        if (wishlistEl) {
            wishlistEl.textContent = `${favorites.size} saved`;
        }

        const ordersBadge = document.getElementById('profile-orders-count-badge');
        const ordersLatest = document.getElementById('profile-orders-latest');
        if (!ordersBadge || !ordersLatest) return;

        try {
            const orders = JSON.parse(localStorage.getItem('pawone_orders') || '[]');
            if (Array.isArray(orders) && orders.length > 0) {
                ordersBadge.textContent = `${orders.length} order${orders.length === 1 ? '' : 's'}`;
                const latest = orders[0];
                const itemCount = Array.isArray(latest.items)
                    ? latest.items.reduce((sum, it) => sum + (it.quantity || 1), 0)
                    : 1;
                ordersLatest.innerHTML = `<span style="font-weight: 500; color: var(--text-main);">${escapeHtml(latest.orderRef)}</span> · ${itemCount} item${itemCount === 1 ? '' : 's'} · HK$${Number(latest.finalTotal || 0).toLocaleString('en-US')}`;
            } else {
                ordersBadge.textContent = '0 orders';
                ordersLatest.textContent = 'No orders placed yet.';
            }
        } catch (e) {
            ordersBadge.textContent = '0 orders';
            ordersLatest.textContent = 'No orders placed yet.';
        }
    }

    document.getElementById('copy-voucher-btn')?.addEventListener('click', () => {
        try {
            navigator.clipboard.writeText('PAW100');
            window.showPawOneToast('Voucher code PAW100 copied to clipboard');
        } catch (e) {
            window.showPawOneToast('Voucher Code: PAW100');
        }
    });

    document.getElementById('profile-to-shop')?.addEventListener('click', () => {
        closeModal('profile-modal');
        const shop = document.getElementById('shop-favorites');
        if (shop) shop.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // =========================================================================
    // 10. Hash Change Navigation Handler
    // =========================================================================
    function handleHash() {
        const hash = window.location.hash;
        if (hash === '#search') {
            openModal('search-modal', '#search-input');
        } else if (hash === '#profile') {
            openModal('profile-modal');
        }
    }

    window.addEventListener('hashchange', handleHash);
    handleHash();
});
