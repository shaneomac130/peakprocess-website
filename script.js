// =============================================
// PEAKPROCESS — SITE SCRIPTS
// =============================================

// --- SUPABASE SETUP ---
// Step 1: Go to https://supabase.com and create a free project
// Step 2: In your Supabase dashboard go to Settings > API
// Step 3: Replace the two values below with your own
const SUPABASE_URL = 'https://zswimlfoyhugbmamdhtq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpzd2ltbGZveWh1Z2JtYW1kaHRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3MTQ5MjksImV4cCI6MjA5MjI5MDkyOX0.l9bxcjdkZAwwWNd_zGq2YhLudjcYoBcZrPW4dwprwaY';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// --- CURRENT YEAR IN FOOTER ---
document.getElementById('year').textContent = new Date().getFullYear();

// --- NAVBAR SCROLL EFFECT ---
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// --- MOBILE HAMBURGER MENU ---
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

// --- SCROLL REVEAL ANIMATION ---
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// --- SMOOTH SCROLL FOR ANCHOR LINKS ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// --- CONTACT FORM SUBMISSION ---
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const btnText = document.getElementById('btn-text');
const btnLoading = document.getElementById('btn-loading');
const successMsg = document.getElementById('form-success');
const errorMsg = document.getElementById('form-error');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  btnText.style.display = 'none';
  btnLoading.style.display = 'inline';
  submitBtn.disabled = true;
  successMsg.style.display = 'none';
  errorMsg.style.display = 'none';

  const data = {
    name: form.name.value.trim(),
    business_name: form.business_name.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    industry: form.industry.value,
    challenge: form.challenge.value.trim(),
    submitted_at: new Date().toISOString()
  };

  try {
    const { error } = await supabase.from('contacts').insert([data]);

    if (error) throw error;

    form.reset();
    successMsg.style.display = 'block';
  } catch (err) {
    console.error('Form submission error:', err);
    errorMsg.style.display = 'block';
  } finally {
    btnText.style.display = 'inline';
    btnLoading.style.display = 'none';
    submitBtn.disabled = false;
  }
});
