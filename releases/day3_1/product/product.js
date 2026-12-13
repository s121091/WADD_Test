// -- PetSupper Product Detail ------

(function () {
    'use strict';

// -- Data Layer --------------------------
    const DATA = window.PETSUPPER_DATA;
    const UI = window.PETSUPPER_UI;
    const escapeHtml = UI.escapeHtml;
    const resolveImg = UI.resolveAssetPath;
    const showToast = UI.showToast;
    const formatPrice = DATA.formatPrice;

// -- Product Lookup -----------------------------------------------------------------------------------------------------------------------------
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || 'dog-1';
    const product = DATA.getProduct(productId) || DATA.getProduct('dog-1');
    const categorySpec = DATA.getCategorySpec(product.pet, product.cat, product.id);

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

    // Title & breadcrumbs
    document.title = `Buy ${product.title} - PetSupper`;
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

    // Product header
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

    // Rating summary
    const productRating = Number(product.rating || 4.9).toFixed(1);
    const productReviewCount = Number(product.reviewCount || 128);
    const productRecommendPct = Number(product.recommendPct || 98);

    const ratingCountEl = document.getElementById('product-rating-count');
    if (ratingCountEl) ratingCountEl.textContent = `(${productReviewCount.toLocaleString('en-US')} Reviews)`;

    const ratingScores = document.querySelectorAll('.rating-score');
    for (let i = 0; i < ratingScores.length; i++) {
        ratingScores[i].textContent = productRating;
    }

    const bigScoreEl = document.querySelector('.scorecard-big-number');
    if (bigScoreEl) bigScoreEl.textContent = productRating;

    const recPillEl = document.querySelector('.scorecard-recommend-pill');
    if (recPillEl) recPillEl.textContent = `${productRecommendPct}% of customers recommend this item`;

    const distFillBars = document.querySelectorAll('.dist-bar-fill');
    const distPcts = document.querySelectorAll('.dist-pct');
    if (distFillBars.length === 5 && distPcts.length === 5) {
        let pcts = [86, 10, 2, 1, 1];
        if (productRating >= 5.0) pcts = [94, 5, 1, 0, 0];
        else if (productRating >= 4.9) pcts = [88, 9, 2, 1, 0];
        else if (productRating >= 4.8) pcts = [82, 13, 3, 1, 1];
        else if (productRating >= 4.7) pcts = [76, 17, 4, 2, 1];
        else pcts = [70, 21, 5, 2, 2];

        for (let idx = 0; idx < pcts.length; idx++) {
            distFillBars[idx].style.width = `${pcts[idx]}%`;
            distPcts[idx].textContent = `${pcts[idx]}%`;
        }
    }

    // Selected options
    const requestedColorParam = urlParams.get('c');
    const parsedColorIdx = requestedColorParam !== null ? Number.parseInt(requestedColorParam, 10) : 0;
    const initialSwatchIdx = (!isNaN(parsedColorIdx) && product.swatches && product.swatches[parsedColorIdx]) ? parsedColorIdx : 0;
    let selectedColorName = (product.swatches && product.swatches[initialSwatchIdx]) ? product.swatches[initialSwatchIdx].name : 'Default';
    let selectedColorImg = (product.swatches && product.swatches[initialSwatchIdx]) ? product.swatches[initialSwatchIdx].img : product.mainImg;
    let selectedSizeOrDimension = 'S';
    let purchaseQuantity = 1;

    const mainImgEl = document.getElementById('product-main-img');
    const swatchesContainer = document.getElementById('product-color-swatches');
    const selectedColorLabel = document.getElementById('product-selected-color');

// -- Color Swatches ----------------------------------------------------------------------------------------
    function renderSwatches() {
        if (!swatchesContainer) return;
        swatchesContainer.innerHTML = '';

        if (!product.swatches || product.swatches.length === 0) {
            swatchesContainer.innerHTML = '<span class="color-guarantee-note">Standard studio finish</span>';
            return;
        }

        for (let idx = 0; idx < product.swatches.length; idx++) {
            const sw = product.swatches[idx];
            const swatchBtn = document.createElement('button');
            swatchBtn.type = 'button';
            swatchBtn.className = 'product-swatch-item' + (idx === initialSwatchIdx ? ' is-selected' : '');
            swatchBtn.setAttribute('data-color-name', sw.name);
            swatchBtn.setAttribute('data-variant-img', sw.img);
            swatchBtn.title = sw.name;
            swatchBtn.setAttribute('aria-label', `Select color ${sw.name}`);

            if (sw.hex === 'split') {
                swatchBtn.style.backgroundImage = 'linear-gradient(135deg, #E09F3E 50%, #5B7C99 50%)';
            } else {
                swatchBtn.style.backgroundColor = sw.hex;
            }

            swatchBtn.addEventListener('click', () => {
                const allSwatches = document.querySelectorAll('.product-swatch-item');
                for (let j = 0; j < allSwatches.length; j++) {
                    allSwatches[j].classList.remove('is-selected');
                }
                swatchBtn.classList.add('is-selected');

                selectedColorName = sw.name;
                selectedColorImg = sw.img;

                if (selectedColorLabel) selectedColorLabel.textContent = sw.name;

                if (mainImgEl) {
                    mainImgEl.style.opacity = '0.4';
                    setTimeout(() => {
                        mainImgEl.onerror = function () { this.onerror = null; this.src = resolveImg(product.mainImg); };
                        mainImgEl.src = resolveImg(sw.img);
                        mainImgEl.style.opacity = '1';
                    }, 60);
                }

                syncStickyBuyBar();
                showToast(`Selected Color: ${sw.name}`);
            });

            swatchesContainer.appendChild(swatchBtn);
        }

        if (selectedColorLabel && product.swatches.length > 0) {
            selectedColorLabel.textContent = product.swatches[initialSwatchIdx].name;
        }
        if (mainImgEl && selectedColorImg) {
            mainImgEl.onerror = function () { this.onerror = null; this.src = resolveImg(product.mainImg); };
            mainImgEl.src = resolveImg(selectedColorImg);
            mainImgEl.alt = product.title;
        }
    }

    renderSwatches();

// -- Size Selector ---------------------------------------------------------------------------------------------------------------------------------------------------
    const stepSizeEyebrow = document.getElementById('step-size-eyebrow');
    const stepSizeTitle = document.getElementById('step-size-title');
    const openSizeGuideBtn = document.getElementById('open-size-guide-btn');
    const sizeGrid = document.getElementById('product-size-grid');
    const dimensionGrid = document.getElementById('product-dimension-grid');
    const accessoryBox = document.getElementById('product-accessory-box');
    const sizeFitText = document.getElementById('size-fit-text');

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
                <button type="button" class="size-chip ${idx === 1 ? 'is-selected' : ''}" data-size="${item.size}" data-fit="${escapeHtml(item.fit)}">
                    <strong>${item.size}</strong>
                    <span>${item.chest}</span>
                </button>
            `).join('');

            const chips = sizeGrid.querySelectorAll('.size-chip');
            for (let i = 0; i < chips.length; i++) {
                const chip = chips[i];
                chip.addEventListener('click', () => {
                    for (let j = 0; j < chips.length; j++) {
                        chips[j].classList.remove('is-selected');
                    }
                    chip.classList.add('is-selected');
                    selectedSizeOrDimension = chip.getAttribute('data-size') || 'S';
                    const fitDesc = chip.getAttribute('data-fit') || '';
                    if (sizeFitText && fitDesc) {
                        sizeFitText.textContent = `${fitDesc}. Runs true to size.`;
                    }
                    syncStickyBuyBar();
                    showToast(`Selected Size: ${selectedSizeOrDimension}`);
                });
            }
        }

        if (sizeFitText) {
            sizeFitText.textContent = `${sizeList[1].fit}. Runs true to size.`;
        }

    } else if (product.specType === 'carrier' || product.specType === 'habitat') {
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
                <button type="button" class="dimension-chip ${idx === 0 ? 'is-selected' : ''}" data-label="${escapeHtml(dim.label)}" data-fit="${escapeHtml(dim.fit)}">
                    <div class="dimension-chip-left">
                        <span class="dimension-chip-label">${escapeHtml(dim.label)}</span>
                        <span class="dimension-chip-fit">${escapeHtml(dim.fit)}</span>
                    </div>
                    <span class="dimension-chip-size">${escapeHtml(dim.size)}</span>
                </button>
            `).join('');

            const cards = dimensionGrid.querySelectorAll('.dimension-chip');
            for (let i = 0; i < cards.length; i++) {
                const card = cards[i];
                card.addEventListener('click', () => {
                    for (let j = 0; j < cards.length; j++) {
                        cards[j].classList.remove('is-selected');
                    }
                    card.classList.add('is-selected');
                    selectedSizeOrDimension = card.getAttribute('data-label') || dims[0].label;
                    const fitDesc = card.getAttribute('data-fit') || '';
                    if (sizeFitText && fitDesc) {
                        sizeFitText.textContent = `${selectedSizeOrDimension}: ${fitDesc}.`;
                    }
                    syncStickyBuyBar();
                    showToast(`Selected: ${selectedSizeOrDimension}`);
                });
            }
        }

        if (sizeFitText) {
            sizeFitText.textContent = `${dims[0].label}: ${dims[0].fit}.`;
        }

    } else {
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

// -- Size Guide Modal ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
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

    if (openSizeGuideBtn) {
        openSizeGuideBtn.addEventListener('click', () => UI.openDialog(sizeGuideModal));
    }
    if (closeSizeGuideBtn) {
        closeSizeGuideBtn.addEventListener('click', () => UI.closeDialog(sizeGuideModal));
    }
    if (confirmSizeGuideBtn) {
        confirmSizeGuideBtn.addEventListener('click', () => UI.closeDialog(sizeGuideModal));
    }
    if (sizeGuideModal) {
        sizeGuideModal.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-backdrop')) UI.closeDialog(sizeGuideModal);
        });
    }

