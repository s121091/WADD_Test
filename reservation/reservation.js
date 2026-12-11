/**
 * PawOne Studio Session Reservation Architecture (reservation.js)
 * Single Source of Truth via window.PAWONE_DATA.getActivity()
 * Appointment Mode Switching (Group Workshop vs 1-on-1 Studio Fitting)
 * 100% Offline / file:// Compatible
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const UI = window.PAWONE_UI || {};
    const escapeHtml = UI.escapeHtml || window.escapeHtml || (str => String(str || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
    const resolveImg = UI.resolveAssetPath || (p => p ? '../' + p.replace(/^(\.\.\/|\.\/)+/, '') : '');
    const showToast = UI.showToast || window.showPawOneToast || (() => {});

    // =========================================================================
    // 1. Load Activity Data
    // =========================================================================
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get('event') || 'puppy-socialization';

    const activity = (window.PAWONE_DATA && window.PAWONE_DATA.getActivity(eventId)) ||
                     (window.PAWONE_DATA && window.PAWONE_DATA.getActivity('puppy-socialization')) || {
                         id: 'puppy-socialization',
                         title: 'Puppy Socialization',
                         eventDate: 'Sat, Dec 12, 2026',
                         venueName: 'PawOne Flagship Studio · Tsim Sha Tsui',
                         address: '100 Canton Road, Tsim Sha Tsui, Kowloon',
                         feeText: 'HK$180 / Puppy (Includes HK$100 Store Voucher)',
                         price: 180,
                         spotsLabel: '8 SPOTS LEFT',
                         img: 'img/activity-puppy.jpg',
                         prepItems: [],
                         goodToKnow: []
                     };

    // Update Header & Cover
    document.title = `Reserve: ${activity.title} - PawOne`;
    const badgeEl = document.getElementById('reserve-badge');
    const titleEl = document.getElementById('reserve-title');
    const addressEl = document.getElementById('reserve-address');
    const coverImg = document.getElementById('reserve-cover-img');

    const cleanSpots = (activity.spotsLabel || '').replace(/SPOTS LEFT/i, 'spots left').replace(/OPEN ENTRY/i, 'Open entry');
    if (badgeEl) badgeEl.textContent = cleanSpots ? `${cleanSpots} · ${activity.feeText || 'Studio Session'}` : 'Studio Session';
    if (titleEl) titleEl.textContent = activity.title;
    if (addressEl) addressEl.textContent = activity.address || activity.location || 'PawOne Studio';
    if (coverImg) coverImg.src = resolveImg(activity.img);

    // Update Location Links
    const venueLink = document.getElementById('reserve-loc-venue-link');
    const addressLink = document.getElementById('reserve-loc-address-link');
    const transitNote = document.getElementById('reserve-loc-transit-note');

    if (venueLink) venueLink.textContent = activity.venueName || 'PawOne Studio';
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

    // =========================================================================
    // 2. Booking Storage & Appointment Mode Switching
    // =========================================================================
    const BOOKINGS_STORAGE_KEY = 'pawone_bookings';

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

    function renderUpcomingBookingsSection() {
        const section = document.getElementById('my-bookings');
        const container = document.getElementById('my-bookings-list');
        if (!section || !container) return;

        const list = getStoredBookings();
        if (list.length === 0) {
            section.style.display = 'none';
            return;
        }

        section.style.display = 'block';
        container.innerHTML = list.map((b, idx) => `
            <div class="booking-record-card" data-booking-index="${idx}">
                <div class="booking-record-info">
                    <strong>${escapeHtml(b.activityTitle || 'PawOne Appointment')} · ${escapeHtml(b.modeLabel || 'Studio Session')}</strong>
                    <div class="booking-record-meta">
                        <div><strong>Date & Time:</strong> ${escapeHtml(b.date)} at ${escapeHtml(b.time)}</div>
                        <div><strong>Studio Venue:</strong> ${escapeHtml(b.venue)}</div>
                        <div><strong>Guest:</strong> ${escapeHtml(b.name)} (${escapeHtml(b.phone)}) · <strong>Companion:</strong> ${escapeHtml(b.pet)}</div>
                        <div><strong>Reference:</strong> <span class="booking-ref-code">${escapeHtml(b.refCode)}</span></div>
                    </div>
                </div>
                <button type="button" class="booking-cancel-btn" data-cancel-idx="${idx}" aria-label="Cancel this appointment">Cancel Booking</button>
            </div>
        `).join('');

        container.querySelectorAll('.booking-cancel-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-cancel-idx'), 10);
                const currentList = getStoredBookings();
                if (currentList[idx]) {
                    const removed = currentList.splice(idx, 1);
                    saveStoredBookings(currentList);
                    renderUpcomingBookingsSection();
                    showToast(`Cancelled reservation ${removed[0].refCode}.`);
                }
            });
        });
    }

    let currentMode = 'workshop'; // 'workshop' or 'fitting'
    let selectedDateStr = activity.eventDate || 'Sat, Dec 12, 2026';
    let selectedTimeSlot = '';

    const modeWorkshopBtn = document.getElementById('mode-workshop-btn');
    const modeFittingBtn = document.getElementById('mode-fitting-btn');
    const dayCirclesContainer = document.getElementById('reserve-day-circles');
    const timeSelect = document.getElementById('reserve-time-select');
    const dateHint = document.getElementById('reserve-date-hint');

    // Workshop event calendar slice
    const WORKSHOP_DAYS = [
        { id: 'puppy-socialization', dow: 'Sat', num: '12', dateStr: 'Sat, Dec 12, 2026', title: 'Puppy Socialization', shortLabel: 'Puppy' },
        { id: 'feline-enrichment', dow: 'Sun', num: '13', dateStr: 'Sun, Dec 13, 2026', title: 'Feline Enrichment', shortLabel: 'Feline' },
        { id: 'exotic-terrarium', dow: 'Sat', num: '19', dateStr: 'Sat, Dec 19, 2026', title: 'Exotic Terrarium', shortLabel: 'Exotic' },
        { id: 'autumn-portrait', dow: 'Sun', num: '20', dateStr: 'Sun, Dec 20, 2026', title: 'Autumn Portrait', shortLabel: 'Portrait' }
    ];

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
            const dow = d.toLocaleDateString('en-US', { weekday: 'short' });
            const num = d.getDate();
            const dayOfWeek = d.getDay(); // 0=Sun, 6=Sat
            const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
            const dateStr = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
            days.push({ dow, num: String(num), dayOfWeek, isWeekend, dateStr });
        }
        return days;
    }

    const WORKSHOP_TIMES = [
        '11:00 AM – 12:30 PM (Morning Masterclass)',
        '2:00 PM – 4:00 PM (Main Workshop & Hands-on Lab)',
        '4:30 PM – 6:00 PM (Quiet Companion Session)'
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
            WORKSHOP_DAYS.forEach((d) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'day-circle';
                btn.setAttribute('role', 'radio');

                const isCurrent = (d.id === activity.id);
                if (isCurrent) {
                    btn.classList.add('is-selected');
                    btn.setAttribute('aria-checked', 'true');
                    selectedDateStr = d.dateStr;
                    btn.innerHTML = `
                        <span class="day-dow">${d.dow}</span>
                        <span class="day-num">${d.num}</span>
                        <span class="day-event-tag">${d.shortLabel}</span>
                    `;
                } else {
                    btn.setAttribute('aria-checked', 'false');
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
            });
        } else {
            // Fitting mode: dynamic next 7 days from today HK time
            const fittingDays = getDynamicFittingDays();
            const isSaiKungPopUp = (activity.id === 'autumn-portrait');

            let hasAutoSelected = false;

            fittingDays.forEach((d) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'day-circle';
                btn.setAttribute('role', 'radio');

                if (isSaiKungPopUp && !d.isWeekend) {
                    // Sai Kung Pop-Up opens Sat & Sun only
                    btn.classList.add('is-disabled');
                    btn.disabled = true;
                    btn.setAttribute('aria-checked', 'false');
                    btn.title = 'Sai Kung Pop-Up opens Sat & Sun only';
                    btn.innerHTML = `
                        <span class="day-dow">${d.dow}</span>
                        <span class="day-num">${d.num}</span>
                    `;
                } else {
                    if (!hasAutoSelected) {
                        btn.classList.add('is-selected');
                        btn.setAttribute('aria-checked', 'true');
                        selectedDateStr = d.dateStr;
                        hasAutoSelected = true;
                    } else {
                        btn.setAttribute('aria-checked', 'false');
                    }
                    btn.innerHTML = `
                        <span class="day-dow">${d.dow}</span>
                        <span class="day-num">${d.num}</span>
                    `;

                    btn.addEventListener('click', () => {
                        dayCirclesContainer.querySelectorAll('.day-circle').forEach(b => {
                            b.classList.remove('is-selected');
                            b.setAttribute('aria-checked', 'false');
                        });
                        btn.classList.add('is-selected');
                        btn.setAttribute('aria-checked', 'true');
                        selectedDateStr = d.dateStr;
                        showToast(`Selected Date: ${d.dateStr}`);
                    });
                }

                dayCirclesContainer.appendChild(btn);
            });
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
            slots = eventTimePart
                ? [`${eventTimePart} (Scheduled Main Session)`, ...WORKSHOP_TIMES.filter(s => !s.startsWith(eventTimePart))]
                : WORKSHOP_TIMES;
            defaultIdx = eventTimePart ? 0 : 1;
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
            modeWorkshopBtn.classList.toggle('is-active', mode === 'workshop');
            modeWorkshopBtn.setAttribute('aria-checked', mode === 'workshop' ? 'true' : 'false');
        }
        if (modeFittingBtn) {
            modeFittingBtn.classList.toggle('is-active', mode === 'fitting');
            modeFittingBtn.setAttribute('aria-checked', mode === 'fitting' ? 'true' : 'false');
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

    modeWorkshopBtn?.addEventListener('click', () => setMode('workshop'));
    modeFittingBtn?.addEventListener('click', () => setMode('fitting'));

    if (UI.enhanceSegmentedControl) {
        UI.enhanceSegmentedControl(document.querySelector('.mode-pills-row'));
    }

    setMode('workshop');

    // =========================================================================
    // 3. Form Submission & Ticket Confirmation
    // =========================================================================
    const form = document.getElementById('reserve-form');
    const confirmPanel = document.getElementById('confirmation-panel');
    const confirmDetails = document.getElementById('confirm-details');
    const ownerPhoneInput = document.getElementById('owner-phone');
    const phoneErrorEl = document.getElementById('phone-error');

    ownerPhoneInput?.addEventListener('input', () => {
        ownerPhoneInput.removeAttribute('aria-invalid');
        if (phoneErrorEl) phoneErrorEl.textContent = '';
    });

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('owner-name');
            const phoneInput = ownerPhoneInput;
            const petInput = document.getElementById('pet-info');

            const rawName = nameInput?.value.trim() || 'Valued Guest';
            const rawPhone = phoneInput?.value.trim() || '';
            const rawPet = petInput?.value.trim() || 'Companion';

            // Phone Validation: at least 8 digits
            const digitsOnly = rawPhone.replace(/\D/g, '');
            if (digitsOnly.length < 8) {
                phoneInput?.setAttribute('aria-invalid', 'true');
                if (phoneErrorEl) {
                    phoneErrorEl.textContent = 'Please enter a valid 8-digit Hong Kong mobile number.';
                }
                showToast('Please provide a valid Hong Kong mobile number (at least 8 digits).');
                phoneInput?.focus();
                return;
            }

            phoneInput?.removeAttribute('aria-invalid');
            if (phoneErrorEl) phoneErrorEl.textContent = '';

            const name = escapeHtml(rawName);
            const phone = escapeHtml(rawPhone);
            const pet = escapeHtml(rawPet);
            const refCode = 'PAW-RES-' + Math.floor(100000 + Math.random() * 900000);
            const modeLabel = (currentMode === 'workshop') ? 'Group Masterclass Workshop' : '1-on-1 Studio Fitting Session';

            // Hide form and render confirmation ticket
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
                        <span class="confirm-item-val">${escapeHtml(activity.venueName || 'PawOne Studio')}</span>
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
                confirmPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }

            const newBooking = {
                refCode,
                modeLabel,
                activityTitle: activity.title,
                date: selectedDateStr,
                time: selectedTimeSlot,
                venue: activity.venueName || 'PawOne Studio',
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

    // Initial render of bookings
    renderUpcomingBookingsSection();

    if (window.location.hash === '#my-bookings') {
        const bookingsSec = document.getElementById('my-bookings');
        if (bookingsSec) {
            setTimeout(() => {
                bookingsSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }

    // Confirmation Buttons
    document.getElementById('reserve-modify-btn')?.addEventListener('click', () => {
        if (confirmPanel) confirmPanel.style.display = 'none';
        if (form) {
            form.style.display = 'flex';
            form.reset();
        }
    });

    document.getElementById('reserve-back-store-btn')?.addEventListener('click', () => {
        window.location.href = '../index.html#shop-favorites';
    });
});
