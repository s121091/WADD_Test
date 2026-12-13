// -- PetSupper Studio Detail ---------

(function () {
    'use strict';

    const DATA = window.PETSUPPER_DATA;
    const UI = window.PETSUPPER_UI;
    const escapeHtml = UI.escapeHtml;

// -- HK Time Helpers ---------------------------------------------------------------------------------------
    function getHKTime() {
        const now = new Date();
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        return new Date(utc + (3600000 * 8));
    }

    const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// -- Load Active Store -------------------------------------------------------
    const urlParams = new URLSearchParams(window.location.search);
    const requestedId = (urlParams.get('id') || 'tst').toLowerCase();
    const store = DATA.getStore(requestedId) || DATA.stores.tst;

    if (!store) return;

    document.title = `${store.shortName} - PetSupper`;

    const titleEl = document.getElementById('store-title');
    const statusEl = document.getElementById('store-live-status');
    const heroImg = document.getElementById('store-hero-img');
    const heroPrevBtn = document.getElementById('store-hero-prev');
    const heroNextBtn = document.getElementById('store-hero-next');
    const heroCaptionEl = document.getElementById('store-hero-caption');
    const heroDotsEl = document.getElementById('store-hero-dots');
    const addressLinesEl = document.getElementById('store-address-lines');
    const transitEl = document.getElementById('store-transit-note');
    const phoneLink = document.getElementById('store-phone-link');
    const mapsLink = document.getElementById('store-maps-link');
    const hoursListEl = document.getElementById('store-hours-list');
    const helpPrimaryEl = document.getElementById('store-help-primary');
    const helpSecondaryEl = document.getElementById('store-help-secondary');
    const bookLink = document.getElementById('store-book-link');
    const allSessionsLink = document.getElementById('store-all-sessions-link');

    if (titleEl) titleEl.textContent = store.shortName;

// -- Hero Photo Carousel ----------------------------------------------------------------------------------------------------------------------------------------
    const gallerySlides = (store.gallery && store.gallery.length > 0)
        ? store.gallery
        : [{ img: store.heroImg, caption: store.fullName }];
    let currentSlideIdx = 0;

    function renderHeroSlide(index, animate) {
        if (!heroImg || gallerySlides.length === 0) return;
        currentSlideIdx = (index + gallerySlides.length) % gallerySlides.length;
        const slide = gallerySlides[currentSlideIdx];

        if (animate) {
            heroImg.style.opacity = '0.45';
            setTimeout(() => {
                heroImg.src = DATA.resolveAssetPath(slide.img);
                heroImg.alt = `${store.shortName} — ${slide.caption}`;
                heroImg.style.opacity = '1';
            }, 90);
        } else {
            heroImg.src = DATA.resolveAssetPath(slide.img);
            heroImg.alt = `${store.shortName} — ${slide.caption}`;
        }

        if (heroCaptionEl) heroCaptionEl.textContent = slide.caption || store.fullName;

        if (heroDotsEl) {
            const dots = heroDotsEl.querySelectorAll('.studio-carousel-dot');
            for (let i = 0; i < dots.length; i++) {
                if (i === currentSlideIdx) {
                    dots[i].classList.add('is-active');
                } else {
                    dots[i].classList.remove('is-active');
                }
            }
        }
    }

    if (gallerySlides.length <= 1) {
        if (heroPrevBtn) heroPrevBtn.style.display = 'none';
        if (heroNextBtn) heroNextBtn.style.display = 'none';
        if (heroDotsEl) heroDotsEl.style.display = 'none';
    } else {
        if (heroDotsEl) {
            heroDotsEl.innerHTML = gallerySlides.map((s, idx) => `
                <button type="button" class="studio-carousel-dot ${idx === 0 ? 'is-active' : ''}" data-slide="${idx}" aria-label="View photo ${idx + 1}"></button>
            `).join('');

            const dots = heroDotsEl.querySelectorAll('.studio-carousel-dot');
            for (let i = 0; i < dots.length; i++) {
                dots[i].addEventListener('click', () => {
                    const idx = Number.parseInt(dots[i].getAttribute('data-slide'), 10);
                    renderHeroSlide(idx, true);
                });
            }
        }
        if (heroPrevBtn) {
            heroPrevBtn.addEventListener('click', () => renderHeroSlide(currentSlideIdx - 1, true));
        }
        if (heroNextBtn) {
            heroNextBtn.addEventListener('click', () => renderHeroSlide(currentSlideIdx + 1, true));
        }
    }

    renderHeroSlide(0, false);

    if (addressLinesEl && Array.isArray(store.addressLines)) {
        addressLinesEl.innerHTML = store.addressLines.map(line => `<p>${escapeHtml(line)}</p>`).join('');
    }
    if (transitEl) transitEl.textContent = store.transit || '';
    if (phoneLink) {
        phoneLink.textContent = store.phoneDisplay;
        phoneLink.href = store.phoneHref;
    }
    if (mapsLink) {
        mapsLink.href = `https://maps.apple.com/?q=${store.mapQuery}`;
    }

    if (helpPrimaryEl) helpPrimaryEl.textContent = store.helpPrimary;
    if (helpSecondaryEl) helpSecondaryEl.textContent = store.helpSecondary;
    if (bookLink && store.primaryActivityId) {
        bookLink.href = `../reservation/reservation.html?event=${store.primaryActivityId}`;
    }
    if (allSessionsLink && store.primaryActivityId) {
        allSessionsLink.href = `../reservation/reservation.html?event=${store.primaryActivityId}`;
    }

// -- Live Status & 7-Day Hours -----------------------------------------------------------------------------
    function getStoreStatus(hoursCfg, now) {
        const curDay = now.getDay();
        const curMinutes = now.getHours() * 60 + now.getMinutes();
        const isDayOpen = hoursCfg.daysOpen.includes(curDay);
        const isOpen = isDayOpen && curMinutes >= hoursCfg.openMinutes && curMinutes < hoursCfg.closeMinutes;

        if (isOpen) {
            return { isOpen: true, text: `Open until ${hoursCfg.close24}` };
        }
        if (isDayOpen && curMinutes < hoursCfg.openMinutes) {
            return { isOpen: false, text: `Opens today at ${hoursCfg.open24}` };
        }

        let nextLabel = 'tomorrow';
        for (let offset = 1; offset <= 7; offset++) {
            const candidateDay = (curDay + offset) % 7;
            if (hoursCfg.daysOpen.includes(candidateDay)) {
                nextLabel = offset === 1 ? 'tomorrow' : DAY_NAMES[candidateDay];
                break;
            }
        }
        return { isOpen: false, text: `Opens ${nextLabel} at ${hoursCfg.open24}` };
    }

    const hkNow = getHKTime();
    const cfg = store.hours;
    const statusInfo = getStoreStatus(cfg, hkNow);

    if (statusEl) {
        statusEl.classList.remove('is-open');
        statusEl.classList.remove('is-closed');
        statusEl.classList.add(statusInfo.isOpen ? 'is-open' : 'is-closed');
        statusEl.textContent = statusInfo.text;
    }

    if (hoursListEl) {
        const rows = [];
        for (let offset = 0; offset < 7; offset++) {
            const d = new Date(hkNow.getTime() + offset * 86400000);
            const dayIdx = d.getDay();
            const dayLabel = offset === 0 ? 'Today' : DAY_NAMES[dayIdx];
            const dateLabel = `${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`;
            const timeLabel = cfg.daysOpen.includes(dayIdx) ? cfg.range24 : 'Closed';
            rows.push(`
                <div class="studio-hour-row ${offset === 0 ? 'is-today' : ''}">
                    <span>${escapeHtml(dayLabel)}</span>
                    <span>${escapeHtml(dateLabel)}</span>
                    <span class="studio-hour-time">${escapeHtml(timeLabel)}</span>
                </div>
            `);
        }
        hoursListEl.innerHTML = rows.join('');
    }

// -- Studio Sessions Shelf --------------------------------------------------------------------------------------------------
    const sessionsGrid = document.getElementById('store-sessions-grid');
    if (sessionsGrid && DATA.activities) {
        const actKeys = Object.keys(DATA.activities);
        const ordered = [];
        const featured = DATA.getActivity(store.primaryActivityId);
        if (featured) ordered.push(featured);
        for (let i = 0; i < actKeys.length; i++) {
            const act = DATA.activities[actKeys[i]];
            if (!featured || act.id !== featured.id) ordered.push(act);
        }

        sessionsGrid.innerHTML = ordered.slice(0, 3).map((act, idx) => {
            const imgPath = DATA.resolveAssetPath(act.img);
            const eyebrowText = idx === 0 ? `At This Studio · ${act.eyebrow}` : act.eyebrow;
            return `
                <article class="session-card">
                    <div class="session-card-media">
                        <img src="${escapeHtml(imgPath)}" alt="${escapeHtml(act.title)}">
                    </div>
                    <div class="session-card-body">
                        <span class="session-eyebrow">${escapeHtml(eyebrowText)}</span>
                        <h3>${escapeHtml(act.title)}</h3>
                        <p>${escapeHtml(act.slogan || '')}</p>
                        <div class="session-card-links">
                            <a href="../event/event.html?event=${act.id}" class="studio-inline-link">Details ›</a>
                            <a href="../reservation/reservation.html?event=${act.id}" class="studio-inline-link">Reserve ›</a>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

// -- Sibling Studios Shelf ------------------------------------------------------------------------------------
    const siblingsGrid = document.getElementById('store-siblings-grid');
    if (siblingsGrid && DATA.stores) {
        const storeKeys = Object.keys(DATA.stores);
        const others = [];
        for (let i = 0; i < storeKeys.length; i++) {
            const candidate = DATA.stores[storeKeys[i]];
            if (candidate.id !== store.id) others.push(candidate);
        }

        siblingsGrid.innerHTML = others.map(other => {
            const imgPath = DATA.resolveAssetPath(other.heroImg);
            const otherStatus = getStoreStatus(other.hours, hkNow);
            const addrLine1 = other.addressLines[1] || '';
            const addrLine2 = other.addressLines[2] || '';
            return `
                <a href="store.html?id=${other.id}" class="sibling-card">
                    <div class="sibling-card-media">
                        <img src="${escapeHtml(imgPath)}" alt="${escapeHtml(other.heroAlt || other.shortName)}">
                    </div>
                    <div class="sibling-card-body">
                        <h3 class="sibling-name">${escapeHtml(other.shortName)}</h3>
                        <div class="sibling-address">
                            <p>${escapeHtml(addrLine1)}</p>
                            <p>${escapeHtml(addrLine2)}</p>
                        </div>
                        <p class="sibling-hours">${escapeHtml(otherStatus.text)}</p>
                    </div>
                </a>
            `;
        }).join('');
    }
})();
