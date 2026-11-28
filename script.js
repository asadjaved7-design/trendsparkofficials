/* Trend Spark website interactions.
   IMPORTANT: Set CONTACT_EMAIL to the real inbox used for enquiries before publishing.
*/
const CONTACT_EMAIL = "YOUR_EMAIL_HERE";

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('is-open', !expanded);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }
  });
}

// Reveal content as it enters the viewport. Content remains visible if the API is unavailable.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Only one FAQ answer stays open at a time, keeping the section compact on mobile.
document.querySelectorAll('.faq-list details').forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (detail.open) {
      document.querySelectorAll('.faq-list details').forEach(other => {
        if (other !== detail) other.open = false;
      });
    }
  });
});

// Update the copyright year automatically.
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Validated enquiry form. Opens a pre-filled email in the visitor's default mail application.
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (CONTACT_EMAIL === 'YOUR_EMAIL_HERE' || !CONTACT_EMAIL.includes('@')) {
      formStatus.textContent = 'The form is ready, but the agency email has not been configured yet. Please set CONTACT_EMAIL in script.js before publishing.';
      formStatus.classList.add('form-error');
      return;
    }
    const data = new FormData(form);
    const subject = `New Trend Spark enquiry — ${data.get('service')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Service: ${data.get('service')}`,
      '',
      'Project details:',
      data.get('message')
    ].join('\n');
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = 'Opening your email application. Review the message and press Send to submit your enquiry.';
    formStatus.classList.remove('form-error');
    window.location.href = mailto;
  });
}
