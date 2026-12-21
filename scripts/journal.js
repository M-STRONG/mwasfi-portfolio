const journalFilters = [...document.querySelectorAll('.journal-filter')];
let selectedJournalFilter = journalFilters.find((button) => button.classList.contains('is-active'))?.dataset.filter || 'all';

function applyJournalFilter(filter) {
  document.querySelectorAll('.journal-card').forEach((card) => {
    const tags = (card.dataset.tags || '').split(/\s+/).filter(Boolean);
    const matches = filter === 'all'
      || card.dataset.kind === filter
      || tags.includes(filter);
    card.hidden = !matches;
  });
}

journalFilters.forEach((button) => {
  button.type = 'button';
  button.setAttribute('aria-pressed', String(button.dataset.filter === selectedJournalFilter));
});

document.addEventListener('click', (event) => {
  const button = event.target.closest('.journal-filter');
  if (!button) return;

  selectedJournalFilter = button.dataset.filter || 'all';
  journalFilters.forEach((filter) => {
    const isActive = filter === button;
    filter.classList.toggle('is-active', isActive);
    filter.setAttribute('aria-pressed', String(isActive));
  });

  applyJournalFilter(selectedJournalFilter);
});

async function loadJournalPosts() {
  const grid = document.querySelector('.journal-grid');
  if (!grid) return;

  try {
    const response = await fetch('content/journal-posts.json', { cache: 'no-cache' });
    if (!response.ok) return;

    const posts = await response.json();
    const language = document.documentElement.lang.toLowerCase().startsWith('ar') ? 'ar' : 'en';
    const readLabel = language === 'ar' ? 'اقرأ المقال ←' : 'Read article ↗';
    const defaultCategory = language === 'ar' ? 'مقال' : 'ARTICLE';

    posts.filter((post) => post.lang === language).forEach((post) => {
      const card = document.createElement('a');
      card.className = 'journal-card';
      card.dataset.kind = 'article';
      card.dataset.tags = post.tags || '';
      card.href = post.path;

      const image = document.createElement('div');
      image.className = 'journal-image';
      if (post.image) {
        const img = document.createElement('img');
        img.src = post.image;
        img.alt = post.title;
        image.append(img);
      } else {
        image.classList.add('article-cover');
        const coverLabel = document.createElement('span');
        coverLabel.textContent = post.category || defaultCategory;
        const coverTitle = document.createElement('b');
        coverTitle.textContent = post.title;
        image.append(coverLabel, coverTitle);
      }

      const body = document.createElement('div');
      body.className = 'journal-card-body';
      const category = document.createElement('small');
      category.textContent = `${defaultCategory} · ${post.category || (language === 'ar' ? 'ملاحظات عملية' : 'FIELD NOTES')}`;
      const title = document.createElement('h2');
      title.textContent = post.title;
      const summary = document.createElement('p');
      summary.textContent = post.summary;
      const linkText = document.createElement('b');
      linkText.textContent = readLabel;
      body.append(category, title, summary, linkText);
      card.append(image, body);
      grid.append(card);
    });

    applyJournalFilter(selectedJournalFilter);
  } catch {
    // Direct file previews may not allow fetching the post manifest.
  }
}

applyJournalFilter(selectedJournalFilter);
loadJournalPosts();
