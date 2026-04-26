AOS.init({
  duration: 1200,
  once: true,
  easing: 'ease-out-back',
  offset: 100
});

// Additional animation for elements on scroll
document.addEventListener('DOMContentLoaded', function() {
  const ctaButton = document.querySelector('.cta button');
  
  if (ctaButton) {
    ctaButton.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px) scale(1.05)';
    });
    
    ctaButton.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  }
});
