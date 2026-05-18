const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav');

// Create fullscreen menu overlay
const overlay = document.createElement('div');
overlay.classList.add('menu-overlay');
overlay.innerHTML = `
  <div class="menu-overlay-content">
    <span class="close-menu">✕</span>
    <nav class="overlay-nav">
      <a href="#hero">Home</a>
      <a href="#about">About</a>
      <a href="#menu">Menu</a>
      <a href="#gallery">Gallery</a>
      <a href="#contact">Contact</a>
    </nav>
  </div>
`;
document.body.appendChild(overlay);

// Open menu
hamburger.addEventListener('click', () => {
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
});

// Close menu
overlay.querySelector('.close-menu').addEventListener('click', () => {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
});

// Close on link click
overlay.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  });
});
// ACCORDION MENU
const menuTabs = document.querySelectorAll('.menu-tab');

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const dropdown = tab.nextElementSibling;
    const isOpen = dropdown.classList.contains('open');

    // Close all
    document.querySelectorAll('.menu-dropdown').forEach(d => d.classList.remove('open'));
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));

    // Open clicked one if it was closed
    if (!isOpen) {
      dropdown.classList.add('open');
      tab.classList.add('active');
    }
  });
});