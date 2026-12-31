
// =========================================================
//   ARPAN KUMAR MOHARANA — PORTFOLIO
//   script.js
// =========================================================


// =========================
//   ACTIVE NAV ON SCROLL
// =========================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.desktop-nav a');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove('active'));
            const active = document.querySelector(
                `.desktop-nav a[href="#${entry.target.id}"]`
            );
            if (active) active.classList.add('active');
        }
    });
}, {
    rootMargin: '-30% 0px -60% 0px'
});

sections.forEach(section => observer.observe(section));


// =========================
//   COPY CONTACT EMAIL
// =========================

const copyEmailButton = document.querySelector('.copy-email-button');
const copyEmailLabel = document.querySelector('.copy-email-label');
const emailDisplay = document.querySelector('.email-display');
const copyEmailStatus = document.querySelector('.email-copy-status');

if (copyEmailButton && copyEmailLabel && emailDisplay && copyEmailStatus) {
    let resetCopyLabelTimeout;

    copyEmailButton.addEventListener('click', async () => {
        window.clearTimeout(resetCopyLabelTimeout);
        copyEmailStatus.textContent = '';

        if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
            copyEmailStatus.textContent = 'Clipboard access is unavailable. Select the address to copy it.';
            return;
        }

        try {
            await navigator.clipboard.writeText(emailDisplay.textContent.trim());
            copyEmailLabel.textContent = 'Copied';
            copyEmailButton.classList.add('is-copied');
            copyEmailStatus.textContent = 'Email address copied to clipboard.';

            resetCopyLabelTimeout = window.setTimeout(() => {
                copyEmailLabel.textContent = 'Copy';
                copyEmailButton.classList.remove('is-copied');
                copyEmailStatus.textContent = '';
            }, 1800);
        } catch (error) {
            copyEmailButton.classList.remove('is-copied');
            copyEmailStatus.textContent = 'Could not copy. Select the email address and copy it manually.';
            console.error('Unable to copy email address to the clipboard.', error);
        }
    });
}
