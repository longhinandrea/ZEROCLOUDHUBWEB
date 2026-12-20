const toggle = document.getElementById('menuToggle');
const links = document.getElementById('navlinks');

if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    });
  });
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    const button = contactForm.querySelector('button[type=submit]');
    const original = button.innerHTML;
    const isEn = document.documentElement.lang === 'en';
    button.disabled = true;
    button.textContent = isEn ? 'Sending…' : 'Invio in corso…';

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('send failed');
      contactForm.outerHTML = isEn
        ? '<div class="form-status ok"><strong>Message sent.</strong> Thank you: we will reply as soon as possible.</div>'
        : '<div class="form-status ok"><strong>Messaggio inviato.</strong> Grazie: ti risponderemo al più presto.</div>';
    } catch {
      button.disabled = false;
      button.innerHTML = original;
      let status = contactForm.parentElement.querySelector('.form-status.err');
      if (!status) {
        status = document.createElement('div');
        status.className = 'form-status err';
        contactForm.insertAdjacentElement('afterend', status);
      }
      status.innerHTML = isEn
        ? '<strong>Could not send.</strong> Please try again or write directly via email.'
        : '<strong>Invio non riuscito.</strong> Riprova tra qualche istante oppure scrivi via email.';
    }
  });
}

if (/Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent)) {
  const isEn = document.documentElement.lang === 'en';
  document.querySelectorAll('a[href$=".exe"]').forEach(a => {
    const note = document.createElement('p');
    note.className = 'mobile-note';
    note.innerHTML = isEn
      ? '<strong>Windows apps must be downloaded on a PC.</strong> Open this page on your Windows computer to get the installer.'
      : '<strong>I programmi Windows si scaricano da PC.</strong> Apri questa pagina dal tuo computer Windows per scaricare il setup.';
    a.replaceWith(note);
  });
}

