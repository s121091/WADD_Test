/**
 * PawOne Product Order & Detail Page Architecture (product.js)
 * Standard: Wild One & Apple Aesthetic Benchmark
 * Zero AI-Slop, 100% Offline / file:// Compatible, Species-Specific Dynamic Specs
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // =========================================================================
    // 1. Data Layer & Helpers (Standardized on window.PAWONE_UI)
    // =========================================================================
    const UI = window.PAWONE_UI || {};
    const escapeHtml = UI.escapeHtml || window.escapeHtml || (str => String(str || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
    const resolveImg = UI.resolveAssetPath || (p => p ? '../' + p.replace(/^(\.\.\/|\.\/)+/, '') : '');
    const showToast = UI.showToast || window.showPawOneToast || (() => {});

    // =========================================================================
    // 2. Identify Product & Category Spec from Unified Data Layer
    // =========================================================================
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || 'dog-1';
    
    // Read from window.PAWONE_DATA
    const product = (window.PAWONE_DATA && window.PAWONE_DATA.getProduct(productId)) ||
                    (window.PAWONE_DATA && window.PAWONE_DATA.getProduct('dog-1')) || {
                        id: 'dog-1',
                        pet: 'dog',
                        cat: 'harnesses',
                        title: 'Cushioned Dog Harness',
                        price: 380,
                        badge: 'BESTSELLER',
                        desc: 'Soft-stretch body with 3 leash link points',
                        mainImg: 'img/dog-1.jpg',
                        specType: 'wearable',
                        swatches: [{ hex: '#8c5a43', name: 'Saddle Terracotta', img: 'img/dog-1.jpg' }]
                    };

    const categorySpec = (window.PAWONE_DATA && window.PAWONE_DATA.getCategorySpec(product.pet, product.cat, product.id)) || {
        features: [],
        materials: { materials: '', care: '', shipping: '' },
        reviews: []
    };

    // Update gallery studio perk copy to match species & product type
    const perkTitleEl = document.getElementById('perk-studio-title');
    const perkDescEl = document.getElementById('perk-studio-desc');
    if (perkTitleEl && perkDescEl) {
        if (product.specType === 'wearable') {
            perkTitleEl.textContent = 'In-Studio Harness & Gear Fitting';
            perkDescEl.textContent = 'Need sizing or tactile help? Visit our Tsim Sha Tsui or Causeway Bay studios.';
        } else if (product.pet === 'exotic' && (product.specType === 'habitat' || product.specType === 'carrier')) {
            perkTitleEl.textContent = 'In-Studio Habitat Consultation';
            perkDescEl.textContent = 'Need enclosure layout or ventilation guidance? Visit our Mong Kok Exotic Studio or Tsim Sha Tsui Flagship.';
        } else {
            perkTitleEl.textContent = 'In-Studio Material & Care Advice';
            perkDescEl.textContent = 'Explore materials in person or arrange 2-hour pickup at our Tsim Sha Tsui or Causeway Bay studios.';
        }
    }

    const formatPrice = (window.PAWONE_DATA && window.PAWONE_DATA.formatPrice) || function (val) {
        return `HK$${Math.round(val || 0).toLocaleString()}`;
    };

    // Update Meta Title & Breadcrumbs
    document.title = `Buy ${product.title} - PawOne`;
    const crumbTitle = document.getElementById('crumb-title');
    const crumbCategory = document.getElementById('crumb-category');
    if (crumbTitle) crumbTitle.textContent = product.title;
    if (crumbCategory) {
        const catMap = {
            'dog': 'Dog Gear',
            'cat': 'Cat Collection',
            'exotic': 'Exotic Pet Habitats'
        };
        crumbCategory.textContent = catMap[product.pet] || 'All Pet Gear';
        crumbCategory.href = `../index.html#${product.pet}-favorites`;
    }

    // Populate Header Block Info
    const titleEl = document.getElementById('product-title');
    const descEl = document.getElementById('product-desc');
    const priceEl = document.getElementById('product-price');
    const installmentEl = document.getElementById('product-installment-val');
    const badgeEl = document.getElementById('product-badge');
    const addToBagPrice = document.getElementById('add-to-bag-price');

    if (titleEl) titleEl.textContent = product.title;
    if (descEl) descEl.textContent = product.desc;
    if (priceEl) priceEl.textContent = formatPrice(product.price);
    if (installmentEl) installmentEl.textContent = formatPrice(Math.round(product.price / 4));
    if (addToBagPrice) addToBagPrice.textContent = formatPrice(product.price);
    if (badgeEl) {
        badgeEl.textContent = product.badge || 'Signature Gear';
        badgeEl.style.display = product.badge ? 'inline-block' : 'none';
    }

    // Differentiated Rating & Scorecard sync (P1-1)
    const productRating = Number(product.rating || 4.9).toFixed(1);
    const productReviewCount = Number(product.reviewCount || 128);
    const productRecommendPct = Number(product.recommendPct || 98);

    const ratingCountEl = document.getElementById('product-rating-count');
    if (ratingCountEl) ratingCountEl.textContent = `(${productReviewCount.toLocaleString('en-US')} Reviews)`;

    document.querySelectorAll('.rating-score').forEach(el => {
        el.textContent = productRating;
    });

    const bigScoreEl = document.querySelector('.scorecard-big-number');
    if (bigScoreEl) bigScoreEl.textContent = productRating;

    const recPillEl = document.querySelector('.scorecard-recommend-pill');
    if (recPillEl) recPillEl.textContent = `${productRecommendPct}% of customers recommend this item`;

    // Dynamic Star Distribution Bars based on productRating
    const distFillBars = document.querySelectorAll('.dist-bar-fill');
    const distPcts = document.querySelectorAll('.dist-pct');
    if (distFillBars.length === 5 && distPcts.length === 5) {
        let pcts = [86, 10, 2, 1, 1];
        if (productRating >= 5.0) pcts = [94, 5, 1, 0, 0];
        else if (productRating >= 4.9) pcts = [88, 9, 2, 1, 0];
        else if (productRating >= 4.8) pcts = [82, 13, 3, 1, 1];
        else if (productRating >= 4.7) pcts = [76, 17, 4, 2, 1];
        else pcts = [70, 21, 5, 2, 2];

        pcts.forEach((pct, idx) => {
            distFillBars[idx].style.width = `${pct}%`;
            distPcts[idx].textContent = `${pct}%`;
        });
    }

    // Active Selection State
    let selectedColorName = product.swatches && product.swatches.length > 0 ? product.swatches[0].name : 'Default';
    let selectedColorImg = product.swatches && product.swatches.length > 0 ? product.swatches[0].img : product.mainImg;
    let selectedSizeOrDimension = 'S';
    let purchaseQuantity = 1;

    const mainImgEl = document.getElementById('product-main-img');
    const swatchesContainer = document.getElementById('product-color-swatches');
    const selectedColorLabel = document.getElementById('product-selected-color');

    // =========================================================================
    // 3. Render Swatches (Step 1)
    // =========================================================================
    function renderSwatches() {
        if (!swatchesContainer) return;
        swatchesContainer.innerHTML = '';

        if (!product.swatches || product.swatches.length === 0) {
            swatchesContainer.innerHTML = '<span class="color-guarantee-note">Standard studio finish</span>';
            return;
        }

        product.swatches.forEach((sw, idx) => {
            const swatchBtn = document.createElement('button');
            swatchBtn.type = 'button';
            swatchBtn.className = 'product-swatch-item' + (idx === 0 ? ' is-selected' : '');
            swatchBtn.setAttribute('role', 'radio');
            swatchBtn.setAttribute('aria-checked', idx === 0 ? 'true' : 'false');
            swatchBtn.setAttribute('data-color-name', sw.name);
            swatchBtn.setAttribute('data-variant-img', sw.img);
            swatchBtn.title = sw.name;
            swatchBtn.setAttribute('aria-label', `Select color ${sw.name}`);

            if (sw.hex === 'split') {
                swatchBtn.style.background = 'linear-gradient(135deg, #f8c57c 50%, #7dbcd1 50%)';
            } else {
                swatchBtn.style.backgroundColor = sw.hex;
            }

            swatchBtn.addEventListener('click', () => {
                document.querySelectorAll('.product-swatch-item').forEach(b => {
                    b.classList.remove('is-selected');
                    b.setAttribute('aria-checked', 'false');
                });
                swatchBtn.classList.add('is-selected');
                swatchBtn.setAttribute('aria-checked', 'true');

                selectedColorName = sw.name;
                selectedColorImg = sw.img;

                if (selectedColorLabel) selectedColorLabel.textContent = sw.name;

                // Smooth main visual swap
                if (mainImgEl) {
                    mainImgEl.style.opacity = '0.4';
                    setTimeout(() => {
                        mainImgEl.src = resolveImg(sw.img);
                        mainImgEl.style.opacity = '1';
                    }, 60);
                }

                if (typeof syncStickyBuyBar === 'function') syncStickyBuyBar();
                showToast(`Selected Color: ${sw.name}`);
            });

            swatchesContainer.appendChild(swatchBtn);
        });

        if (selectedColorLabel && product.swatches.length > 0) {
            selectedColorLabel.textContent = product.swatches[0].name;
        }
        if (mainImgEl && selectedColorImg) {
            mainImgEl.src = resolveImg(selectedColorImg);
            mainImgEl.alt = product.title;
        }
    }

    renderSwatches();

    // =========================================================================
    // 5. Dynamic Sizing & Dimension Selector (Step 2)
    // =========================================================================
    const stepSizeEyebrow = document.getElementById('step-size-eyebrow');
    const stepSizeTitle = document.getElementById('step-size-title');
    const openSizeGuideBtn = document.getElementById('open-size-guide-btn');
    const sizeGrid = document.getElementById('product-size-grid');
    const dimensionGrid = document.getElementById('product-dimension-grid');
    const accessoryBox = document.getElementById('product-accessory-box');
    const sizeFitText = document.getElementById('size-fit-text');

    // Species-Specific Wearable Sizes Data
    const SPECIES_WEARABLE_SIZES = {
        dog: [
            { size: 'XS', chest: 'Chest 10"–14"', fit: 'Fits chest 10"–14" (25–35 cm) · Up to 4.5 kg (Chihuahua, Yorkie, Puppies)' },
            { size: 'S',  chest: 'Chest 14"–18"', fit: 'Fits chest 14"–18" (35–46 cm) · 4.5–10 kg (Frenchie, Pug, Boston Terrier)' },
            { size: 'M',  chest: 'Chest 18"–24"', fit: 'Fits chest 18"–24" (46–61 cm) · 10–18 kg (Corgi, Beagle, Cocker Spaniel)' },
            { size: 'L',  chest: 'Chest 24"–30"', fit: 'Fits chest 24"–30" (61–76 cm) · 18–32 kg (Golden Retriever, Boxer, Lab)' },
            { size: 'XL', chest: 'Chest 30"–38"', fit: 'Fits chest 30"–38" (76–96 cm) · 32+ kg (German Shepherd, Bernese)' }
        ],
        cat: [
            { size: 'XS', chest: 'Chest 22–28 cm', fit: 'Fits chest 22–28 cm · Kittens under 2.5 kg' },
            { size: 'S',  chest: 'Chest 28–35 cm', fit: 'Fits chest 28–35 cm · Small breeds & young cats 2.5–4 kg' },
            { size: 'M',  chest: 'Chest 35–42 cm', fit: 'Fits chest 35–42 cm · Adult Domestic Shorthair & Ragdoll 4–6 kg' },
            { size: 'L',  chest: 'Chest 42–50 cm', fit: 'Fits chest 42–50 cm · Maine Coon & British Shorthair 6–8.5 kg' },
            { size: 'XL', chest: 'Chest 50+ cm',   fit: 'Fits chest 50+ cm · Large felines 8.5+ kg' }
        ],
        exotic: [
            { size: 'XS', chest: 'Wrap 12–16 cm', fit: 'Fits girth 12–16 cm · Dwarf rabbits & ferrets under 1 kg' },
            { size: 'S',  chest: 'Wrap 16–22 cm', fit: 'Fits girth 16–22 cm · Small rabbits & guinea pigs 1–1.8 kg' },
            { size: 'M',  chest: 'Wrap 22–28 cm', fit: 'Fits girth 22–28 cm · Adult Holland Lop & bearded dragons 1.8–2.8 kg' },
            { size: 'L',  chest: 'Wrap 28–36 cm', fit: 'Fits girth 28–36 cm · Large rabbits & tortoises 2.8–4.5 kg' },
            { size: 'XL', chest: 'Wrap 36+ cm',   fit: 'Fits girth 36+ cm · Large reptiles & specialized small pets 4.5+ kg' }
        ]
    };

    if (product.specType === 'wearable') {
        // Wearable mode: XS to XL
        if (stepSizeEyebrow) stepSizeEyebrow.textContent = '02 / SIZE';
        if (stepSizeTitle) stepSizeTitle.textContent = 'Select Size';
        if (openSizeGuideBtn) openSizeGuideBtn.style.display = 'inline-flex';
        if (sizeGrid) sizeGrid.style.display = 'grid';
        if (dimensionGrid) dimensionGrid.style.display = 'none';
        if (accessoryBox) accessoryBox.style.display = 'none';

        const sizeList = SPECIES_WEARABLE_SIZES[product.pet] || SPECIES_WEARABLE_SIZES.dog;
        selectedSizeOrDimension = 'S';

        if (sizeGrid) {
            sizeGrid.innerHTML = sizeList.map((item, idx) => `
                <button type="button" role="radio" aria-checked="${idx === 1 ? 'true' : 'false'}" class="size-chip ${idx === 1 ? 'is-selected' : ''}" data-size="${item.size}" data-fit="${escapeHtml(item.fit)}">
                    <strong>${item.size}</strong>
                    <span>${item.chest}</span>
                </button>
            `).join('');

            sizeGrid.querySelectorAll('.size-chip').forEach(chip => {
                chip.addEventListener('click', () => {
                    sizeGrid.querySelectorAll('.size-chip').forEach(c => {
                        c.classList.remove('is-selected');
                        c.setAttribute('aria-checked', 'false');
                    });
                    chip.classList.add('is-selected');
                    chip.setAttribute('aria-checked', 'true');
                    selectedSizeOrDimension = chip.getAttribute('data-size') || 'S';
                    const fitDesc = chip.getAttribute('data-fit') || '';
                    if (sizeFitText && fitDesc) {
                        sizeFitText.textContent = `${fitDesc}. Runs true to size.`;
                    }
                    if (typeof syncStickyBuyBar === 'function') syncStickyBuyBar();
                    showToast(`Selected Size: ${selectedSizeOrDimension}`);
                });
            });
        }

        if (sizeFitText) {
            sizeFitText.textContent = `${sizeList[1].fit}. Runs true to size.`;
        }

    } else if (product.specType === 'carrier' || product.specType === 'habitat') {
        // Dimensions mode
        if (stepSizeEyebrow) stepSizeEyebrow.textContent = '02 / DIMENSIONS';
        if (stepSizeTitle) stepSizeTitle.textContent = 'Select Dimensions';
        if (openSizeGuideBtn) openSizeGuideBtn.style.display = 'none';
        if (sizeGrid) sizeGrid.style.display = 'none';
        if (dimensionGrid) dimensionGrid.style.display = 'flex';
        if (accessoryBox) accessoryBox.style.display = 'none';

        const dims = product.dimensions && product.dimensions.length > 0 ? product.dimensions : [
            { label: 'Standard Studio', size: '48 x 28 x 28 cm', fit: 'Balanced everyday footprint' }
        ];

        selectedSizeOrDimension = dims[0].label;

        if (dimensionGrid) {
            dimensionGrid.innerHTML = dims.map((dim, idx) => `
                <button type="button" role="radio" aria-checked="${idx === 0 ? 'true' : 'false'}" class="dimension-chip ${idx === 0 ? 'is-selected' : ''}" data-label="${escapeHtml(dim.label)}" data-fit="${escapeHtml(dim.fit)}">
                    <div class="dimension-chip-left">
                        <span class="dimension-chip-label">${escapeHtml(dim.label)}</span>
                        <span class="dimension-chip-fit">${escapeHtml(dim.fit)}</span>
                    </div>
                    <span class="dimension-chip-size">${escapeHtml(dim.size)}</span>
                </button>
            `).join('');

            dimensionGrid.querySelectorAll('.dimension-chip').forEach(card => {
                card.addEventListener('click', () => {
                    dimensionGrid.querySelectorAll('.dimension-chip').forEach(c => {
                        c.classList.remove('is-selected');
                        c.setAttribute('aria-checked', 'false');
                    });
                    card.classList.add('is-selected');
                    card.setAttribute('aria-checked', 'true');
                    selectedSizeOrDimension = card.getAttribute('data-label') || dims[0].label;
                    const fitDesc = card.getAttribute('data-fit') || '';
                    if (sizeFitText && fitDesc) {
                        sizeFitText.textContent = `${selectedSizeOrDimension}: ${fitDesc}.`;
                    }
                    if (typeof syncStickyBuyBar === 'function') syncStickyBuyBar();
                    showToast(`Selected: ${selectedSizeOrDimension}`);
                });
            });
        }

        if (sizeFitText) {
            sizeFitText.textContent = `${dims[0].label}: ${dims[0].fit}.`;
        }

    } else {
        // Accessory mode (One Size)
        if (stepSizeEyebrow) stepSizeEyebrow.textContent = '02 / SPECIFICATION';
        if (stepSizeTitle) stepSizeTitle.textContent = 'Standard Specification';
        if (openSizeGuideBtn) openSizeGuideBtn.style.display = 'none';
        if (sizeGrid) sizeGrid.style.display = 'none';
        if (dimensionGrid) dimensionGrid.style.display = 'none';
        if (accessoryBox) accessoryBox.style.display = 'flex';

        selectedSizeOrDimension = 'One Size';
        if (sizeFitText) {
            sizeFitText.textContent = 'One Size. Standard Studio Specification designed for seamless pairing.';
        }
    }

    // =========================================================================
    // 6. Size Guide Modal Dynamic Table & Tips (Species-Specific)
    // =========================================================================
    const sizeGuideModal = document.getElementById('size-guide-modal');
    const closeSizeGuideBtn = document.getElementById('close-size-guide-btn');
    const confirmSizeGuideBtn = document.getElementById('confirm-size-guide-btn');
    const sizeModalTitle = document.getElementById('size-guide-modal-title');
    const sizeModalIntro = document.getElementById('size-guide-modal-intro');
    const sizeChartTableWrap = document.getElementById('size-chart-table-wrap');
    const sizeTipBox = document.getElementById('size-tip-box');

    function populateSizeGuideModal() {
        if (!sizeChartTableWrap) return;

        if (product.pet === 'cat') {
            if (sizeModalTitle) sizeModalTitle.textContent = 'Feline Harness Sizing Guide';
            if (sizeModalIntro) sizeModalIntro.textContent = 'Measure your cat around the widest part of their ribcage. Felines have flexible shoulders; a snug, gentle fit prevents slipping.';
            sizeChartTableWrap.innerHTML = `
                <table class="size-chart-table">
                    <thead>
                        <tr>
                            <th>Size</th>
                            <th>Chest Girth</th>
                            <th>Neck Girth</th>
                            <th>Weight Range</th>
                            <th>Common Feline Breeds</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>XS</strong></td><td>22–28 cm</td><td>18–22 cm</td><td>Under 2.5 kg</td><td>Kittens, Small Munchkin</td></tr>
                        <tr class="is-highlighted-row"><td><strong>S</strong></td><td>28–35 cm</td><td>22–26 cm</td><td>2.5–4 kg</td><td>Young Domestic Shorthair, Siamese</td></tr>
                        <tr><td><strong>M</strong></td><td>35–42 cm</td><td>26–32 cm</td><td>4–6 kg</td><td>Adult Domestic Shorthair, Scottish Fold, Ragdoll</td></tr>
                        <tr><td><strong>L</strong></td><td>42–50 cm</td><td>32–38 cm</td><td>6–8.5 kg</td><td>Maine Coon, British Shorthair, Ragamuffin</td></tr>
                        <tr><td><strong>XL</strong></td><td>50+ cm</td><td>38+ cm</td><td>8.5+ kg</td><td>Large Felines & Forest Cats</td></tr>
                    </tbody>
                </table>
            `;
            if (sizeTipBox) {
                sizeTipBox.innerHTML = '<strong>Specialist Tip:</strong> Allow your cat to wear the harness indoors for 5–10 minutes while offering treats before venturing outside. Never force a tight fit.';
            }

        } else if (product.pet === 'exotic') {
            if (sizeModalTitle) sizeModalTitle.textContent = 'Small Pet & Habitat Sizing Guide';
            if (sizeModalIntro) sizeModalIntro.textContent = 'Measure around the chest behind the forelegs. Ensure gentle security without compressing fragile small-mammal ribcages.';
            sizeChartTableWrap.innerHTML = `
                <table class="size-chart-table">
                    <thead>
                        <tr>
                            <th>Size</th>
                            <th>Chest / Body Wrap</th>
                            <th>Weight Range</th>
                            <th>Common Companion Species</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>XS</strong></td><td>12–16 cm</td><td>Under 1 kg</td><td>Netherland Dwarf Rabbits, Ferrets</td></tr>
                        <tr class="is-highlighted-row"><td><strong>S</strong></td><td>16–22 cm</td><td>1–1.8 kg</td><td>Mini Lop, Guinea Pigs, Young Bearded Dragons</td></tr>
                        <tr><td><strong>M</strong></td><td>22–28 cm</td><td>1.8–2.8 kg</td><td>Adult Holland Lop, Adult Bearded Dragons</td></tr>
                        <tr><td><strong>L</strong></td><td>28–36 cm</td><td>2.8–4.5 kg</td><td>Flemish Giant Rabbits, Russian Tortoises</td></tr>
                        <tr><td><strong>XL</strong></td><td>36+ cm</td><td>4.5+ kg</td><td>Specialized Habitats & Giant Companions</td></tr>
                    </tbody>
                </table>
            `;
            if (sizeTipBox) {
                sizeTipBox.innerHTML = '<strong>Specialist Tip:</strong> Exotic companions have delicate skeletal frames. Visit our studio for hands-on assistance or reach out for habitat consultation.';
            }

        } else {
            // Dog Sizing Table
            if (sizeModalTitle) sizeModalTitle.textContent = 'Canine Harness Sizing Guide';
            if (sizeModalIntro) sizeModalIntro.textContent = 'Measure around the deepest part of your dog\'s ribcage behind the front legs. Leave two fingers of breathing room.';
            sizeChartTableWrap.innerHTML = `
                <table class="size-chart-table">
                    <thead>
                        <tr>
                            <th>Size</th>
                            <th>Chest Girth</th>
                            <th>Neck Girth</th>
                            <th>Weight Range</th>
                            <th>Common Canine Breeds</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>XS</strong></td><td>10"–14" (25–35 cm)</td><td>8"–11" (20–28 cm)</td><td>5–10 lbs</td><td>Chihuahua, Toy Poodle, Yorkie</td></tr>
                        <tr class="is-highlighted-row"><td><strong>S</strong></td><td>14"–18" (35–46 cm)</td><td>10"–14" (25–35 cm)</td><td>11–22 lbs</td><td>French Bulldog, Pug, Boston Terrier</td></tr>
                        <tr><td><strong>M</strong></td><td>18"–24" (46–61 cm)</td><td>13"–18" (33–46 cm)</td><td>23–40 lbs</td><td>Corgi, Beagle, Shiba Inu, Cocker Spaniel</td></tr>
                        <tr><td><strong>L</strong></td><td>24"–30" (61–76 cm)</td><td>16"–22" (40–56 cm)</td><td>41–70 lbs</td><td>Golden Retriever, Labrador, Boxer</td></tr>
                        <tr><td><strong>XL</strong></td><td>30"–38" (76–96 cm)</td><td>20"–28" (51–71 cm)</td><td>71+ lbs</td><td>German Shepherd, Bernese Mountain Dog</td></tr>
                    </tbody>
                </table>
            `;
            if (sizeTipBox) {
                sizeTipBox.innerHTML = '<strong>Specialist Tip:</strong> If your dog has a broad barrel chest (like Frenchies or Pugs), choose the larger size for maximum breathing freedom.';
            }
        }
    }

    populateSizeGuideModal();

    function openSizeModal() {
        if (UI && typeof UI.openDialog === 'function') {
            UI.openDialog(sizeGuideModal, '#close-size-guide-btn');
        } else {
            sizeGuideModal?.removeAttribute('inert');
            sizeGuideModal?.classList.add('is-open');
            sizeGuideModal?.setAttribute('aria-hidden', 'false');
        }
    }

    function closeSizeModal() {
        if (UI && typeof UI.closeDialog === 'function') {
            UI.closeDialog(sizeGuideModal);
        } else {
            sizeGuideModal?.classList.remove('is-open');
            sizeGuideModal?.setAttribute('aria-hidden', 'true');
            sizeGuideModal?.setAttribute('inert', '');
        }
    }

    openSizeGuideBtn?.addEventListener('click', openSizeModal);
    closeSizeGuideBtn?.addEventListener('click', closeSizeModal);
    confirmSizeGuideBtn?.addEventListener('click', closeSizeModal);
    sizeGuideModal?.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-backdrop')) closeSizeModal();
    });

    // =========================================================================
    // 7. Quantity Stepper & Add to Bag (Step 3)
    // =========================================================================
    const qtyMinusBtn = document.getElementById('qty-minus-btn');
    const qtyPlusBtn = document.getElementById('qty-plus-btn');
    const qtyDisplayVal = document.getElementById('qty-display-val');
    const addToBagBtn = document.getElementById('add-to-bag-btn');

    if (qtyMinusBtn && qtyPlusBtn && qtyDisplayVal) {
        qtyMinusBtn.addEventListener('click', () => {
            if (purchaseQuantity > 1) {
                purchaseQuantity--;
                qtyDisplayVal.textContent = purchaseQuantity;
                if (addToBagPrice) {
                    addToBagPrice.textContent = formatPrice(product.price * purchaseQuantity);
                }
                if (typeof syncStickyBuyBar === 'function') syncStickyBuyBar();
            }
        });

        qtyPlusBtn.addEventListener('click', () => {
            if (purchaseQuantity < 10) {
                purchaseQuantity++;
                qtyDisplayVal.textContent = purchaseQuantity;
                if (addToBagPrice) {
                    addToBagPrice.textContent = formatPrice(product.price * purchaseQuantity);
                }
                if (typeof syncStickyBuyBar === 'function') syncStickyBuyBar();
            }
        });
    }

    // Sticky Buy Bar Sync & IntersectionObserver
    const stickyBar = document.getElementById('sticky-buy-bar');
    const stickyTitle = document.getElementById('sticky-buy-title');
    const stickyVariant = document.getElementById('sticky-buy-variant');
    const stickyPrice = document.getElementById('sticky-buy-price');
    const stickyAddBtn = document.getElementById('sticky-add-to-bag-btn');

    function syncStickyBuyBar() {
        if (stickyTitle) stickyTitle.textContent = product.title;
        if (stickyVariant) stickyVariant.textContent = `${selectedColorName} · ${selectedSizeOrDimension} × ${purchaseQuantity}`;
        if (stickyPrice) stickyPrice.textContent = formatPrice(product.price * purchaseQuantity);
    }

    syncStickyBuyBar();

    if (stickyAddBtn && addToBagBtn) {
        stickyAddBtn.addEventListener('click', () => addToBagBtn.click());
    }

    if (stickyBar && addToBagBtn && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const showSticky = !entry.isIntersecting && entry.boundingClientRect.top < 0;
                stickyBar.classList.toggle('is-visible', showSticky);
                stickyBar.setAttribute('aria-hidden', showSticky ? 'false' : 'true');
            });
        }, { threshold: 0.1 });
        observer.observe(addToBagBtn);
    }

    // Add to Bag CTA Click: Direct delegation to window.PAWONE_CART
    if (addToBagBtn) {
        addToBagBtn.addEventListener('click', () => {
            if (window.PAWONE_CART) {
                window.PAWONE_CART.addItem({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    colorName: selectedColorName,
                    size: selectedSizeOrDimension,
                    img: resolveImg(selectedColorImg),
                    quantity: purchaseQuantity
                });
            } else {
                showToast(`Added to Bag: ${product.title} × ${purchaseQuantity}`);
            }
        });
    }

    // Wishlist Button Persistence
    const favBtn = document.getElementById('product-fav-btn');
    let favorites = new Set();
    try {
        favorites = new Set(JSON.parse(localStorage.getItem('pawone_favorites') || '[]'));
    } catch (e) {
        favorites = new Set();
    }

    if (favBtn) {
        const isFavInit = favorites.has(product.id);
        favBtn.classList.toggle('is-favorited', isFavInit);
        favBtn.setAttribute('aria-pressed', isFavInit ? 'true' : 'false');
        favBtn.addEventListener('click', () => {
            if (favorites.has(product.id)) {
                favorites.delete(product.id);
                favBtn.classList.remove('is-favorited');
                favBtn.setAttribute('aria-pressed', 'false');
                showToast(`Removed from wishlist: ${product.title}`);
            } else {
                favorites.add(product.id);
                favBtn.classList.add('is-favorited');
                favBtn.setAttribute('aria-pressed', 'true');
                showToast(`Saved to wishlist: ${product.title}`);
            }
            try {
                localStorage.setItem('pawone_favorites', JSON.stringify(Array.from(favorites)));
            } catch (e) {}
        });
    }

    // =========================================================================
    // 8. Dynamic Key Features & Accordions (From Category Specs)
    // =========================================================================
    const keyFeaturesGrid = document.getElementById('key-features-grid');
    if (keyFeaturesGrid && categorySpec.features && categorySpec.features.length > 0) {
        keyFeaturesGrid.innerHTML = categorySpec.features.map(feat => `
            <div class="feature-bullet">
                <span class="feature-num">${feat.num}</span>
                <div class="feature-body">
                    <strong>${escapeHtml(feat.title)}</strong>
                    <p>${escapeHtml(feat.desc)}</p>
                </div>
            </div>
        `).join('');
    }

    const accordionMaterials = document.getElementById('accordion-materials-body');
    const accordionCare = document.getElementById('accordion-care-body');
    const matCare = categorySpec.materialsCare || categorySpec.materials;
    if (accordionMaterials && matCare) {
        accordionMaterials.textContent = matCare.materials || 'Precision-crafted with premium non-toxic components.';
    }
    if (accordionCare && matCare) {
        accordionCare.textContent = matCare.care || 'Wipes clean with a damp cloth in seconds.';
    }

    // =========================================================================
    // 9. Dynamic Mid-Page Lifestyle Spotlight (Species-Aware)
    // =========================================================================
    const spotlightEyebrow = document.getElementById('spotlight-eyebrow');
    const spotlightTitle = document.getElementById('spotlight-title');
    const spotlightSub = document.getElementById('spotlight-sub');
    const spotlightCardsGrid = document.getElementById('spotlight-cards-grid');

    const LIFESTYLE_DATA = {
        dog: {
            eyebrow: 'Canine Ergonomics',
            title: 'Balanced for both ends of the leash',
            sub: 'Field-tested across Hong Kong waterfronts and mountain trails for strain-free daily walks.',
            cards: [
                { img: 'img/activity-puppy.jpg', title: 'Ergonomic Pull Distribution', desc: 'Evenly disperses chest tension away from delicate neck and tracheal structures.' },
                { img: 'img/activity-autumn.jpg', title: 'All-Weather Soft-Touch Webbing', desc: 'Hydrophobic coating repels dirt, rainwater, and humidity without fraying.' },
                { img: 'img/retail-store.jpg', title: 'Complimentary Studio Fitting', desc: 'Visit our Tsim Sha Tsui or Causeway Bay studios for a complimentary 1-on-1 fit consultation.' }
            ]
        },
        cat: {
            eyebrow: 'Feline Sensibility',
            title: 'Calm Movement & Sensory-Aware Living',
            sub: 'Tailored for quiet indoor vertical play, gentle handling, and comfortable retreat spaces.',
            cards: [
                { img: 'img/activity-cat.jpg', title: 'Whisker & Coat Friendly', desc: 'Zero pinch points and ultra-soft edges respect feline tactile sensitivity and grooming habits.' },
                { img: 'img/activity-autumn.jpg', title: 'Natural Breathable Textures', desc: 'Made with tactile linen blends and durable scratch-tested natural fibers.' },
                { img: 'img/retail-store.jpg', title: 'Sensory Lounge Consultations', desc: 'Explore tactile materials and quiet cat accessories in our tranquil studio spaces.' }
            ]
        },
        exotic: {
            eyebrow: 'Bioactive Balance',
            title: 'Microclimate Precision for Modern Habitats',
            sub: 'Engineered to support thriving reptiles, amphibians, and miniature small pet habitats.',
            cards: [
                { img: 'img/activity-terrarium.jpg', title: 'Precision Airflow & Thermal Mesh', desc: 'Optimized cross-ventilation maintains thermal gradients without moisture stagnation.' },
                { img: 'img/activity-autumn.jpg', title: 'Non-Toxic & Chemically Neutral', desc: '100% reptile-safe glass, anodized aluminum, and solvent-free sealants.' },
                { img: 'img/retail-store.jpg', title: 'Habitat Setup Specialists', desc: 'Consult our in-house habitat designers for customized micro-ecosystem layouts.' }
            ]
        },
        avian: {
            eyebrow: 'Avian Architecture',
            title: 'Spacious Flight & Perch Ergonomics',
            sub: 'Designed with bird-safe powder-coated wrought iron and natural hardwood perches for active indoor companions.',
            cards: [
                { img: 'img/exo-3.jpg', title: 'Lead-Free & Zinc-Free Finish', desc: 'Baked hammered powder coating resists beak wear while keeping curious parrots completely safe.' },
                { img: 'img/exo-8.jpg', title: 'Varied Hardwood Perch Ergonomics', desc: 'Natural Java wood grain promotes healthy foot circulation and natural claw conditioning.' },
                { img: 'img/retail-store.jpg', title: 'Mong Kok Exotic Studio', desc: 'Visit our Mong Kok studio to compare bar spacing and custom foraging arrangements.' }
            ]
        },
        smallMammal: {
            eyebrow: 'Small Companion Craft',
            title: 'Quiet Timber & Chew-Safe Living',
            sub: 'Natural kiln-dried timber and precision silent mechanisms tailored for rabbits, guinea pigs, and hamsters.',
            cards: [
                { img: 'img/exo-4.jpg', title: 'Untreated Kiln-Dried Timber', desc: 'Free from harsh glues or varnishes so curious teeth and paws stay protected every day.' },
                { img: 'img/exo-2.jpg', title: 'Silent Nighttime Engineering', desc: 'Dual ball-bearing wheels and gentle-grade ramps support healthy movement at any hour.' },
                { img: 'img/retail-store.jpg', title: 'Small-Pet Habitat Advisors', desc: 'Consult our studio specialists for bedding layering and multi-zone enclosure planning.' }
            ]
        }
    };

    const lifeKey = (product.id === 'exo-3' || product.id === 'exo-8')
        ? 'avian'
        : ((product.id === 'exo-2' || product.id === 'exo-4') ? 'smallMammal' : product.pet);
    const lifeData = LIFESTYLE_DATA[lifeKey] || LIFESTYLE_DATA.dog;
    if (spotlightEyebrow) spotlightEyebrow.textContent = lifeData.eyebrow;
    if (spotlightTitle) spotlightTitle.textContent = lifeData.title;
    if (spotlightSub) spotlightSub.textContent = lifeData.sub;

    if (spotlightCardsGrid) {
        spotlightCardsGrid.innerHTML = lifeData.cards.map(c => `
            <div class="spotlight-card">
                <div class="spotlight-img-box">
                    <img src="${resolveImg(c.img)}" alt="${escapeHtml(c.title)}">
                </div>
                <div class="spotlight-card-body">
                    <h3>${escapeHtml(c.title)}</h3>
                    <p>${escapeHtml(c.desc)}</p>
                </div>
            </div>
        `).join('');
    }

    // =========================================================================
    // 10. Dynamic Customer Reviews Section
    // =========================================================================
    // Sizing / Craftsmanship Feedback Gauge Box
    const fitBox = document.getElementById('scorecard-fit-box');
    if (fitBox) {
        if (product.specType === 'wearable') {
            fitBox.innerHTML = `
                <h3 class="fit-gauge-title">Sizing & Fit Feedback</h3>
                <div class="fit-gauge-bar"><div class="fit-point" style="left: 50%;"></div></div>
                <div class="fit-gauge-labels">
                    <span>Runs Small (3%)</span>
                    <strong class="fit-highlight">True to Size (94%)</strong>
                    <span>Runs Large (3%)</span>
                </div>
                <p class="fit-gauge-note">Most pet parents found their regular size fit comfortably on the first try.</p>
            `;
        } else {
            fitBox.innerHTML = `
                <h3 class="fit-gauge-title">Craftsmanship & Build Feedback</h3>
                <div class="fit-gauge-bar"><div class="fit-point" style="left: 92%;"></div></div>
                <div class="fit-gauge-labels">
                    <span>Standard (3%)</span>
                    <strong class="fit-highlight">Exceeds Expectations (97%)</strong>
                </div>
                <p class="fit-gauge-note">Pet parents rated material durability and aesthetic studio finish 5 out of 5.</p>
            `;
        }
    }

    // Studio Variant Photo Strip (Real product swatches)
    const photoStrip = document.getElementById('photos-thumbnails-row');
    if (photoStrip && product.swatches && product.swatches.length > 0) {
        photoStrip.innerHTML = product.swatches.map(sw => `
            <div class="photo-thumb">
                <img src="${resolveImg(sw.img)}" alt="${escapeHtml(sw.name)}">
                <span>#${escapeHtml(sw.name.replace(/\s+/g, ''))}</span>
            </div>
        `).join('');
    }

    // Review Storage & List Rendering (P1-1 Spec)
    const REVIEWS_STORAGE_KEY = `pawone_reviews_${product.id}`;

    function getStoredProductReviews() {
        try {
            const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    function saveStoredProductReview(rev) {
        try {
            const list = getStoredProductReviews();
            list.unshift(rev);
            localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(list));
        } catch (e) {}
    }

    const reviewCardsList = document.getElementById('review-cards-list');
    const baseReviews = (categorySpec && categorySpec.reviews && categorySpec.reviews.length > 0) ? [...categorySpec.reviews] : [
        {
            author: 'Cheryl W.',
            name: 'Cheryl W.',
            verified: true,
            rating: 5,
            stars: 5,
            date: '2 days ago',
            headline: 'Exceeded all expectations in fit and daily comfort',
            text: 'Exceptionally well built. The materials feel premium and durable for daily Hong Kong adventures.',
            helpful: 28,
            hasPhoto: false
        }
    ];

    const storedReviews = getStoredProductReviews();
    const reviewsData = [...storedReviews, ...baseReviews];

    const starSvg = (filled) => filled
        ? '<svg class="icon-star-filled" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'
        : '<svg class="icon-star-empty" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';

    const renderReviewStars = (count) => {
        let s = '';
        for (let i = 1; i <= 5; i++) s += starSvg(i <= count);
        return s;
    };

    const verifiedBadgeHtml = '<span class="verified-badge"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1px;margin-right:3px;" aria-hidden="true" focusable="false"><polyline points="20 6 9 17 4 12"></polyline></svg>Verified Buyer</span>';

    function renderReviews(filter = 'all', sort = 'recent') {
        if (!reviewCardsList) return;

        let list = [...reviewsData];

        // Filter
        if (filter === '5-star') {
            list = list.filter(r => (r.rating || r.stars) === 5);
        } else if (filter === 'with-photos') {
            list = list.filter(r => Boolean(r.hasPhoto || r.photoImg));
        } else if (filter === 'verified') {
            list = list.filter(r => r.verified !== false);
        }

        // Sort
        if (sort === 'helpful') {
            list.sort((a, b) => (b.helpfulCount || b.helpful || 0) - (a.helpfulCount || a.helpful || 0));
        } else if (sort === 'highest') {
            list.sort((a, b) => (b.rating || b.stars || 5) - (a.rating || a.stars || 5));
        }

        const reviewsLiveEl = document.getElementById('reviews-live-status');
        if (reviewsLiveEl) {
            reviewsLiveEl.textContent = `Showing ${list.length} review${list.length === 1 ? '' : 's'}.`;
        }

        if (list.length === 0) {
            reviewCardsList.innerHTML = '<div class="reviews-empty-message">No reviews match this filter yet.</div>';
            return;
        }

        reviewCardsList.innerHTML = list.map(rev => {
            const author = rev.author || rev.name || 'Verified Customer';
            const initials = author.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'PA';
            const stars = rev.rating || rev.stars || 5;
            const starsStr = renderReviewStars(stars);
            const title = rev.title || rev.headline || 'Exceptional quality';
            const body = rev.body || rev.text || '';
            const petMeta = rev.petMeta || `Verified Studio Selection · ${product.title}`;
            const helpfulCount = rev.helpfulCount || rev.helpful || 10;
            const hasPhoto = Boolean(rev.hasPhoto || rev.photoImg);
            const photoHtml = hasPhoto
                ? `<div class="review-photo-attachment"><img src="${resolveImg(rev.photoImg || product.mainImg)}" alt="Review photo by ${escapeHtml(author)}" loading="lazy"></div>`
                : '';

            return `
                <article class="review-card ${hasPhoto ? 'review-card--with-photo' : ''}" data-rating="${stars}">
                    <div class="review-content-col">
                        <div class="review-card-header">
                            <div class="reviewer-info">
                                <div class="reviewer-avatar" aria-hidden="true">${initials}</div>
                                <div>
                                    <div class="reviewer-name-row">
                                        <strong class="reviewer-name">${escapeHtml(author)}</strong>
                                        ${rev.verified !== false ? verifiedBadgeHtml : ''}
                                    </div>
                                    <span class="reviewer-pet-meta">${escapeHtml(petMeta)}</span>
                                </div>
                            </div>
                            <span class="review-date">${escapeHtml(rev.date || 'Recent')}</span>
                        </div>

                        <div class="review-rating-stars" aria-label="${stars} out of 5 stars">${starsStr}</div>
                        <h3 class="review-headline">${escapeHtml(title)}</h3>
                        <p class="review-text">${escapeHtml(body)}</p>

                        <div class="review-card-footer">
                            <button type="button" class="review-helpful-btn" data-count="${helpfulCount}" aria-pressed="false">
                                Helpful (<span class="helpful-num">${helpfulCount}</span>)
                            </button>
                        </div>
                    </div>
                    ${photoHtml}
                </article>
            `;
        }).join('');

        // Bind helpful buttons
        reviewCardsList.querySelectorAll('.review-helpful-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.classList.contains('is-voted')) return;
                btn.classList.add('is-voted');
                btn.setAttribute('aria-pressed', 'true');
                const numEl = btn.querySelector('.helpful-num');
                if (numEl) {
                    const current = parseInt(numEl.textContent, 10) || 0;
                    numEl.textContent = current + 1;
                }
                showToast('Thank you for your feedback!');
            });
        });
    }

    renderReviews();

    // Filter pills event binding
    const reviewFilterPills = document.querySelectorAll('.review-pill');
    let currentFilter = 'all';
    let currentSort = 'recent';

    reviewFilterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            reviewFilterPills.forEach(p => {
                p.classList.remove('is-active');
                p.setAttribute('aria-pressed', 'false');
            });
            pill.classList.add('is-active');
            pill.setAttribute('aria-pressed', 'true');
            currentFilter = pill.getAttribute('data-filter') || 'all';
            renderReviews(currentFilter, currentSort);
        });
    });

    if (UI.enhanceSegmentedControl) {
        UI.enhanceSegmentedControl(document.getElementById('review-filter-pills'));
    }

    const sortSelect = document.getElementById('review-sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderReviews(currentFilter, currentSort);
        });
    }

    // Rating Jump Scroll Link & Keyboard Support
    const ratingJump = document.getElementById('product-rating-jump');
    if (ratingJump) {
        const jumpToReviews = () => {
            const reviewsSec = document.getElementById('customer-reviews');
            reviewsSec?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
        ratingJump.addEventListener('click', jumpToReviews);
        ratingJump.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                jumpToReviews();
            }
        });
    }

    // =========================================================================
    // 11. Write a Review Modal (Strict XSS Sanitization & Persistence)
    // =========================================================================
    const writeReviewModal = document.getElementById('write-review-modal');
    const writeReviewOpenBtn = document.getElementById('write-review-open-btn');
    const closeWriteReviewBtn = document.getElementById('close-write-review-btn');
    const cancelReviewBtn = document.getElementById('cancel-review-btn');
    const writeReviewForm = document.getElementById('write-review-form');
    const starPicker = document.getElementById('star-rating-picker');

    let reviewStarRating = 5;

    function openWriteReviewModal() {
        if (UI && typeof UI.openDialog === 'function') {
            UI.openDialog(writeReviewModal, '#review-input-name');
        } else {
            writeReviewModal?.removeAttribute('inert');
            writeReviewModal?.classList.add('is-open');
            writeReviewModal?.setAttribute('aria-hidden', 'false');
        }
    }
    function closeWriteReviewModal() {
        if (UI && typeof UI.closeDialog === 'function') {
            UI.closeDialog(writeReviewModal);
        } else {
            writeReviewModal?.classList.remove('is-open');
            writeReviewModal?.setAttribute('aria-hidden', 'true');
            writeReviewModal?.setAttribute('inert', '');
        }
    }

    writeReviewOpenBtn?.addEventListener('click', openWriteReviewModal);
    closeWriteReviewBtn?.addEventListener('click', closeWriteReviewModal);
    cancelReviewBtn?.addEventListener('click', closeWriteReviewModal);
    writeReviewModal?.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-backdrop')) closeWriteReviewModal();
    });

    if (starPicker) {
        const stars = Array.from(starPicker.querySelectorAll('.star-pick'));
        const setStarRating = (val, shouldFocus) => {
            const clamped = Math.max(1, Math.min(5, val));
            reviewStarRating = clamped;
            stars.forEach(st => {
                const stVal = parseInt(st.getAttribute('data-value'), 10) || 1;
                st.classList.toggle('is-active', stVal <= clamped);
                st.setAttribute('aria-checked', stVal === clamped ? 'true' : 'false');
                if (shouldFocus && stVal === clamped) {
                    st.focus();
                }
            });
        };

        stars.forEach(s => {
            s.addEventListener('click', () => {
                const val = parseInt(s.getAttribute('data-value'), 10) || 5;
                setStarRating(val, false);
            });
            s.addEventListener('keydown', (e) => {
                const current = parseInt(s.getAttribute('data-value'), 10) || reviewStarRating;
                if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    setStarRating(current + 1, true);
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    setStarRating(current - 1, true);
                }
            });
        });
    }

    if (writeReviewForm) {
        writeReviewForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Store raw strings; XSS sanitization is applied at render time in renderReviews()
            const rawName = document.getElementById('review-input-name')?.value.trim() || 'Verified Customer';
            const rawPet = document.getElementById('review-input-pet')?.value.trim() || 'Companion Parent';
            const rawTitle = document.getElementById('review-input-title')?.value.trim() || 'Exceptional quality';
            const rawBody = document.getElementById('review-input-body')?.value.trim() || '';

            const newRev = {
                name: rawName,
                author: rawName,
                verified: true,
                petMeta: `${rawPet} · ${product.title}`,
                rating: reviewStarRating,
                stars: reviewStarRating,
                date: 'Just now',
                title: rawTitle,
                headline: rawTitle,
                body: rawBody,
                text: rawBody,
                helpfulCount: 1,
                helpful: 1,
                hasPhoto: false
            };

            reviewsData.unshift(newRev);
            saveStoredProductReview(newRev);

            writeReviewForm.reset();
            closeWriteReviewModal();
            renderReviews(currentFilter, currentSort);
            showToast('Review submitted successfully! Thank you for sharing.');
        });
    }

    // =========================================================================
    // 12. Complete the Kit Related Products Grid
    // =========================================================================
    const relatedGrid = document.getElementById('related-products-grid');
    if (relatedGrid && window.PAWONE_DATA && window.PAWONE_DATA.products) {
        const allProducts = Object.values(window.PAWONE_DATA.products).filter(p => p.id !== product.id);
        const samePetDiffCat = allProducts.filter(p => p.pet === product.pet && p.cat !== product.cat);
        const samePetSameCat = allProducts.filter(p => p.pet === product.pet && p.cat === product.cat);
        const picks = [...samePetDiffCat, ...samePetSameCat].slice(0, 4);

        relatedGrid.innerHTML = picks.map(item => `
            <a href="product.html?id=${encodeURIComponent(item.id)}" class="related-card">
                <div class="related-card-visual">
                    <img src="${resolveImg(item.mainImg)}" alt="${escapeHtml(item.title)}" loading="lazy">
                </div>
                <div class="related-card-meta">
                    <span class="related-card-title">${escapeHtml(item.title)}</span>
                    <span class="related-card-price">${formatPrice(item.price)}</span>
                </div>
            </a>
        `).join('');
    }
});
