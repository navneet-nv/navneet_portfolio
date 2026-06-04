// GitHub contribution graph generator
const cells = document.getElementById('gh-cells');
if (cells) {
  const levels = [0,0,0,1,1,2,2,3,4,2,1,0,0,1,2,3,3,2,1,0,0,0,1,1,2,3,4,3,2,1,0,0,1,2,2,1,0,0,0,1,3,3,2,1,0,1,2,3,4,4,3,2,1,0,0,0,1,1,2,2,3,2,1,0,1,2,3,3,2,1,0,0,1,1,0,0,1,2,3,4,3,2,1,0,0,1,2,2,1,0,0,1,2,3,3,2,1,0,0,0,1,1,2,3,4,3,2,1,0,0,1,2,2,1,0,0,0,0,1,2,3,2,1,0,0,1,2,3,4,3,2,1,0,0,0,1,1,2,2,1,0,0,0,1,2,3,3,2,1,0,0,1,2,1,0,0,0,1,2,3,3,2,1,0];
  levels.forEach(l => {
    const d = document.createElement('div');
    d.className = 'gh-cell' + (l > 0 ? ' l' + l : '');
    cells.appendChild(d);
  });
}

// Smooth active nav highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--text)' : '';
  });
});

// Fade-in on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .ach-card, .blog-card, .skill-group, .exp-item, .tl-item, .dsa-stat-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.25s, box-shadow 0.25s';
  observer.observe(el);
});
