import resumeUrl from '../assets/CV.pdf?url';

const resumeLink = document.getElementById('resume');
if (resumeLink) resumeLink.href = resumeUrl;

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('main-navigation');
menuToggle.hidden = false;

menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
});

const navLinks = Array.from(navigation.querySelectorAll('a[href^="#"]'));

navigation.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    navLinks.forEach((a) => a.classList.toggle('is-active', a === link));
});

menuToggle.closest('header').addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true') return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus();
});

const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

if ('IntersectionObserver' in window && observedSections.length) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = `#${entry.target.id}`;
                navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
            });
        },
        { rootMargin: '-30% 0px -55% 0px' }
    );
    observedSections.forEach((sec) => observer.observe(sec));
}

const form = document.getElementById('contact-form');
const submitButton = form.querySelector('button');
const status = document.getElementById('form-status');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submitButton.disabled = true;
    status.textContent = 'Sending…';

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: new FormData(form)
        });

        if (!response.ok) {
            status.textContent = 'The message could not be sent. Please try again or use the email link.';
            return;
        }

        form.reset();
        status.textContent = 'Message sent. Thank you.';
    } catch {
        status.textContent = 'The message could not be sent. Please try again or use the email link.';
    } finally {
        submitButton.disabled = false;
    }
});