// -- Quantity & Bag CTA --------------------------------------------------------------------------------------------------------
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
                syncStickyBuyBar();
            }
        });

        qtyPlusBtn.addEventListener('click', () => {
            if (purchaseQuantity < 10) {
                purchaseQuantity++;
                qtyDisplayVal.textContent = purchaseQuantity;
                if (addToBagPrice) {
                    addToBagPrice.textContent = formatPrice(product.price * purchaseQuantity);
                }
                syncStickyBuyBar();
            }
        });
    }

    // Sticky bar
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

    if (stickyBar && addToBagBtn) {
        const updateStickyBuyBarVisibility = () => {
            const rect = addToBagBtn.getBoundingClientRect();
            const showSticky = rect.bottom < 0;
            if (showSticky) {
                stickyBar.classList.add('is-visible');
            } else {
                stickyBar.classList.remove('is-visible');
            }
            stickyBar.setAttribute('aria-hidden', showSticky ? 'false' : 'true');
        };
        window.addEventListener('scroll', updateStickyBuyBarVisibility);
        updateStickyBuyBarVisibility();
    }

    if (addToBagBtn) {
        addToBagBtn.addEventListener('click', () => {
            if (window.PETSUPPER_CART) { window.PETSUPPER_CART.addItem({
                id: product.id,
                title: product.title,
                price: product.price,
                colorName: selectedColorName,
                size: selectedSizeOrDimension,
                img: resolveImg(selectedColorImg),
                quantity: purchaseQuantity
            }); } else { showToast(`Selected ${product.title} (${selectedColorName}) × ${purchaseQuantity}`); }
        });
    }

    // Wishlist button
    const favBtn = document.getElementById('product-fav-btn');
    let favorites = new Set();
    try {
        favorites = new Set(JSON.parse(localStorage.getItem('petsupper_favorites') || '[]'));
    } catch (e) {
        favorites = new Set();
    }

    if (favBtn) {
        if (favorites.has(product.id)) {
            favBtn.classList.add('is-favorited');
        } else {
            favBtn.classList.remove('is-favorited');
        }
        favBtn.addEventListener('click', () => {
            if (favorites.has(product.id)) {
                favorites.delete(product.id);
                favBtn.classList.remove('is-favorited');
                showToast(`Removed from wishlist: ${product.title}`);
            } else {
                favorites.add(product.id);
                favBtn.classList.add('is-favorited');
                showToast(`Saved to wishlist: ${product.title}`);
            }
            try {
                const favList = [];
                for (const item of favorites) {
                    favList.push(item);
                }
                localStorage.setItem('petsupper_favorites', JSON.stringify(favList));
            } catch (e) {}
        });
    }


})();
