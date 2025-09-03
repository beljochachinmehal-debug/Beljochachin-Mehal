// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
if (toggle && nav){
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl){
  yearEl.textContent = new Date().getFullYear();
}


// Lightbox for gallery
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.lightbox__close');

if (gallery && lightbox && lightboxImg){
  gallery.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if(!link) return;
    e.preventDefault();
    lightboxImg.src = link.href;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
  });
}

if (closeBtn && lightbox){
  const close = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden','true');
    lightboxImg.removeAttribute('src');
  };
  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') close(); });
}

// Contact form (frontend only demo)
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
if (form && statusEl){
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    // Demo only — replace with your backend endpoint later
    await new Promise(r => setTimeout(r, 600));
    statusEl.textContent = `Thanks, ${data.name}! Your message has been recorded.`;
    form.reset();
  });
}

