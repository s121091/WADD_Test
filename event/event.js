// -- PetSupper Event Details ----------------------------------------------------------------------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const UI = window.PETSUPPER_UI || {};
    const escapeHtml = UI.escapeHtml || window.escapeHtml || (str => String(str || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
    const resolveImg = UI.resolveAssetPath || (p => p ? '../' + p.replace(/^(\.\.\/|\.\/)+/, '') : '');

    // Determine Activity from URL Query (?event=...)
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get('event') || 'puppy-socialization';

    const activity = (window.PETSUPPER_DATA && window.PETSUPPER_DATA.getActivity(eventId)) ||
                     (window.PETSUPPER_DATA && window.PETSUPPER_DATA.getActivity('puppy-socialization')) || {
                         id: 'puppy-socialization',
                         title: 'Puppy Socialization',
                         eyebrow: 'Sat, Dec 12 · Tsim Sha Tsui',
                         time: 'Sat, Dec 12, 2026 · 2:00 PM – 4:00 PM',
                         venueName: 'PetSupper Flagship Studio · Tsim Sha Tsui',
                         address: '100 Canton Road, Tsim Sha Tsui, Kowloon',
                         petType: 'Puppies (10–24 Weeks) & Pet Parents',
                         feeText: 'HK$180 / Puppy (Includes HK$100 Store Voucher)',
                         img: 'img/activity-puppy.jpg',
                         slogan: 'Step into perfect fit.',
                         summary: 'A guided, positive-reinforcement play and harness-fitting session.',
                         instructor: 'Dr. Chloe Lam',
                         instructorTitle: 'Certified Canine Behaviorist, CPDT-KA',
                         instructorBio: '10+ years leading fear-free puppy socialization programs.',
                         highlights: [],
                         agenda: [],
                         prepItems: [],
                         goodToKnow: []
                     };

    // Update Meta Title & Breadcrumb
    document.title = `${activity.title} - PetSupper Workshops`;
    const breadcrumbTitle = document.getElementById('detail-breadcrumb-title');
    if (breadcrumbTitle) breadcrumbTitle.textContent = activity.title;

    // Hero Section
    const heroImg = document.getElementById('detail-hero-img');
    const spotsBadge = document.getElementById('detail-spots-badge');
    const eyebrowEl = document.getElementById('detail-eyebrow');
    const titleEl = document.getElementById('detail-title');
    const sloganEl = document.getElementById('detail-slogan');
    const summaryEl = document.getElementById('detail-summary');

    if (heroImg) heroImg.src = resolveImg(activity.img);
    if (spotsBadge) spotsBadge.textContent = activity.spotsLabel || activity.badge || 'Limited Entry';
    if (eyebrowEl) eyebrowEl.textContent = activity.eyebrow;
    if (titleEl) titleEl.textContent = activity.title;
    if (sloganEl) sloganEl.textContent = activity.slogan;
    if (summaryEl) summaryEl.textContent = activity.summary;

    // Meta Grid Info
    const timeEl = document.getElementById('detail-time');
    const locationEl = document.getElementById('detail-location');
    const petTypeEl = document.getElementById('detail-pet-type');
    const feeEl = document.getElementById('detail-fee');

    if (timeEl) timeEl.textContent = activity.time;
    if (locationEl) locationEl.textContent = activity.address || activity.location || 'PetSupper Studio';
    if (petTypeEl) petTypeEl.textContent = activity.petType;
    if (feeEl) feeEl.textContent = activity.feeText || `HK$${activity.price || 0}`;

    // Action Buttons
    const goReserveBtn = document.getElementById('detail-go-reserve-btn');
    const bottomReserveBtn = document.getElementById('detail-bottom-reserve-btn');
    const reserveUrl = `../reservation/reservation.html?event=${encodeURIComponent(activity.id)}`;

    if (goReserveBtn) goReserveBtn.href = reserveUrl;
    if (bottomReserveBtn) bottomReserveBtn.href = reserveUrl;

    const backBtn = document.getElementById('btn-back-from-detail');
    const backHomeBtn = document.getElementById('detail-back-home-btn');

    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = '../index.html#events';
        });
    }

    if (backHomeBtn) {
        backHomeBtn.addEventListener('click', () => {
            window.location.href = '../index.html#events';
        });
    }

    // Highlights List
    const highlightsList = document.getElementById('detail-highlights-list');
    if (highlightsList && activity.highlights) {
        highlightsList.innerHTML = activity.highlights.map(h => `
            <li>${escapeHtml(h)}</li>
        `).join('');
    }

    // Instructor Box
    const instructorName = document.getElementById('detail-instructor-name');
    const instructorBio = document.getElementById('detail-instructor-bio');
    if (instructorName) {
        instructorName.textContent = activity.instructorTitle ?
            `${activity.instructor} (${activity.instructorTitle})` : activity.instructor;
    }
    if (instructorBio) instructorBio.textContent = activity.instructorBio;

    // Agenda Timeline
    const agendaList = document.getElementById('detail-agenda-list');
    if (agendaList && activity.agenda) {
        agendaList.innerHTML = activity.agenda.map(item => `
            <li class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-time">${escapeHtml(item.time)}</div>
                <div class="timeline-title">${escapeHtml(item.title)}</div>
                <div class="timeline-desc">${escapeHtml(item.desc)}</div>
            </li>
        `).join('');
    }

    // Preparation Checklist & Good to Know
    const prepNote = document.getElementById('detail-prep-note');
    if (prepNote) prepNote.textContent = activity.prepNote || 'Please arrive 10 minutes prior to session start.';

    const prepItemsList = document.getElementById('detail-prep-items');
    if (prepItemsList && activity.prepItems) {
        prepItemsList.innerHTML = activity.prepItems.map((text, idx) => `
            <li class="prep-item-row">
                <span class="prep-item-num">0${idx + 1}</span>
                <span>${escapeHtml(text)}</span>
            </li>
        `).join('');
    }

    const goodToKnowList = document.getElementById('detail-good-to-know');
    if (goodToKnowList && activity.goodToKnow) {
        goodToKnowList.innerHTML = activity.goodToKnow.map((text, idx) => `
            <li class="prep-item-row">
                <span class="prep-item-num">0${idx + 1}</span>
                <span>${escapeHtml(text)}</span>
            </li>
        `).join('');
    }
});
