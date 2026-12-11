/**
 * PawOne Retail Studio Locator Architecture (retail.js)
 * Real-time Hong Kong Store Hours Calculation & Interactive Filters
 * 100% Offline / file:// Compatible
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const searchInput = document.getElementById('studio-search-input');
    const searchBtn = document.getElementById('studio-search-btn');
    const locationBtn = document.getElementById('use-location-btn');
    const filterPills = document.querySelectorAll('.store-pill');
    const studioCards = document.querySelectorAll('.store-card');
    const countBadge = document.getElementById('studio-count-badge');
    const cardsGrid = document.getElementById('studio-cards-grid');

    const showToast = (msg) => {
        if (typeof window.showPawOneToast === 'function') {
            window.showPawOneToast(msg);
        } else if (window.PAWONE_UI?.showToast) {
            window.PAWONE_UI.showToast(msg);
        }
    };

    // =========================================================================
    // 1. Real Hong Kong Time (GMT+8) Store Status Computation
    // =========================================================================
    function getHKTime() {
        const now = new Date();
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        return new Date(utc + (3600000 * 8));
    }

    const STORE_HOURS_CONFIG = {
        tst: {
            name: 'Tsim Sha Tsui Flagship',
            openMinutes: 10 * 60,       // 10:00 AM
            closeMinutes: 21 * 60,      // 9:00 PM
            daysOpen: [0, 1, 2, 3, 4, 5, 6], // Every day
            closeTimeStr: '9:00 PM',
            openTimeStr: '10:00 AM'
        },
        cwb: {
            name: 'Causeway Bay Feline Lounge',
            openMinutes: 11 * 60,       // 11:00 AM
            closeMinutes: 21 * 60 + 30, // 9:30 PM
            daysOpen: [0, 1, 2, 3, 4, 5, 6], // Every day
            closeTimeStr: '9:30 PM',
            openTimeStr: '11:00 AM'
        },
        mk: {
            name: 'Mong Kok Exotic Studio',
            openMinutes: 11 * 60,       // 11:00 AM
            closeMinutes: 20 * 60 + 30, // 8:30 PM
            daysOpen: [0, 1, 2, 3, 4, 5, 6], // Every day
            closeTimeStr: '8:30 PM',
            openTimeStr: '11:00 AM'
        },
        saikung: {
            name: 'Sai Kung Waterfront Lawn Pop-Up',
            openMinutes: 10 * 60 + 30,  // 10:30 AM
            closeMinutes: 18 * 60 + 30, // 6:30 PM
            daysOpen: [0, 6],           // Sat & Sun only
            closeTimeStr: '6:30 PM',
            openTimeStr: '10:30 AM'
        }
    };

    // Store live status cache
    const storeStatusCache = {};

    function updateAllStoreStatuses() {
        const hk = getHKTime();
        const curDay = hk.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
        const curMinutes = hk.getHours() * 60 + hk.getMinutes();

        Object.keys(STORE_HOURS_CONFIG).forEach(storeId => {
            const cfg = STORE_HOURS_CONFIG[storeId];
            const isDayOpen = cfg.daysOpen.includes(curDay);
            const isTimeOpen = curMinutes >= cfg.openMinutes && curMinutes < cfg.closeMinutes;
            const isOpenNow = isDayOpen && isTimeOpen;

            storeStatusCache[storeId] = isOpenNow;

            const pill = document.getElementById(`status-pill-${storeId}`);
            if (pill) {
                pill.classList.remove('is-open', 'is-closed');
                if (isOpenNow) {
                    pill.classList.add('is-open');
                    pill.textContent = `Open Now · Closes ${cfg.closeTimeStr}`;
                } else {
                    pill.classList.add('is-closed');
                    if (storeId === 'saikung') {
                        pill.textContent = 'Closed · Opens Sat 10:30 AM';
                    } else if (curMinutes < cfg.openMinutes && isDayOpen) {
                        pill.textContent = `Closed · Opens Today ${cfg.openTimeStr}`;
                    } else {
                        pill.textContent = `Closed · Opens Tomorrow ${cfg.openTimeStr}`;
                    }
                }
            }
        });
    }

    updateAllStoreStatuses();

    // =========================================================================
    // 2. Interactive Search & Filtering
    // =========================================================================
    let activeFilter = 'all';
    let searchQuery = '';

    function applyFilters() {
        const query = searchQuery.trim().toLowerCase();
        let visibleCount = 0;

        studioCards.forEach(card => {
            const storeId = card.getAttribute('data-store-id') || '';
            const name = (card.querySelector('.store-name')?.textContent || '').toLowerCase();
            const address = (card.querySelector('.store-address')?.textContent || '').toLowerCase();
            const transit = (card.querySelector('.store-transit')?.textContent || '').toLowerCase();
            const district = (card.getAttribute('data-district') || '').toLowerCase();
            const tags = (card.getAttribute('data-tags') || '').toLowerCase();

            // Real-time open now check
            const isOpenNow = !!storeStatusCache[storeId];

            // Match filter pill
            let matchesPill = true;
            if (activeFilter === 'all') {
                matchesPill = true;
            } else if (activeFilter === 'open-now') {
                matchesPill = isOpenNow;
            } else if (activeFilter === 'fitting') {
                matchesPill = tags.includes('fitting');
            } else if (activeFilter === 'feline') {
                matchesPill = tags.includes('feline');
            } else if (activeFilter === 'exotic') {
                matchesPill = tags.includes('exotic');
            } else if (activeFilter === 'outdoor') {
                matchesPill = tags.includes('outdoor');
            }

            // Match text search
            let matchesQuery = true;
            if (query) {
                matchesQuery = name.includes(query) ||
                               address.includes(query) ||
                               transit.includes(query) ||
                               district.includes(query);
            }

            if (matchesPill && matchesQuery) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Update count badge
        if (countBadge) {
            countBadge.textContent = `Showing ${visibleCount} of ${studioCards.length} Studios`;
        }

        // Empty state handling
        let emptyState = document.getElementById('store-empty-msg');
        if (visibleCount === 0) {
            if (!emptyState && cardsGrid) {
                emptyState = document.createElement('div');
                emptyState.id = 'store-empty-msg';
                emptyState.className = 'store-empty-state';
                emptyState.innerHTML = `
                    <h3>No studios found</h3>
                    <p>Try searching for a different district or reset your filter.</p>
                    <button type="button" class="buttonStroke" id="reset-filter-btn">Reset Filters</button>
                `;
                cardsGrid.appendChild(emptyState);

                document.getElementById('reset-filter-btn')?.addEventListener('click', () => {
                    activeFilter = 'all';
                    searchQuery = '';
                    if (searchInput) searchInput.value = '';
                    filterPills.forEach(p => {
                        const isAll = p.getAttribute('data-filter') === 'all';
                        p.classList.toggle('is-active', isAll);
                        p.setAttribute('aria-pressed', isAll ? 'true' : 'false');
                    });
                    applyFilters();
                });
            }
        } else if (emptyState) {
            emptyState.remove();
        }
    }

    // Filter Pills Click Binding
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => {
                p.classList.remove('is-active');
                p.setAttribute('aria-pressed', 'false');
            });
            pill.classList.add('is-active');
            pill.setAttribute('aria-pressed', 'true');
            activeFilter = pill.getAttribute('data-filter') || 'all';
            applyFilters();
        });
    });

    if (window.PAWONE_UI?.enhanceSegmentedControl) {
        window.PAWONE_UI.enhanceSegmentedControl(document.getElementById('studio-filter-pills'));
    }

    // Search Input & Submit
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            applyFilters();
        });
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchQuery = searchInput.value;
                applyFilters();
            }
        });
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            if (searchInput) searchQuery = searchInput.value;
            applyFilters();
        });
    }

    // =========================================================================
    // 3. Real Geolocation & Haversine Distance Calculation
    // =========================================================================
    const STORE_COORDS = {
        tst: { lat: 22.2974, lng: 114.1688, name: 'Tsim Sha Tsui Flagship' },
        cwb: { lat: 22.2804, lng: 114.1856, name: 'Causeway Bay Feline Lounge' },
        mk: { lat: 22.3182, lng: 114.1685, name: 'Mong Kok Exotic Studio' },
        saikung: { lat: 22.3818, lng: 114.2736, name: 'Sai Kung Waterfront Lawn Pop-Up' }
    };

    function calculateDistanceKm(lat1, lon1, lat2, lon2) {
        const R = 6371; // Earth's mean radius in km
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
                searchInput?.focus();
                return;
            }

            showToast('Detecting your location in Hong Kong...');

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const userLat = position.coords.latitude;
                    const userLng = position.coords.longitude;

                    let closestId = null;
                    let minDistance = Infinity;

                    Object.keys(STORE_COORDS).forEach(storeId => {
                        const coords = STORE_COORDS[storeId];
                        const dist = calculateDistanceKm(userLat, userLng, coords.lat, coords.lng);
                        if (dist < minDistance) {
                            minDistance = dist;
                            closestId = storeId;
                        }
                    });

                    if (closestId) {
                        const closestStore = STORE_COORDS[closestId];
                        const formattedDist = minDistance < 10 ? minDistance.toFixed(1) : Math.round(minDistance);

                        // Reset filter to 'all' so closest card is visible
                        activeFilter = 'all';
                        searchQuery = '';
                        if (searchInput) searchInput.value = '';
                        filterPills.forEach(p => {
                            const isAll = p.getAttribute('data-filter') === 'all';
                            p.classList.toggle('is-active', isAll);
                            p.setAttribute('aria-pressed', isAll ? 'true' : 'false');
                        });
                        applyFilters();

                        const targetCard = document.querySelector(`.store-card[data-store-id="${closestId}"]`);
                        if (targetCard) {
                            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            targetCard.classList.add('is-nearest-highlight');
                            setTimeout(() => {
                                targetCard.classList.remove('is-nearest-highlight');
                            }, 3200);
                        }

                        showToast(`Nearest studio: ${closestStore.name} (${formattedDist} km away)`);
                    }
                },
                (err) => {
                    showToast('Location access unavailable — please select a district below.');
                    searchInput?.focus();
                },
                { timeout: 8000, enableHighAccuracy: true }
            );
        });
    }

    // Copy Address Button
    document.querySelectorAll('.store-copy-address').forEach(btn => {
        btn.addEventListener('click', () => {
            const addr = btn.getAttribute('data-address') || '';
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(addr).then(() => {
                    showToast('Address copied to clipboard.');
                }).catch(() => {
                    fallbackCopy(addr);
                });
            } else {
                fallbackCopy(addr);
            }
        });
    });

    function fallbackCopy(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showToast('Address copied to clipboard.');
        } catch (err) {
            showToast('Unable to copy address.');
        }
        document.body.removeChild(textArea);
    }
});
