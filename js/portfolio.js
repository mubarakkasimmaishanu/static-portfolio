import resumeUrl from '../assets/CV.pdf?url';

document.getElementById('resume').href = resumeUrl;

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('main-navigation');
menuToggle.hidden = false;

menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
});

navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) menuToggle.setAttribute('aria-expanded', 'false');
});

menuToggle.closest('header').addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true') return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus();
});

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
