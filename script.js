document.addEventListener('DOMContentLoaded', () => {
    initGlobalMenuOffset();
    initFooterYear();
    initNavigation();
    initCertificateModal();
    initContactForm();
});

function initGlobalMenuOffset() {
    const syncOffset = () => {
        const btn = document.getElementById('dilshuBtn');
        document.body.classList.toggle('has-global-menu', Boolean(btn));
    };

    syncOffset();
    const observer = new MutationObserver(syncOffset);
    observer.observe(document.body, { childList: true });
}

function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu .nav-link');

    const updateNavbarState = () => {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 24);
    };

    updateNavbarState();
    window.addEventListener('scroll', updateNavbarState, { passive: true });

    const setMenuOpen = (open) => {
        if (!navMenu || !navToggle) return;
        navMenu.classList.toggle('is-open', open);
        navToggle.setAttribute('aria-expanded', String(open));
    };

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('is-open');
            setMenuOpen(!isOpen);
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => setMenuOpen(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
                setMenuOpen(false);
                navToggle.focus();
            }
        });
    }
}

function extractDriveFileId(rawUrl) {
    if (!rawUrl) return null;
    const fileMatch = rawUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileMatch) return fileMatch[1];

    try {
        const parsed = new URL(rawUrl);
        return parsed.searchParams.get('id');
    } catch {
        return null;
    }
}

function toDrivePreviewUrl(rawUrl) {
    const fileId = extractDriveFileId(rawUrl);
    if (fileId) {
        return `https://drive.google.com/file/d/${fileId}/preview`;
    }
    return rawUrl.replace(/\/view(\?.*)?$/, '/preview');
}

function toDriveViewUrl(rawUrl) {
    const fileId = extractDriveFileId(rawUrl);
    if (fileId) {
        return `https://drive.google.com/file/d/${fileId}/view`;
    }
    return rawUrl.replace(/\/preview(\?.*)?$/, '/view');
}

function initCertificateModal() {
    const modal = document.getElementById('cert-modal');
    const titleEl = document.getElementById('cert-modal-title');
    const metaEl = document.getElementById('cert-modal-meta');
    const iframeEl = document.getElementById('cert-iframe');
    const openTabEl = document.getElementById('cert-open-tab');
    const closeBtn = document.getElementById('cert-modal-close');
    const backdropEl = modal ? modal.querySelector('[data-close-modal]') : null;
    const certCards = document.querySelectorAll('.cert-card[data-cert-url]');

    if (!modal || !titleEl || !metaEl || !iframeEl || !openTabEl || !closeBtn) {
        return;
    }

    let lastFocusedElement = null;

    const openModal = (card) => {
        const rawUrl = card.getAttribute('data-cert-url') || '';
        const title = card.getAttribute('data-cert-title') || 'Certificate Preview';
        const issuer = card.getAttribute('data-cert-issuer') || '';
        const date = card.getAttribute('data-cert-date') || '';

        lastFocusedElement = card;
        titleEl.textContent = title;
        metaEl.textContent = [issuer, date].filter(Boolean).join(' • ');
        iframeEl.src = toDrivePreviewUrl(rawUrl);
        openTabEl.href = toDriveViewUrl(rawUrl);

        modal.hidden = false;
        document.body.classList.add('modal-open');
        closeBtn.focus();
    };

    const closeModal = () => {
        if (modal.hidden) return;
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        iframeEl.src = 'about:blank';

        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    };

    certCards.forEach((card) => {
        card.addEventListener('click', () => openModal(card));
    });

    closeBtn.addEventListener('click', closeModal);
    if (backdropEl) {
        backdropEl.addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('contact-submit');
    const statusEl = document.getElementById('form-status');

    if (!form || !submitBtn || !statusEl) {
        return;
    }

    const setStatus = (message, type) => {
        statusEl.textContent = message;
        statusEl.className = 'form-status';
        if (type === 'success') {
            statusEl.classList.add('is-success');
        } else if (type === 'error') {
            statusEl.classList.add('is-error');
        }
    };

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const name = String(formData.get('name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const message = String(formData.get('message') || '').trim();

        if (!name || !email || !message) {
            setStatus('Please fill in your name, email address, and message.', 'error');
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            setStatus('Please enter a valid email address.', 'error');
            return;
        }

        const submitLabel = submitBtn.querySelector('span');
        const originalText = submitLabel ? submitLabel.textContent : 'Send Message';
        submitBtn.disabled = true;
        if (submitLabel) submitLabel.textContent = 'Sending...';
        setStatus('', '');

        try {
            const payload = Object.fromEntries(formData.entries());
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();
            if (response.ok && result.success) {
                setStatus('Thank you! Your message has been sent successfully.', 'success');
                form.reset();
            } else {
                setStatus(result.message || 'Unable to send message right now. Please email info@mdchub.org directly.', 'error');
            }
        } catch {
            setStatus('Network error while sending. Please reach out directly via info@mdchub.org or WhatsApp.', 'error');
        } finally {
            submitBtn.disabled = false;
            if (submitLabel) submitLabel.textContent = originalText;
        }
    });
}
