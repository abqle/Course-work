const particlesLayer = document.querySelector(".particles");

for (let i = 0; i < 40; i++) {
    const p = document.createElement('b')
    p.className = "particle";
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = 5 + Math.random() * 15 + 's';
    p.style.transform = `scale(${.5 + Math.random() * 1.5})`;
    p.style.animationDelay = (-Math.random()*18) + 's';
    p.style.opacity = (.15 + Math.random() * .5);
    particlesLayer.appendChild(p);
}