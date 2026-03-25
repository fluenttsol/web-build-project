// main.js — category filter, modal detail view, keyboard nav, URL hash

const grid = document.getElementById('project-grid');
const indexStrip = document.getElementById('index-strip');
const modal = document.getElementById('modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalImage = document.getElementById('modal-image');
const modalId = document.getElementById('modal-id');
const modalTitle = document.getElementById('modal-title');
const modalCategory = document.getElementById('modal-category');
const modalYear = document.getElementById('modal-year');
const modalDescription = document.getElementById('modal-description');
const modalCredits = document.getElementById('modal-credits');
const modalImageCounter = document.getElementById('modal-image-counter');
const modalPrev = document.getElementById('modal-prev');
const modalNext = document.getElementById('modal-next');
const modalPrevProject = document.getElementById('modal-prev-project');
const modalNextProject = document.getElementById('modal-next-project');
const filterBtns = document.querySelectorAll('.filter-btn');
const navToggle = document.querySelector('.nav-toggle');
const filterNav = document.querySelector('.filter-nav');

let projects = [];
let currentFilter = 'all';
let currentProjectIndex = 0;
let currentImageIndex = 0;

// ─── Render Cards ─────────────────────────────────────────────────────────────

function renderCards(data) {
  grid.innerHTML = '';
  data.forEach((project, i) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.setAttribute('role', 'listitem');
    card.dataset.id = project.id;
    card.dataset.category = project.category;
    card.dataset.index = i;

    const coverSrc = project.images?.[0] ? `images/${project.images[0]}` : '';

    card.innerHTML = `
      <span class="card-num" aria-hidden="true">${project.id}</span>
      <div class="card-image-wrap">
        <img src="${coverSrc}" alt="${project.title}" loading="lazy" onerror="this.style.display='none'">
        <div class="card-meta">
          <span class="card-id">${project.id}</span>
          <span class="card-title">${project.title}</span>
          <span class="card-year">${project.year}</span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openModal(i));
    grid.appendChild(card);
  });
}

// ─── Render Index Strip ───────────────────────────────────────────────────────

function renderIndexStrip(data) {
  indexStrip.innerHTML = '';
  data.forEach((project, i) => {
    const btn = document.createElement('button');
    btn.className = 'index-num';
    btn.textContent = project.id;
    btn.dataset.index = i;
    btn.dataset.category = project.category;
    btn.setAttribute('aria-label', `Go to project ${project.id}`);
    btn.addEventListener('click', () => scrollToCard(i));
    indexStrip.appendChild(btn);
  });
}

function scrollToCard(index) {
  const card = grid.querySelector(`[data-index="${index}"]`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    setActiveIndexNum(index);
  }
}

function setActiveIndexNum(index) {
  indexStrip.querySelectorAll('.index-num').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.index) === index);
  });
}

// ─── Filter ───────────────────────────────────────────────────────────────────

function applyFilter(filter) {
  currentFilter = filter;
  grid.querySelectorAll('.project-card').forEach(card => {
    const match = filter === 'all' || card.dataset.category === filter;
    card.setAttribute('aria-hidden', String(!match));
  });
  indexStrip.querySelectorAll('.index-num').forEach(btn => {
    const match = filter === 'all' || btn.dataset.category === filter;
    btn.setAttribute('aria-hidden', String(!match));
  });
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    applyFilter(btn.dataset.filter);
    filterNav.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

navToggle?.addEventListener('click', () => {
  const open = filterNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// ─── Modal ────────────────────────────────────────────────────────────────────

function openModal(projectIndex) {
  currentProjectIndex = projectIndex;
  currentImageIndex = 0;
  populateModal();
  modal.classList.add('visible');
  requestAnimationFrame(() => {
    modal.classList.add('active');
    modalOverlay.classList.add('active');
  });
  document.body.style.overflow = 'hidden';
  updateHash();
  modalClose.focus();
}

function closeModal() {
  modal.classList.remove('active');
  modalOverlay.classList.remove('active');
  modal.addEventListener('transitionend', () => {
    modal.classList.remove('visible');
  }, { once: true });
  document.body.style.overflow = '';
  history.replaceState(null, '', location.pathname + location.search);
}

function filteredProjects() {
  return currentFilter === 'all'
    ? projects
    : projects.filter(p => p.category === currentFilter);
}

function populateModal() {
  const project = projects[currentProjectIndex];
  if (!project) return;

  const images = project.images || [];
  const src = images[currentImageIndex] ? `images/${images[currentImageIndex]}` : '';

  modalImage.src = src;
  modalImage.alt = project.title;
  modalId.textContent = project.id;
  modalTitle.textContent = project.title;
  modalCategory.textContent = project.category;
  modalYear.textContent = project.year;
  modalDescription.textContent = project.description || '';
  modalCredits.textContent = project.credits || '';

  if (images.length > 1) {
    modalImageCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
    modalImageCounter.style.display = '';
  } else {
    modalImageCounter.style.display = 'none';
  }

  modalPrev.disabled = currentImageIndex === 0;
  modalNext.disabled = currentImageIndex >= images.length - 1;

  // Respect active filter when determining prev/next project availability
  const fp = filteredProjects();
  const fi = fp.findIndex(p => p === project);
  modalPrevProject.disabled = fi <= 0;
  modalNextProject.disabled = fi >= fp.length - 1;
}

function updateHash() {
  const project = projects[currentProjectIndex];
  if (project) history.replaceState(null, '', `#${project.id}`);
}

function navigateImage(delta) {
  const images = projects[currentProjectIndex]?.images || [];
  const next = currentImageIndex + delta;
  if (next < 0 || next >= images.length) return;
  currentImageIndex = next;
  modalImage.style.opacity = '0';
  setTimeout(() => {
    populateModal();
    modalImage.style.opacity = '';
  }, 150);
}

function navigateProject(delta) {
  const fp = filteredProjects();
  const fi = fp.findIndex(p => p === projects[currentProjectIndex]);
  const nextFi = fi + delta;
  if (nextFi < 0 || nextFi >= fp.length) return;
  currentProjectIndex = projects.indexOf(fp[nextFi]);
  currentImageIndex = 0;
  populateModal();
  updateHash();
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);
modalPrev.addEventListener('click', () => navigateImage(-1));
modalNext.addEventListener('click', () => navigateImage(1));
modalPrevProject.addEventListener('click', () => navigateProject(-1));
modalNextProject.addEventListener('click', () => navigateProject(1));

// ─── Keyboard Navigation ──────────────────────────────────────────────────────

document.addEventListener('keydown', e => {
  if (!modal.classList.contains('active')) return;
  switch (e.key) {
    case 'Escape':   closeModal();          break;
    case 'ArrowLeft':  e.preventDefault(); navigateImage(-1);   break;
    case 'ArrowRight': e.preventDefault(); navigateImage(1);    break;
    case 'ArrowUp':    e.preventDefault(); navigateProject(-1); break;
    case 'ArrowDown':  e.preventDefault(); navigateProject(1);  break;
  }
});

// ─── Hash Routing ─────────────────────────────────────────────────────────────

function openFromHash() {
  const hash = location.hash.slice(1);
  if (!hash) return;
  const index = projects.findIndex(p => p.id === hash);
  if (index !== -1) openModal(index);
}

window.addEventListener('popstate', () => {
  if (!location.hash && modal.classList.contains('active')) closeModal();
  else if (location.hash) openFromHash();
});

// ─── Init ─────────────────────────────────────────────────────────────────────

async function init() {
  try {
    const res = await fetch('projects.json');
    if (!res.ok) throw new Error(`Failed to load projects.json: ${res.status}`);
    projects = await res.json();
    renderCards(projects);
    renderIndexStrip(projects);
    applyFilter('all');
    openFromHash();
  } catch (err) {
    console.error(err);
    grid.innerHTML = '<p style="padding: 2rem; color: #999;">Could not load projects.</p>';
  }
}

init();
