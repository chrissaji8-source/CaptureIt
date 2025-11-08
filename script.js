// Smooth Page Transition
document.addEventListener("DOMContentLoaded", () => {
  document.body.style.opacity = 0;
  setTimeout(() => (document.body.style.opacity = 1), 100);

  document.querySelectorAll("a[href]").forEach(link => {
    link.addEventListener("click", e => {
      if (link.host === location.host) {
        e.preventDefault();
        document.body.style.opacity = 0;
        setTimeout(() => {
          window.location.href = link.href;
        }, 600);
      }
    });
  });
});

// Reactive particle background
const canvas = document.getElementById('bg');
if (canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  let particles = [];
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// Background music
window.addEventListener('load', () => {
  const audio = new Audio('assets/bg.mp3');
  audio.loop = true;
  audio.volume = 0.3;
  audio.play().catch(err => console.log('Autoplay blocked', err));
});
