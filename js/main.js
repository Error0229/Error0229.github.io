/**
 * Yi-Ting Lin Portfolio - Main JavaScript
 * Blueprint/Schematic Aesthetic
 */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ==========================================================================
  // Cycling Typing Animation with Delete Effect (Hero + Browser Tab)
  // ==========================================================================
  const typingText = document.querySelector('.typing-text');
  const namesToCycle = ['Error0229', 'Cato Lin', 'Yi-Ting Lin'];
  const titleSuffix = ' | me';
  let nameIndex = 0;
  let charIndex = namesToCycle[0].length; // The page ships with this name shown
  let isDeleting = false;
  const typeSpeed = 100;
  const deleteSpeed = 60;
  const pauseBeforeDelete = 2000;
  const pauseBeforeType = 500;

  function typeAnimation() {
    // Hold still on the full name, and pick up again if the setting changes.
    if (reducedMotion.matches) {
      const name = namesToCycle[namesToCycle.length - 1];
      typingText.textContent = name;
      document.title = name + titleSuffix;
      nameIndex = namesToCycle.length - 1;
      charIndex = name.length;
      isDeleting = false;
      reducedMotion.addEventListener('change', typeAnimation, { once: true });
      return;
    }

    const currentName = namesToCycle[nameIndex];

    if (!isDeleting) {
      // Typing characters
      if (charIndex < currentName.length) {
        const displayText = currentName.substring(0, charIndex + 1);
        typingText.textContent = displayText;
        document.title = displayText + titleSuffix;
        charIndex++;
        setTimeout(typeAnimation, typeSpeed + Math.random() * 50);
      } else {
        // Finished typing, pause then start deleting
        setTimeout(() => {
          isDeleting = true;
          typeAnimation();
        }, pauseBeforeDelete);
      }
    } else {
      // Deleting characters
      if (charIndex > 0) {
        const displayText = currentName.substring(0, charIndex - 1);
        typingText.textContent = displayText;
        document.title = (displayText || '_') + titleSuffix;
        charIndex--;
        setTimeout(typeAnimation, deleteSpeed + Math.random() * 30);
      } else {
        // Finished deleting, move to next name
        isDeleting = false;
        nameIndex = (nameIndex + 1) % namesToCycle.length;
        setTimeout(typeAnimation, pauseBeforeType);
      }
    }
  }

  typeAnimation();

  // Items rise into place one after another.
  function enterInTurn(items, step) {
    if (reducedMotion.matches) return;
    items.forEach((item, index) => item.animate(
      [{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }],
      { duration: 280, delay: Math.min(index, 9) * step, easing: 'ease-out', fill: 'backwards' }
    ));
  }

  // ==========================================================================
  // Projects (from js/projects.js)
  // ==========================================================================
  // What I typed is set in handwriting, what AI typed in code type.
  const madeNames = {
    hand: '<span class="by-hand">Hand-coded</span>',
    assisted: 'AI-<span class="by-hand">assisted</span>',
    built: 'AI-built'
  };

  const escapeHtml = text => text.replace(/[&<>"]/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const madeLabel = p => `<span class="made">${madeNames[p.made]}</span>`;
  const coverImage = (p, attributes) =>
    `<img class="cover" src="images/projects/${p.cover}.webp" width="1200" height="675" ${attributes}>`;
  const openButton = p =>
    `<button type="button" class="project-open" aria-haspopup="dialog" data-project="${p.id}">${escapeHtml(p.name)}</button>`;
  const sourceLink = p =>
    `<a class="source-link" href="${p.source}" target="_blank" rel="noopener">Source<span class="visually-hidden"> of ${escapeHtml(p.name)}</span> ↗</a>`;

  const cardHtml = p => `
    <article class="project project-card" data-id="${p.id}" data-category="${p.category}">
      ${coverImage(p, 'alt="" loading="lazy" decoding="async"')}
      <div class="card-body">
        <div class="card-head">
          <h3 class="project-title">${openButton(p)}</h3>
          <span class="project-year"><span class="category-dot" aria-hidden="true"></span>${p.year}</span>
        </div>
        <p class="project-summary">${escapeHtml(p.summary)}</p>
        <div class="card-foot">${madeLabel(p)}${sourceLink(p)}</div>
      </div>
    </article>`;

  const dialogHtml = p => `
    <div class="dialog-panel">
      <form method="dialog">
        <button class="dialog-close" aria-label="Close">×</button>
      </form>
      ${coverImage(p, `alt="${escapeHtml(p.alt)}"`)}
      <div class="dialog-body">
        <div class="project-meta"><span class="project-year">${p.year}</span>${madeLabel(p)}</div>
        <h2 class="dialog-title" id="dialog-title">${escapeHtml(p.name)}</h2>
        <p class="dialog-about">${escapeHtml(p.about)}</p>
        <dl class="facts">
          ${p.facts.map(([label, value]) =>
            `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}
        </dl>
        <div class="dialog-links">
          ${p.live ? `<a class="btn btn--primary" href="${p.live}" target="_blank" rel="noopener">${p.liveLabel || 'Open site'} ↗</a>` : ''}
          <a class="btn btn--secondary" href="${p.source}" target="_blank" rel="noopener">Source code ↗</a>
        </div>
      </div>
    </div>`;

  const projects = window.PROJECTS;
  const browser = document.getElementById('project-browser');
  const dialog = document.getElementById('project-dialog');

  const grid = document.getElementById('projects-grid');
  grid.innerHTML = projects.map(cardHtml).join('');
  browser.hidden = false;

  // --- Category filter ---
  const filterTabs = document.getElementById('filter-tabs');
  const cards = [...grid.children];

  filterTabs.addEventListener('click', e => {
    const tab = e.target.closest('.filter-tab');
    if (!tab || tab.getAttribute('aria-pressed') === 'true') return;

    const filter = tab.dataset.filter;
    filterTabs.querySelectorAll('.filter-tab').forEach(other =>
      other.setAttribute('aria-pressed', other === tab));
    // Only the full list opens with the wide first card.
    grid.classList.toggle('is-filtered', filter !== 'all');

    cards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
      // Filtering takes over from the scroll reveal.
      if (revealObserver) revealObserver.unobserve(card);
      card.classList.remove('reveal', 'is-visible');
    });

    const shown = cards.filter(card => !card.hidden);
    document.getElementById('filter-status').textContent =
      `${shown.length} projects shown`;
    enterInTurn(shown, 40);
  });

  // --- Details ---
  browser.addEventListener('click', e => {
    const button = e.target.closest('.project-open');
    if (!button) return;
    dialog.innerHTML = dialogHtml(projects.find(p => p.id === button.dataset.project));
    dialog.showModal();
    dialog.scrollTop = 0;
  });

  // The panel fills the dialog, so a press on the dialog itself is the backdrop.
  dialog.addEventListener('mousedown', e => {
    if (e.target === dialog) dialog.close();
  });

  // ==========================================================================
  // Scroll Reveal
  // ==========================================================================
  let revealObserver = null;

  if (!reducedMotion.matches && 'IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries
        .filter(entry => entry.isIntersecting)
        .forEach((entry, index) => {
          // Items that arrive together follow one another in.
          entry.target.style.setProperty('--reveal-delay', `${Math.min(index, 6) * 60}ms`);
          entry.target.classList.add('is-visible');
          enterInTurn(entry.target.querySelectorAll('.chip, .cert-item'), 50);
          observer.unobserve(entry.target);
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(
      '.section-header, .experience-card, .education-record, .skills-group, .network-container, .project-card'
    ).forEach(el => {
      el.classList.add('reveal');
      el.addEventListener('transitionend', e => {
        if (e.target === el && e.propertyName === 'opacity') {
          el.classList.remove('reveal', 'is-visible');
        }
      });
      revealObserver.observe(el);
    });
  }

  // ==========================================================================
  // Grid Background Mouse Interaction (Subtle)
  // ==========================================================================
  const gridBg = document.querySelector('.grid-bg');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const canFollowPointer = () => finePointer.matches && !reducedMotion.matches;

  document.addEventListener('mousemove', (e) => {
    if (!canFollowPointer()) {
      gridBg.style.transform = '';
      return;
    }

    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    // Subtle parallax effect on grid
    gridBg.style.transform = `translate(${x * 10 - 5}px, ${y * 10 - 5}px)`;
  });

  // Settle at once if reduced motion is switched on.
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) gridBg.style.transform = '';
  });

  // ==========================================================================
  // Card Tilt (Subtle)
  // ==========================================================================
  const maxTilt = 3; // degrees, at the edge of a card

  grid.addEventListener('mousemove', e => {
    const card = e.target.closest('.project-card');
    if (!card || !canFollowPointer()) return;
    const box = card.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width * 2 - 1;
    const y = (e.clientY - box.top) / box.height * 2 - 1;
    card.style.setProperty('--tilt-x', `${(y * maxTilt).toFixed(2)}deg`);
    card.style.setProperty('--tilt-y', `${(-x * maxTilt).toFixed(2)}deg`);
  });

  // ==========================================================================
  // Console Easter Egg
  // ==========================================================================
  console.log(`
  ╔═══════════════════════════════════════════╗
  ║                                           ║
  ║   > SYSTEM INITIALIZED                    ║
  ║   > USER: Yi-Ting Lin                     ║
  ║   > STATUS: Online                        ║
  ║                                           ║
  ║   Looking for the source?                 ║
  ║   github.com/Error0229/Error0229.github.io║
  ║                                           ║
  ╚═══════════════════════════════════════════╝
  `);

})();
