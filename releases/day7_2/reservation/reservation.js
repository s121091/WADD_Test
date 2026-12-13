// -- PetSupper Reservation Logic ---------

(function () {
    'use strict';

    const DATA = window.PETSUPPER_DATA;
    const UI = window.PETSUPPER_UI;
    const escapeHtml = UI.escapeHtml;
    const resolveImg = UI.resolveAssetPath;
    const showToast = UI.showToast;

// -- Activity Data -------------------------------------------------------------------------------------------------------------
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get('event') || 'puppy-socialization';
    const activity = DATA.getActivity(eventId) || DATA.getActivity('puppy-socialization');

    // Update Header & Cover
    document.title = `Reserve: ${activity.title} - PetSupper`;
    const badgeEl = document.getElementById('reserve-badge');
    const titleEl = document.getElementById('reserve-title');
    const addressEl = document.getElementById('reserve-address');
    const coverImg = document.getElementById('reserve-cover-img');

    const cleanSpots = (activity.spotsLabel || '').replace(/SPOTS LEFT/i, 'spots left').replace(/OPEN ENTRY/i, 'Open entry');
    if (badgeEl) badgeEl.textContent = cleanSpots ? `${cleanSpots} · ${activity.feeText || 'Studio Session'}` : 'Studio Session';
    if (titleEl) titleEl.textContent = activity.title;
    if (addressEl) addressEl.textContent = activity.address || activity.location || 'PetSupper Studio';
    if (coverImg) coverImg.src = resolveImg(activity.img);

    // Update Location Links
    const venueLink = document.getElementById('reserve-loc-venue-link');
    const addressLink = document.getElementById('reserve-loc-address-link');
    const transitNote = document.getElementById('reserve-loc-transit-note');

    if (venueLink) venueLink.textContent = activity.venueName || 'PetSupper Studio';
    if (addressLink) addressLink.textContent = activity.address || 'Hong Kong';
    if (transitNote && activity.transitNote) transitNote.textContent = activity.transitNote;

    // Checklists
    const prepList = document.getElementById('reserve-prep-list');
    const noteList = document.getElementById('reserve-note-list');

    if (prepList && activity.prepItems) {
        prepList.innerHTML = activity.prepItems.map(item => `
            <li>${escapeHtml(item)}</li>
        `).join('');
    }

    if (noteList && activity.goodToKnow) {
        noteList.innerHTML = activity.goodToKnow.map(item => `
            <li>${escapeHtml(item)}</li>
        `).join('');
    }

// -- Bookings & Mode Switch --------------------------------------------------------------------------------------------------------------------------------------------
    const BOOKINGS_STORAGE_KEY = 'petsupper_bookings';

    function getStoredBookings() {
        try {
            const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    function saveStoredBookings(list) {
        try {
            localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(list));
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

    function renderUpcomingBookingsSection() {
        const section = document.getElementById('my-bookings');
        const container = document.getElementById('my-bookings-list');
        if (!section || !container) return;

        const list = getStoredBookings();
        if (list.length === 0) {
            section.style.display = 'none';
            return;
        }

        section.style.display = 'flex';
        const rowsHtml = [];
        for (let i = 0; i < list.length; i++) {
            const b = list[i];
            const tile = parseBookingDateTile(b.date);
            const title = b.activityTitle || 'PetSupper Studio Session';
            const modeText = cleanModeLabel(b.modeLabel);
            const scheduleLine = b.time ? `${b.date} · ${b.time}` : (b.date || '');
            const contactLine = `${b.name} (${b.phone}) · ${b.pet} · ${modeText} · ${b.refCode}`;

            rowsHtml.push(`
                <article class="booking-row" data-booking-index="${i}">
                    <div class="booking-date-tile" aria-hidden="true">
                        <span class="booking-date-month">${escapeHtml(tile.month)}</span>
                        <span class="booking-date-day tabular-nums">${escapeHtml(tile.day)}</span>
                    </div>
                    <div class="booking-body">
                        <h3 class="booking-title">${escapeHtml(title)}</h3>
                        <p class="booking-time-line">${escapeHtml(scheduleLine)}</p>
                        <p class="booking-venue-line">${escapeHtml(b.venue)}</p>
                        <p class="booking-guest-line">${escapeHtml(contactLine)}</p>
                    </div>
                    <div class="booking-actions">
                        <a href="../account/account.html#bookings" class="hig-text-link">Member Center ›</a>
                        <button type="button" class="booking-cancel-link" data-cancel-idx="${i}" aria-label="Cancel this appointment">Cancel</button>
                    </div>
                </article>
            `);
        }
        container.innerHTML = rowsHtml.join('');

        const cancelBtns = container.querySelectorAll('.booking-cancel-link');
        for (let i = 0; i < cancelBtns.length; i++) {
            const btn = cancelBtns[i];
            btn.addEventListener('click', () => {
                const idx = Number.parseInt(btn.getAttribute('data-cancel-idx'), 10);
                const currentList = getStoredBookings();
                if (currentList[idx]) {
                    const removed = currentList.splice(idx, 1);
                    saveStoredBookings(currentList);
                    renderUpcomingBookingsSection();
                    showToast(`Cancelled reservation ${removed[0].refCode}.`);
                }
            });
        }
    }

    let currentMode = 'workshop'; // 'workshop' or 'fitting'
    let selectedDateStr = activity.eventDate || 'Sat, Dec 12, 2026';
    let selectedTimeSlot = '';

    const modeWorkshopBtn = document.getElementById('mode-workshop-btn');
    const modeFittingBtn = document.getElementById('mode-fitting-btn');
    const dayCirclesContainer = document.getElementById('reserve-day-circles');
    const timeSelect = document.getElementById('reserve-time-select');
    const dateHint = document.getElementById('reserve-date-hint');

    const WORKSHOP_DAYS = [
        { id: 'puppy-socialization', dow: 'Sat', num: '12', dateStr: 'Sat, Dec 12, 2026', title: 'Puppy Social', shortLabel: 'Puppy' },
        { id: 'feline-enrichment', dow: 'Sun', num: '13', dateStr: 'Sun, Dec 13, 2026', title: 'Cat Social', shortLabel: 'Cat' },
        { id: 'exotic-terrarium', dow: 'Sat', num: '19', dateStr: 'Sat, Dec 19, 2026', title: 'Exotic Social', shortLabel: 'Exotic' },
        { id: 'autumn-portrait', dow: 'Sun', num: '20', dateStr: 'Sun, Dec 20, 2026', title: 'Pet Photography', shortLabel: 'Photo' }
    ];

    const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    function getHKNow() {
        const now = new Date();
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        return new Date(utc + (3600000 * 8));
    }

    function getDynamicFittingDays() {
        const hk = getHKNow();
        const days = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date(hk.getTime() + i * 24 * 60 * 60 * 1000);
            const dayOfWeek = d.getDay();
            const dow = DAY_NAMES[dayOfWeek];
            const num = d.getDate();
            const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
            const dateStr = `${dow}, ${MONTH_NAMES[d.getMonth()]} ${num}, ${d.getFullYear()}`;
            days.push({ dow, num: String(num), dayOfWeek, isWeekend, dateStr });
        }
        return days;
    }

    const WORKSHOP_TIMES = [
        '11:00 AM – 12:30 PM (Morning Session)',
        '2:00 PM – 4:00 PM (Afternoon Session)',
        '4:30 PM – 6:00 PM (Late Afternoon Session)'
    ];

    const FITTING_TIMES = [
        '11:30 AM – 12:15 PM (Early Fitting)',
        '2:00 PM – 2:45 PM (Afternoon Fitting)',
        '4:00 PM – 4:45 PM (Late Afternoon Fitting)',
        '5:30 PM – 6:15 PM (Evening Fitting)',
        '7:00 PM – 7:45 PM (Twilight Fitting)'
    ];

    function renderDayCircles() {
        if (!dayCirclesContainer) return;
        dayCirclesContainer.innerHTML = '';

        if (currentMode === 'workshop') {
            for (let i = 0; i < WORKSHOP_DAYS.length; i++) {
                const d = WORKSHOP_DAYS[i];
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'day-circle';

                const isCurrent = (d.id === activity.id);
                if (isCurrent) {
                    btn.classList.add('is-selected');
                    selectedDateStr = d.dateStr;
                    btn.innerHTML = `
                        <span class="day-dow">${d.dow}</span>
                        <span class="day-num">${d.num}</span>
                        <span class="day-event-tag">${d.shortLabel}</span>
                    `;
                } else {
                    btn.title = `${d.title} (${d.dateStr}) — Click to switch workshop`;
                    btn.innerHTML = `
                        <span class="day-dow">${d.dow}</span>
                        <span class="day-num">${d.num}</span>
                        <span class="day-event-tag">${d.shortLabel}</span>
                    `;
                    btn.addEventListener('click', () => {
                        window.location.search = `?event=${d.id}`;
                    });
                }
                dayCirclesContainer.appendChild(btn);
            }
        } else {
            const fittingDays = getDynamicFittingDays();
            const isSaiKungPopUp = (activity.id === 'autumn-portrait');
            let hasAutoSelected = false;

            for (let i = 0; i < fittingDays.length; i++) {
                const d = fittingDays[i];
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'day-circle';

                if (isSaiKungPopUp && !d.isWeekend) {
                    btn.classList.add('is-disabled');
                    btn.disabled = true;
                    btn.title = 'Sai Kung Pop-Up opens Sat & Sun only';
                    btn.innerHTML = `
                        <span class="day-dow">${d.dow}</span>
                        <span class="day-num">${d.num}</span>
                    `;
                } else {
                    if (!hasAutoSelected) {
                        btn.classList.add('is-selected');
                        selectedDateStr = d.dateStr;
                        hasAutoSelected = true;
                    }
                    btn.innerHTML = `
                        <span class="day-dow">${d.dow}</span>
                        <span class="day-num">${d.num}</span>
                    `;

                    btn.addEventListener('click', () => {
                        const allCircles = dayCirclesContainer.querySelectorAll('.day-circle');
                        for (let j = 0; j < allCircles.length; j++) {
                            allCircles[j].classList.remove('is-selected');
                        }
                        btn.classList.add('is-selected');
                        selectedDateStr = d.dateStr;
                        showToast(`Selected Date: ${d.dateStr}`);
                    });
                }

                dayCirclesContainer.appendChild(btn);
            }
        }
    }

    function renderTimeSlots() {
        if (!timeSelect) return;
        let slots = FITTING_TIMES;
        let defaultIdx = 1;
        if (currentMode === 'workshop') {
            const eventTimePart = activity.time && activity.time.includes('·')
                ? activity.time.split('·')[1].trim()
                : '';
            if (eventTimePart) {
                const filtered = WORKSHOP_TIMES.filter(s => !s.startsWith(eventTimePart));
                slots = [`${eventTimePart} (Scheduled Main Session)`].concat(filtered);
                defaultIdx = 0;
            } else {
                slots = WORKSHOP_TIMES;
                defaultIdx = 1;
            }
        }
        timeSelect.innerHTML = slots.map((s, idx) => `
            <option value="${escapeHtml(s)}" ${idx === defaultIdx ? 'selected' : ''}>${escapeHtml(s)}</option>
        `).join('');

        selectedTimeSlot = timeSelect.value;
        timeSelect.onchange = (e) => {
            selectedTimeSlot = e.target.value;
        };
    }

    function setMode(mode) {
        currentMode = mode;
        if (modeWorkshopBtn) {
            if (mode === 'workshop') {
                modeWorkshopBtn.classList.add('is-active');
                modeWorkshopBtn.setAttribute('aria-checked', 'true');
            } else {
                modeWorkshopBtn.classList.remove('is-active');
                modeWorkshopBtn.setAttribute('aria-checked', 'false');
            }
        }
        if (modeFittingBtn) {
            if (mode === 'fitting') {
                modeFittingBtn.classList.add('is-active');
                modeFittingBtn.setAttribute('aria-checked', 'true');
            } else {
                modeFittingBtn.classList.remove('is-active');
                modeFittingBtn.setAttribute('aria-checked', 'false');
            }
        }

        if (dateHint) {
            dateHint.textContent = (mode === 'workshop') ?
                'Workshop Event Date Only' : (activity.id === 'autumn-portrait' ? 'Sai Kung Studio opens Sat & Sun only' : 'All studio operating days open for booking');
        }

        const formHintEl = document.getElementById('reserve-form-hint');
        if (formHintEl) {
            formHintEl.textContent = (mode === 'workshop')
                ? `${activity.feeText || 'Studio Workshop'} · Free cancellation up to 24 hours prior`
                : 'Complimentary 1-on-1 studio fitting · Free cancellation up to 24 hours prior';
        }

        renderDayCircles();
        renderTimeSlots();
    }

    if (modeWorkshopBtn) modeWorkshopBtn.addEventListener('click', () => setMode('workshop'));
    if (modeFittingBtn) modeFittingBtn.addEventListener('click', () => setMode('fitting'));

    setMode('workshop');

// -- Form Submit & Pass -----------------------------------------------------------------------------------------------
    const form = document.getElementById('reserve-form');
    const confirmPanel = document.getElementById('confirmation-panel');
    const confirmDetails = document.getElementById('confirm-details');
    const ownerPhoneInput = document.getElementById('owner-phone');
    const phoneErrorEl = document.getElementById('phone-error');

    if (ownerPhoneInput) {
        ownerPhoneInput.addEventListener('input', () => {
            ownerPhoneInput.setAttribute('aria-invalid', 'false');
            if (phoneErrorEl) phoneErrorEl.textContent = '';
        });
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('owner-name');
            const phoneInput = ownerPhoneInput;
            const petInput = document.getElementById('pet-info');

            const rawName = (nameInput ? nameInput.value.trim() : '') || 'Valued Guest';
            const rawPhone = phoneInput ? phoneInput.value.trim() : '';
            const rawPet = (petInput ? petInput.value.trim() : '') || 'Companion';

            const digitsOnly = rawPhone.replace(/\D/g, '');
            if (digitsOnly.length < 8) {
                if (phoneInput) phoneInput.setAttribute('aria-invalid', 'true');
                if (phoneErrorEl) {
                    phoneErrorEl.textContent = 'Please enter a valid 8-digit Hong Kong mobile number.';
                }
                showToast('Please provide a valid Hong Kong mobile number (at least 8 digits).');
                if (phoneInput) phoneInput.focus();
                return;
            }

            if (phoneInput) phoneInput.setAttribute('aria-invalid', 'false');
            if (phoneErrorEl) phoneErrorEl.textContent = '';

            const name = escapeHtml(rawName);
            const phone = escapeHtml(rawPhone);
            const pet = escapeHtml(rawPet);
            const refCode = 'PAW-RES-' + Math.floor(100000 + Math.random() * 900000);
            const modeLabel = (currentMode === 'workshop') ? 'Weekend Studio Session' : '1-on-1 Studio Fitting Session';

            form.style.display = 'none';
            if (confirmPanel && confirmDetails) {
                confirmDetails.innerHTML = `
                    <div class="confirm-item">
                        <span class="confirm-item-label">Booking Reference</span>
                        <strong class="confirm-item-val">${refCode}</strong>
                    </div>
                    <div class="confirm-item">
                        <span class="confirm-item-label">Appointment Type</span>
                        <span class="confirm-item-val">${modeLabel}</span>
                    </div>
                    <div class="confirm-item">
                        <span class="confirm-item-label">Scheduled Date</span>
                        <span class="confirm-item-val">${escapeHtml(selectedDateStr)}</span>
                    </div>
                    <div class="confirm-item">
                        <span class="confirm-item-label">Session Time</span>
                        <span class="confirm-item-val">${escapeHtml(selectedTimeSlot)}</span>
                    </div>
                    <div class="confirm-item">
                        <span class="confirm-item-label">Studio Venue</span>
                        <span class="confirm-item-val">${escapeHtml(activity.venueName || 'PetSupper Studio')}</span>
                    </div>
                    <div class="confirm-item">
                        <span class="confirm-item-label">Guest Contact</span>
                        <span class="confirm-item-val">${name} (${phone})</span>
                    </div>
                    <div class="confirm-item">
                        <span class="confirm-item-label">Companion</span>
                        <span class="confirm-item-val">${pet}</span>
                    </div>
                    <div class="confirm-item">
                        <span class="confirm-item-label">Studio Policy</span>
                        <span class="confirm-item-val">Free Cancellation up to 24 hours prior</span>
                    </div>
                `;

                confirmPanel.style.display = 'flex';
                UI.scrollToElement(confirmPanel);
            }

            const newBooking = {
                refCode,
                modeLabel,
                activityTitle: activity.title,
                date: selectedDateStr,
                time: selectedTimeSlot,
                venue: activity.venueName || 'PetSupper Studio',
                name: rawName,
                phone: rawPhone,
                pet: rawPet,
                createdAt: new Date().toISOString()
            };

            const existingBookings = getStoredBookings();
            existingBookings.unshift(newBooking);
            saveStoredBookings(existingBookings);
            renderUpcomingBookingsSection();

            showToast('Reservation confirmed! SMS reminder sent.');
        });
    }

    renderUpcomingBookingsSection();

    if (window.location.hash === '#my-bookings') {
        const bookingsSec = document.getElementById('my-bookings');
        if (bookingsSec) {
            setTimeout(() => {
                UI.scrollToElement(bookingsSec);
            }, 100);
        }
    }

    const modifyBtn = document.getElementById('reserve-modify-btn');
    if (modifyBtn) {
        modifyBtn.addEventListener('click', () => {
            if (confirmPanel) confirmPanel.style.display = 'none';
            if (form) {
                form.style.display = 'flex';
                const nameInput = document.getElementById('owner-name');
                const petInput = document.getElementById('pet-info');
                if (nameInput) nameInput.value = '';
                if (ownerPhoneInput) ownerPhoneInput.value = '';
                if (petInput) petInput.value = '';
            }
        });
    }

    const backStoreBtn = document.getElementById('reserve-back-store-btn');
    if (backStoreBtn) {
        backStoreBtn.addEventListener('click', () => {
            window.location.href = '../index.html#shop-favorites';
        });
    }
})();
