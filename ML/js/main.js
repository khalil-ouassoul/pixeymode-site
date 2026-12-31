(() => {
  const menu = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const closeMenu = () => {
    if (!menu || !nav) return;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    menu.textContent = '☰';
  };
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menu.textContent = open ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  }
  const articles = [...document.querySelectorAll('.article')];
  const empty = document.getElementById('noResults');
  const applySearch = query => {
    const q = query.trim().toLowerCase();
    let visible = 0;
    articles.forEach(card => {
      const haystack = `${card.dataset.category || ''} ${card.textContent}`.toLowerCase();
      const show = !q || haystack.includes(q);
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (empty) empty.hidden = visible > 0;
  };
  const dialog = document.getElementById('searchDialog');
  const input = document.getElementById('searchInput');
  const toggle = document.getElementById('searchToggle');
  const go = document.getElementById('searchGo');
  if (dialog && input && toggle) {
    toggle.addEventListener('click', () => { dialog.showModal(); input.focus(); });
    input.addEventListener('input', () => applySearch(input.value));
  }
  if (go && input) go.addEventListener('click', () => {
    applySearch(input.value);
    document.getElementById('guides')?.scrollIntoView({ behavior: 'smooth' });
  });
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
