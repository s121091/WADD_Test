// -- PetSupper Home Logic ----------------------------------------------------

(function () {
    'use strict';

    const DATA = window.PETSUPPER_DATA;
    const CART = window.PETSUPPER_CART;
    const UI = window.PETSUPPER_UI;
    const escapeHtml = UI.escapeHtml;

    function findParentByClass(el, cls) {
        let node = el;
        while (node && node !== document) {
            if (node.classList && node.classList.contains(cls)) return node;
            node = node.parentNode;
        }
        return null;
    }

    function isButtonOrLink(el) {
        let node = el;
        while (node && node !== document) {
            if (node.tagName === 'BUTTON' || node.tagName === 'A') return true;
            node = node.parentNode;
        }
        return false;
    }

// -- Wishlist State ------------------------------------------------------------------------
    let favorites = new Set();
    try {
        favorites = new Set(JSON.parse(localStorage.getItem('petsupper_favorites') || '[]'));
    } catch (e) {
        favorites = new Set();
    }

    function saveFavorites() {
        try {
            const list = [];
            for (const item of favorites) {
                list.push(item);
            }
            localStorage.setItem('petsupper_favorites', JSON.stringify(list));
        } catch (e) {}
    }

    function toggleFavorite(productId, productTitle, btnEl) {
        if (favorites.has(productId)) {
            favorites.delete(productId);
            if (btnEl) btnEl.classList.remove('is-favorited');
            UI.showToast(`Removed from wishlist: ${productTitle}`);
        } else {
            favorites.add(productId);
            if (btnEl) btnEl.classList.add('is-favorited');
            UI.showToast(`Saved to wishlist: ${productTitle}`);
        }
        saveFavorites();
        syncFavoriteButtons();
    }

    function syncFavoriteButtons() {
        const favBtns = document.querySelectorAll('.flowProductFavoriteBtn');
        for (let i = 0; i < favBtns.length; i++) {
            const btn = favBtns[i];
            const pid = btn.getAttribute('data-id');
            if (pid) {
                if (favorites.has(pid)) {
                    btn.classList.add('is-favorited');
                } else {
                    btn.classList.remove('is-favorited');
                }
            }
        }
    }

// -- Product Grid ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    const sectionExpanded = {
        dog: false,
        cat: false,
        exotic: false
    };

    let activeCategoryFilter = null; // null | 'walk-kits' | 'harnesses' | 'boop-bags' | 'furniture'
    let activeCompanionFilter = 'all'; // 'all' | 'dog' | 'cat' | 'exotic'

    function updateCompanionVisibility() {
        const pets = ['dog', 'cat', 'exotic'];
        for (let i = 0; i < pets.length; i++) {
            const pet = pets[i];
            const sec = document.querySelector(`.specificFlowProductContainer[data-pet-section="${pet}"]`);
            if (!sec) continue;
            const visible = activeCompanionFilter === 'all' || activeCompanionFilter === pet;
            sec.style.display = visible ? 'block' : 'none';
        }
    }

    function renderProducts() {
        const pets = ['dog', 'cat', 'exotic'];
        const productKeys = Object.keys(DATA.products);

        for (let pIdx = 0; pIdx < pets.length; pIdx++) {
            const pet = pets[pIdx];
            const gridEl = document.getElementById(`grid-${pet}`);
            const viewAllBtn = document.querySelector(`.flowProductViewAllBtn[data-section="${pet}"]`);
            if (!gridEl) continue;

            const items = [];
            for (let k = 0; k < productKeys.length; k++) {
                const item = DATA.products[productKeys[k]];
                if (item.pet === pet && (!activeCategoryFilter || item.cat === activeCategoryFilter)) {
                    items.push(item);
                }
            }

            const isExpanded = sectionExpanded[pet] || activeCategoryFilter !== null;
            const displayItems = isExpanded ? items : items.slice(0, 4);

            gridEl.innerHTML = displayItems.map(p => {
                const isFav = favorites.has(p.id);
                const resolvedMainImg = DATA.resolveAssetPath(p.mainImg);
                const swatchesHtml = (p.swatches || []).slice(0, 5).map((sw, sIdx) => {
                    const resolvedSwImg = DATA.resolveAssetPath(sw.img);
                    let bgStyle = `background-color: ${sw.hex};`;
                    if (sw.hex === 'split') {
                        bgStyle = 'background-image: linear-gradient(135deg, #E09F3E 50%, #5B7C99 50%);';
                    }
                    return `
                        <button type="button" 
                                class="flowProductSwatch ${sIdx === 0 ? 'flowProductIsActive' : ''}" 
                                style="${bgStyle}" 
                                title="${escapeHtml(sw.name)}"
                                data-swatch-index="${sIdx}"
                                data-img="${escapeHtml(resolvedSwImg)}"
                                data-color-name="${escapeHtml(sw.name)}"
                                aria-label="Color ${escapeHtml(sw.name)}"></button>
                    `;
                }).join('');

                return `
                    <article class="flowProductCard" data-id="${p.id}" data-pet="${p.pet}" data-cat="${p.cat}">
                        <div class="flowProductVisualWrapper">
                            <div class="flowProductImgFrame">
                                ${p.badge ? `<span class="flowProductBadge">${escapeHtml(p.badge)}</span>` : ''}
                                <button type="button" class="flowProductFavoriteBtn ${isFav ? 'is-favorited' : ''}" data-id="${p.id}" data-title="${escapeHtml(p.title)}" aria-label="Save ${escapeHtml(p.title)} to wishlist">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                                    </svg>
                                </button>
                                <img src="${escapeHtml(resolvedMainImg)}" alt="${escapeHtml(p.title)}" class="flowProductMainImg" data-fallback-img="${escapeHtml(resolvedMainImg)}" onerror="this.onerror=null;if(this.dataset.fallbackImg)this.src=this.dataset.fallbackImg;" loading="lazy">
                            </div>
                            <button type="button" class="flowProductQuickAddBtn" data-id="${p.id}">
                                <span class="quick-add-desktop">Quick Add — ${DATA.formatPrice(p.price)}</span>
                                <span class="quick-add-mobile">+ Add</span>
                            </button>
                        </div>
                        <div class="flowProductInfo">
                            <div class="flowProductTopRow">
                                <a href="#shop-favorites" class="flowProductTitle">${escapeHtml(p.title)}</a>
                                <div class="flowProductPrice">${DATA.formatPrice(p.price)}</div>
                            </div>
                            <p class="flowProductDesc">${escapeHtml(p.desc)}</p>
                            ${swatchesHtml ? `<div class="flowProductColorSwatches">${swatchesHtml}</div>` : ''}
                        </div>
                    </article>
                `;
            }).join('');

            if (viewAllBtn) {
                if (activeCategoryFilter !== null) {
                    viewAllBtn.style.display = 'none';
                } else {
                    viewAllBtn.style.display = 'inline-flex';
                    viewAllBtn.textContent = sectionExpanded[pet] ? 'Show fewer' : 'View all 12 ›';
                }
            }
        }

        updateCompanionVisibility();
        bindProductGridEvents();
    }

    function bindProductGridEvents() {
        const swatchBtns = document.querySelectorAll('.flowProductSwatch');
        for (let i = 0; i < swatchBtns.length; i++) {
            const swatchBtn = swatchBtns[i];
            swatchBtn.addEventListener('click', () => {
                const card = findParentByClass(swatchBtn, 'flowProductCard');
                if (!card) return;

                const cardSwatches = card.querySelectorAll('.flowProductSwatch');
                for (let j = 0; j < cardSwatches.length; j++) {
                    cardSwatches[j].classList.remove('flowProductIsActive');
                }
                swatchBtn.classList.add('flowProductIsActive');

                const targetImg = swatchBtn.getAttribute('data-img');
                const swIdx = swatchBtn.getAttribute('data-swatch-index') || '0';
                const pid = card.getAttribute('data-id');
                const titleLink = card.querySelector('.flowProductTitle');
                if (titleLink && pid) {
                    titleLink.href = `product/product.html?id=${pid}&c=${swIdx}`;
                }
                const mainImg = card.querySelector('.flowProductMainImg');
                if (mainImg && targetImg) {
                    mainImg.style.opacity = '0.6';
                    setTimeout(() => {
                        mainImg.src = targetImg;
                        mainImg.style.opacity = '1';
                    }, 80);
                }
            });
        }

        const favBtns = document.querySelectorAll('.flowProductFavoriteBtn');
        for (let i = 0; i < favBtns.length; i++) {
            const favBtn = favBtns[i];
            favBtn.addEventListener('click', () => {
                const pid = favBtn.getAttribute('data-id');
                const pTitle = favBtn.getAttribute('data-title') || 'Product';
                toggleFavorite(pid, pTitle, favBtn);
            });
        }

        const quickAddBtns = document.querySelectorAll('.flowProductQuickAddBtn');
        for (let i = 0; i < quickAddBtns.length; i++) {
            const btn = quickAddBtns[i];
            btn.addEventListener('click', () => {
                const pid = btn.getAttribute('data-id');
                const product = DATA.getProduct(pid);
                if (!product) return;

                const card = findParentByClass(btn, 'flowProductCard');
                const activeSwatch = card ? card.querySelector('.flowProductSwatch.flowProductIsActive') : null;
                const firstSwatchName = (product.swatches && product.swatches[0]) ? product.swatches[0].name : 'Default';
                const colorName = activeSwatch ? (activeSwatch.getAttribute('data-color-name') || firstSwatchName) : firstSwatchName;
                const imgSrc = activeSwatch ? (activeSwatch.getAttribute('data-img') || DATA.resolveAssetPath(product.mainImg)) : DATA.resolveAssetPath(product.mainImg);

                const firstDimLabel = (product.dimensions && product.dimensions[0]) ? product.dimensions[0].label : 'Standard';
                const defaultSize = product.specType === 'wearable'
                    ? 'S'
                    : ((product.specType === 'carrier' || product.specType === 'habitat') ? firstDimLabel : 'One Size');

                CART.addItem({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    colorName: colorName,
                    size: defaultSize,
                    img: imgSrc,
                    quantity: 1
                });

                UI.showToast(`Added to bag: ${product.title}`);
            });
        }

        const cards = document.querySelectorAll('.flowProductCard');
        for (let i = 0; i < cards.length; i++) {
            const card = cards[i];
            card.addEventListener('click', (e) => {
                if (isButtonOrLink(e.target)) return;
                const pid = card.getAttribute('data-id');
                if (pid) {
                    const activeSwatch = card.querySelector('.flowProductSwatch.flowProductIsActive');
                    const parsedIdx = activeSwatch ? Number.parseInt(activeSwatch.getAttribute('data-swatch-index'), 10) : 0;
                    const colorIdx = isNaN(parsedIdx) ? 0 : parsedIdx;
                    UI.showToast(`Selected ${card.querySelector(".flowProductTitle")?.textContent || "item"} — Detail page coming soon`);
                }
            });
        }
    }

    renderProducts();

// -- View All Toggles -----------------------------------------------------
    const viewAllBtns = document.querySelectorAll('.flowProductViewAllBtn');
    for (let i = 0; i < viewAllBtns.length; i++) {
        const btn = viewAllBtns[i];
        btn.addEventListener('click', () => {
            const section = btn.getAttribute('data-section');
            if (section && sectionExpanded.hasOwnProperty(section)) {
                sectionExpanded[section] = !sectionExpanded[section];
                renderProducts();
            }
        });
    }

// -- Companion Filter ----------------------------------------------------------------------------------------------------------------
    function setCompanionFilter(companion) {
        activeCompanionFilter = companion || 'all';
        const compBtns = document.querySelectorAll('.companion-switch-btn');
        for (let i = 0; i < compBtns.length; i++) {
            const btn = compBtns[i];
            if (btn.getAttribute('data-companion') === activeCompanionFilter) {
                btn.classList.add('is-active');
            } else {
                btn.classList.remove('is-active');
            }
        }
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

    const switchBtns = document.querySelectorAll('.companion-switch-btn');
    for (let i = 0; i < switchBtns.length; i++) {
        const btn = switchBtns[i];
        btn.addEventListener('click', () => {
            const comp = btn.getAttribute('data-companion') || 'all';
            setCompanionFilter(comp);
        });
    }

    const navAnchors = document.querySelectorAll('a[href^="#dog-favorites"], a[href^="#cat-favorites"], a[href^="#exotic-favorites"]');
    for (let i = 0; i < navAnchors.length; i++) {
        navAnchors[i].addEventListener('click', () => {
            if (activeCompanionFilter !== 'all') {
                setCompanionFilter('all');
            }
        });
    }

// -- Category Filter Bar ------------------------------------------------------------------------------------------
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
        const catCards = document.querySelectorAll('.categoryProduct');
        for (let i = 0; i < catCards.length; i++) {
            catCards[i].classList.remove('is-active-filter');
        }
        syncActiveCategoryChip('');
        const liveStatus = document.getElementById('catalog-live-status');
        if (liveStatus) liveStatus.textContent = 'Showing curated essentials across all categories.';
        renderProducts();
    }

    if (activeFilterChip) {
        activeFilterChip.addEventListener('click', clearCategoryFilter);
    }

    const catCards = document.querySelectorAll('.categoryProduct');
    for (let i = 0; i < catCards.length; i++) {
        const card = catCards[i];
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-filter-cat');
            const titleEl = card.querySelector('.catTitle');
            const label = titleEl ? titleEl.textContent.trim() : cat;
            const liveStatus = document.getElementById('catalog-live-status');
            if (activeCategoryFilter === cat) {
                clearCategoryFilter();
            } else {
                const allCats = document.querySelectorAll('.categoryProduct');
                for (let j = 0; j < allCats.length; j++) {
                    allCats[j].classList.remove('is-active-filter');
                }
                activeCategoryFilter = cat;
                card.classList.add('is-active-filter');
                syncActiveCategoryChip(label);
                if (liveStatus) liveStatus.textContent = `Filtered by ${label}.`;
                renderProducts();
            }

            const shopSection = document.getElementById('shop-favorites');
            if (shopSection) {
                UI.scrollToElement(shopSection);
            }
        });
    }

    const heroQuickAddBtn = document.getElementById('hero-quick-add-btn');
    if (heroQuickAddBtn) {
        heroQuickAddBtn.addEventListener('click', () => {
            const dogSec = document.getElementById('dog-favorites');
            if (dogSec) UI.scrollToElement(dogSec);
        });
    }
})();