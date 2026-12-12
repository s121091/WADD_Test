// -- PetSupper Retail Locator ----------------------------------------

(function () {
    'use strict';

    const UI = window.PETSUPPER_UI;
    const showToast = UI.showToast;
    const searchInput = document.getElementById('studio-search-input');
    const searchBtn = document.getElementById('studio-search-btn');
    const locationBtn = document.getElementById('use-location-btn');
    const studioCards = document.querySelectorAll('.store-card');
    const countBadge = document.getElementById('studio-count-badge');
    const cardsGrid = document.getElementById('studio-cards-grid');

// -- Hong Kong Store Hours ------------------------------------------------------------------
    function getHKTime() {
        const now = new Date();
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        return new Date(utc + (3600000 * 8));
    }

    const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const STORE_HOURS_CONFIG = {
        tst: {
            name: 'Tsim Sha Tsui Flagship',
            openMinutes: 10 * 60,
            closeMinutes: 21 * 60,
            daysOpen: [0, 1, 2, 3, 4, 5, 6],
            open24: '10:00',
            close24: '21:00'
        },
        cwb: {
            name: 'Causeway Bay Feline Lounge',
            openMinutes: 11 * 60,
            closeMinutes: 21 * 60 + 30,
            daysOpen: [0, 1, 2, 3, 4, 5, 6],
            open24: '11:00',
            close24: '21:30'
        },
        mk: {
            name: 'Mong Kok Exotic Studio',
            openMinutes: 11 * 60,
            closeMinutes: 20 * 60 + 30,
            daysOpen: [0, 1, 2, 3, 4, 5, 6],
            open24: '11:00',
            close24: '20:30'
        },
        saikung: {
            name: 'Sai Kung Waterfront Lawn Pop-Up',
            openMinutes: 10 * 60 + 30,
            closeMinutes: 18 * 60 + 30,
            daysOpen: [0, 6],
            open24: '10:30',
            close24: '18:30'
        }
    };

    function updateAllStoreStatuses() {
        const hk = getHKTime();
        const curDay = hk.getDay();
        const curMinutes = hk.getHours() * 60 + hk.getMinutes();
        const storeIds = Object.keys(STORE_HOURS_CONFIG);

        for (let i = 0; i < storeIds.length; i++) {
            const storeId = storeIds[i];
            const cfg = STORE_HOURS_CONFIG[storeId];
            const isDayOpen = cfg.daysOpen.includes(curDay);
            const isOpenNow = isDayOpen && curMinutes >= cfg.openMinutes && curMinutes < cfg.closeMinutes;

            const statusEl = document.getElementById(`status-pill-${storeId}`);
            if (statusEl) {
                statusEl.classList.remove('is-open');
                statusEl.classList.remove('is-closed');
                if (isOpenNow) {
                    statusEl.classList.add('is-open');
                    statusEl.textContent = `Open until ${cfg.close24}`;
                } else if (isDayOpen && curMinutes < cfg.openMinutes) {
                    statusEl.classList.add('is-closed');
                    statusEl.textContent = `Opens today at ${cfg.open24}`;
                } else {
                    statusEl.classList.add('is-closed');
                    let nextLabel = 'tomorrow';
                    for (let offset = 1; offset <= 7; offset++) {
                        const candidateDay = (curDay + offset) % 7;
                        if (cfg.daysOpen.includes(candidateDay)) {
                            nextLabel = offset === 1 ? 'tomorrow' : DAY_NAMES[candidateDay];
                            break;
                        }
                    }
                    statusEl.textContent = `Opens ${nextLabel} at ${cfg.open24}`;
                }
            }
        }
    }

    updateAllStoreStatuses();

// -- Search Filtering ----------------------------------------------------------------------------------
    let searchQuery = '';

    function applyFilters() {
        const query = searchQuery.trim().toLowerCase();
        let visibleCount = 0;

        for (let i = 0; i < studioCards.length; i++) {
            const card = studioCards[i];
            const nameEl = card.querySelector('.store-name');
            const addrEl = card.querySelector('.store-address');
            const name = (nameEl ? nameEl.textContent : '').toLowerCase();
            const address = (addrEl ? addrEl.textContent : '').toLowerCase();
            const transit = (card.getAttribute('data-transit') || '').toLowerCase();
            const district = (card.getAttribute('data-district') || '').toLowerCase();

            let matchesQuery = true;
            if (query) {
                matchesQuery = name.includes(query) ||
                               address.includes(query) ||
                               transit.includes(query) ||
                               district.includes(query);
            }

            if (matchesQuery) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        }

        if (countBadge) {
            countBadge.textContent = `Showing ${visibleCount} of ${studioCards.length} Studios`;
        }

        let emptyState = document.getElementById('store-empty-msg');
        if (visibleCount === 0) {
            if (!emptyState && cardsGrid) {
                emptyState = document.createElement('div');
                emptyState.id = 'store-empty-msg';
                emptyState.className = 'store-empty-state';
                emptyState.innerHTML = `
                    <h3>No studios found</h3>
                    <p>Try searching for a different district or reset your search.</p>
                    <button type="button" class="buttonStroke" id="reset-filter-btn">Show All Studios</button>
                `;
                cardsGrid.appendChild(emptyState);

                const resetBtn = document.getElementById('reset-filter-btn');
                if (resetBtn) {
                    resetBtn.addEventListener('click', () => {
                        searchQuery = '';
                        if (searchInput) searchInput.value = '';
                        applyFilters();
                    });
                }
            }
        } else if (emptyState && emptyState.parentNode) {
            emptyState.parentNode.removeChild(emptyState);
        }
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            applyFilters();
        });
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            if (searchInput) searchQuery = searchInput.value;
            applyFilters();
        });
    }

