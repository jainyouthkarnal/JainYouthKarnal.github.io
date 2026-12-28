// Falling flower petals
for (let i = 0; i < 16; i++) {
  const p = document.createElement('span');
  p.className = 'petal';
  p.setAttribute('aria-hidden', 'true');
  p.style.left = Math.random() * 95 + 'vw';
  p.style.animationDuration = 9 + Math.random() * 9 + 's';
  p.style.animationDelay = -Math.random() * 18 + 's';
  document.body.appendChild(p);
}
