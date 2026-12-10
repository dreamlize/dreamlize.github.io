const faders = document.querySelectorAll('.fade-in');

if ('IntersectionObserver' in window) {
  const appearOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('appear');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });

  faders.forEach(fader => appearOnScroll.observe(fader));
} else {
  // 구형 브라우저: 바로 표시
  faders.forEach(fader => fader.classList.add('appear'));
}