// -- Geolocation Distance ---------------------------------------------------------------------------------------
    const STORE_COORDS = {
        tst: { lat: 22.2974, lng: 114.1688, name: 'Tsim Sha Tsui Flagship' },
        cwb: { lat: 22.2804, lng: 114.1856, name: 'Causeway Bay Feline Lounge' },
        mk: { lat: 22.3182, lng: 114.1685, name: 'Mong Kok Exotic Studio' },
        saikung: { lat: 22.3818, lng: 114.2736, name: 'Sai Kung Waterfront Lawn Pop-Up' }
    };

    function calculateDistanceKm(lat1, lon1, lat2, lon2) {
        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                  Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                  Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    if (locationBtn) {
        locationBtn.addEventListener('click', () => {
            if (!navigator.geolocation || !navigator.geolocation.getCurrentPosition) {
                showToast('Location access unavailable — please select a district below.');
                if (searchInput) searchInput.focus();
                return;
            }

            showToast('Detecting your location in Hong Kong...');

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const userLat = position.coords.latitude;
                    const userLng = position.coords.longitude;

                    let closestId = null;
                    let minDistance = Infinity;
                    const coordKeys = Object.keys(STORE_COORDS);

                    for (let i = 0; i < coordKeys.length; i++) {
                        const storeId = coordKeys[i];
                        const coords = STORE_COORDS[storeId];
                        const dist = calculateDistanceKm(userLat, userLng, coords.lat, coords.lng);
                        if (dist < minDistance) {
                            minDistance = dist;
                            closestId = storeId;
                        }
                    }

                    if (closestId) {
                        const closestStore = STORE_COORDS[closestId];
                        const formattedDist = minDistance < 10 ? minDistance.toFixed(1) : Math.round(minDistance);

                        searchQuery = '';
                        if (searchInput) searchInput.value = '';
                        applyFilters();

                        const targetCard = document.querySelector(`.store-card[data-store-id="${closestId}"]`);
                        if (targetCard) {
                            UI.scrollToElement(targetCard);
                            targetCard.classList.add('is-nearest-highlight');
                            setTimeout(() => {
                                targetCard.classList.remove('is-nearest-highlight');
                            }, 3200);
                        }

                        showToast(`Nearest studio: ${closestStore.name} (${formattedDist} km away)`);
                    }
                },
                () => {
                    showToast('Location access unavailable — please select a district below.');
                    if (searchInput) searchInput.focus();
                },
                { timeout: 8000, enableHighAccuracy: true }
            );
        });
    }
})();
