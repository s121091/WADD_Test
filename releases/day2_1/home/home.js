// -- PetSupper Home Catalog (Dynamic Render & View All) ---------------------------------------------------------------------------

(function () {
    'use strict';

    const DATA = window.PETSUPPER_DATA;

    const sectionExpanded = {
        dog: false,
        cat: false,
        exotic: false
    };

    function renderProducts() {
        const pets = ['dog', 'cat', 'exotic'];
        for (let pIdx = 0; pIdx < pets.length; pIdx++) {
            const pet = pets[pIdx];
            const gridEl = document.getElementById(`grid-${pet}`);
            const viewAllBtn = document.querySelector(`.flowProductViewAllBtn[data-section="${pet}"]`);
            if (!gridEl) continue;

            const items = DATA.getProductsByPet(pet);
            const displayItems = sectionExpanded[pet] ? items : items.slice(0, 4);

            gridEl.innerHTML = displayItems.map(p => {
                const resolvedMainImg = DATA.resolveAssetPath(p.mainImg);
                const swatchesHtml = (p.swatches || []).slice(0, 5).map((sw, sIdx) => {
                    let bgStyle = `background-color: ${sw.hex};`;
                    if (sw.hex === 'split') {
                        bgStyle = 'background-image: linear-gradient(135deg, #E09F3E 50%, #5B7C99 50%);';
                    }
                    return `<span class="flowProductSwatch ${sIdx === 0 ? 'flowProductIsActive' : ''}" style="${bgStyle}" title="${sw.name}"></span>`;
                }).join('');

                return `
                    <article class="flowProductCard" data-id="${p.id}" data-pet="${p.pet}" data-cat="${p.cat}">
                        <div class="flowProductVisualWrapper">
                            <div class="flowProductImgFrame">
                                ${p.badge ? `<span class="flowProductBadge">${p.badge}</span>` : ''}
                                <img src="${resolvedMainImg}" alt="${p.title}" class="flowProductMainImg" loading="lazy">
                            </div>
                        </div>
                        <div class="flowProductInfo">
                            <div class="flowProductTopRow">
                                <a href="#shop-favorites" class="flowProductTitle">${p.title}</a>
                                <div class="flowProductPrice">${DATA.formatPrice(p.price)}</div>
                            </div>
                            <p class="flowProductDesc">${p.desc}</p>
                            ${swatchesHtml ? `<div class="flowProductColorSwatches">${swatchesHtml}</div>` : ''}
                        </div>
                    </article>
                `;
            }).join('');

            if (viewAllBtn) {
                viewAllBtn.textContent = sectionExpanded[pet] ? 'Show fewer' : 'View all 12 ›';
            }
        }
    }

    const viewAllBtns = document.querySelectorAll('.flowProductViewAllBtn');
    for (let i = 0; i < viewAllBtns.length; i++) {
        viewAllBtns[i].addEventListener('click', () => {
            const sec = viewAllBtns[i].getAttribute('data-section');
            sectionExpanded[sec] = !sectionExpanded[sec];
            viewAllBtns[i].setAttribute('aria-expanded', String(sectionExpanded[sec]));
            renderProducts();
        });
    }

    renderProducts();
})();
