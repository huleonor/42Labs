function triggerApproval() {
  document.getElementById('approval-overlay').classList.add('show');
  spawnConfetti();
  document.addEventListener('keydown', escHandler);
}

function escHandler(e) {
  if (e.key === 'Escape') closeApproval();
}

function closeApproval() {
  document.getElementById('approval-overlay').classList.remove('show');
  document.querySelectorAll('.confetti-piece').forEach(el => el.remove());
  document.removeEventListener('keydown', escHandler);
}

function spawnConfetti() {
  const colors = ['#BFC3CD', '#CED0EE', '#C4D5EF', '#E0F5FB', '#888888', '#AAAEB6'];

  for (let i = 0; i < 90; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = (Math.random() * 100) + 'vw';
      el.style.top = '-12px';
      el.style.background = colors[Math.floor(Math.random() * colors.length)];

      const size = Math.random() * 9 + 5;
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';

      const dur = Math.random() * 1.8 + 1.8;
      el.style.animationDuration = dur + 's';

      document.body.appendChild(el);

      setTimeout(() => el.remove(), dur * 1000 + 200);
    }, Math.random() * 700);
  }
}

function initHamburgerMenu() {
  const nav = document.querySelector('nav');
  const toggle = document.getElementById('nav-toggle');
  const links = document.querySelectorAll('.nav-links a');

  if (!nav || !toggle) return;

  const closeMenu = () => {
    nav.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = nav.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });
}

document.addEventListener('DOMContentLoaded', initHamburgerMenu);
