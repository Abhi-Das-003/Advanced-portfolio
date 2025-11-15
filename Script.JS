// Fade-in Title Animation on Scroll
document.addEventListener('DOMContentLoaded', function() {
  const titles = document.querySelectorAll('.section-title');

  function fadeInOnScroll() {
    titles.forEach(function(title) {
      const rect = title.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        title.style.opacity = 1;
        title.style.transform = 'translateY(0)';
      }
    });
  }

  // Initial state - hidden
  titles.forEach(function(title) {
    title.style.opacity = 0;
    title.style.transform = 'translateY(40px)';
    title.style.transition = 'all 0.7s cubic-bezier(.25,.8,.25,1)';
  });

  window.addEventListener('scroll', fadeInOnScroll);
  fadeInOnScroll();
});

// Parallax effect for all parallax sections
window.addEventListener('scroll', function() {
  document.querySelectorAll('.parallax-section').forEach(function(section) {
    let offset = window.pageYOffset;
    section.style.backgroundPositionY = (offset * 0.6) + 'px';
  });
});
