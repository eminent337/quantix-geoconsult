document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Topbar search toggle
  const searchBtn = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchForm = document.getElementById('siteSearchForm');
  const searchInput = document.getElementById('siteSearchInput');
  if (searchBtn && searchOverlay) {
    searchBtn.addEventListener('click', e => {
      e.preventDefault();
      const isOpen = searchOverlay.classList.toggle('open');
      if (isOpen && searchInput) searchInput.focus();
    });
  }
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', e => {
      e.preventDefault();
      const q = searchInput.value.trim().toLowerCase();
      if (!q) return;
      const cards = [...document.querySelectorAll('.solution-row')];
      const match = cards.find(c => c.innerText.toLowerCase().includes(q));
      if (match) {
        match.scrollIntoView({ behavior: 'smooth', block: 'center' });
        searchOverlay.classList.remove('open');
      }
    });
  }

  // Consultation form submission
  const form = document.getElementById('consultForm');
  const status = document.getElementById('formStatus');
  if (form && status) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.querySelector('#fullName').value.trim();
      status.textContent = `Thank you, ${name || 'there'}. Your consultation request has been received by QUANTIX Geoconsult.`;
      status.classList.add('show');
      form.reset();
    });
  }
});
