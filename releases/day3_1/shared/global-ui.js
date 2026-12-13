// -- PetSupper Global UI (Shared Helpers) ------------------------------------------------------------------------------------------

(function () {
    'use strict';

    function getPathPrefix() {
        const scripts = document.getElementsByTagName('script');
        for (let i = scripts.length - 1; i >= 0; i--) {
            const src = scripts[i].getAttribute('src') || '';
            if (src.includes('global-ui.js')) {
                const idx = src.indexOf('shared/');
                if (idx !== -1) return src.slice(0, idx);
            }
        }
        return '';
    }

    const PATH_PREFIX = getPathPrefix();

    function resolveAssetPath(path) {
        if (!path) return '';
        if (/^(https?:|data:|\/)/i.test(path)) return path;
        if (path.startsWith('../') || path.startsWith('./')) {
            return path;
        }
        return PATH_PREFIX + path;
    }

    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function scrollToElement(el) {
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }

    let toastTimer = null;
    function showPetSupperToast(message) {
        let toast = document.getElementById('petsupper-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'petsupper-toast';
            toast.className = 'petsupper-toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        setTimeout(() => toast.classList.add('is-visible'), 16);
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
    }

    function openDialog(el, focusSelector) {
        if (!el) return;
        el.classList.add('is-open');
        el.setAttribute('aria-hidden', 'false');
        if (focusSelector) {
            const target = el.querySelector(focusSelector);
            if (target) setTimeout(() => target.focus(), 60);
        }
    }

    function closeDialog(el) {
        if (!el) return;
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
    }

    const headerEl = document.querySelector('.site-header');
    if (headerEl) {
        const onScroll = () => {
            headerEl.classList.toggle('is-scrolled', window.scrollY > 8);
        };
        window.addEventListener('scroll', onScroll);
        onScroll();
    }

    const newsletterForms = document.querySelectorAll('.footerNewsletterForm');
    for (let i = 0; i < newsletterForms.length; i++) {
        newsletterForms[i].addEventListener('submit', (e) => {
            e.preventDefault();
            showPetSupperToast('Thank you for subscribing to PetSupper.');
            const emailInput = newsletterForms[i].querySelector('input[type="email"]');
            if (emailInput) emailInput.value = '';
        });
    }

    window.PETSUPPER_UI = {
        resolveAssetPath,
        escapeHtml,
        scrollToElement,
        showPetSupperToast,
        showToast: showPetSupperToast,
        openDialog,
        closeDialog
    };
    window.escapeHtml = escapeHtml;
    window.showPetSupperToast = showPetSupperToast;
})();
