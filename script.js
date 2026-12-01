// ============================================================
// COSMOS ∞ ULTIMATE EDITION
// ============================================================

// ==================== BOOT SEQUENCE ====================
const boot = document.getElementById('boot');
const bootBar = document.getElementById('bootBar');
const bootPct = document.getElementById('bootPct');
const bootSector = document.getElementById('bootSector');
const bootStatus = document.getElementById('bootStatus');
const bootCanvas = document.getElementById('bootCanvas');
const bootCtx = bootCanvas.getContext('2d');

bootCanvas.width = window.innerWidth;
bootCanvas.height = window.innerHeight;

let bootParticles = [];
for (let i = 0; i < 200; i++) {
    bootParticles.push({
        x: Math.random() * bootCanvas.width,
        y: Math.random() * bootCanvas.height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        size: Math.random() * 2 + 0.5,
        hue: Math.random() * 60 + 240,
        life: Math.random()
    });
}

let bootT = 0;
function drawBoot() {
    bootCtx.fillStyle = 'rgba(3, 3, 8, 0.15)';
    bootCtx.fillRect(0, 0, bootCanvas.width, bootCanvas.height);
    
    bootParticles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.005;
        if (p.life <= 0) {
            p.x = Math.random() * bootCanvas.width;
            p.y = Math.random() * bootCanvas.height;
            p.life = 1;
        }
        if (p.x < 0) p.x = bootCanvas.width;
        if (p.x > bootCanvas.width) p.x = 0;
        if (p.y < 0) p.y = bootCanvas.height;
        if (p.y > bootCanvas.height) p.y = 0;
        
        bootCtx.beginPath();
        bootCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        bootCtx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.life})`;
        bootCtx.shadowBlur = 10;
        bootCtx.shadowColor = `hsl(${p.hue}, 80%, 70%)`;
        bootCtx.fill();
    });
    
    // Ripple
    bootT += 0.02;
    bootCtx.strokeStyle = `rgba(108, 92, 231, ${Math.sin(bootT) * 0.3 + 0.3})`;
    bootCtx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
        const r = (bootT * 100 + i * 100) % 600;
        bootCtx.beginPath();
        bootCtx.arc(bootCanvas.width / 2, bootCanvas.height / 2, r, 0, Math.PI * 2);
        bootCtx.stroke();
    }
    
    if (!boot.classList.contains('done')) requestAnimationFrame(drawBoot);
}
drawBoot();

const sectors = ['A1', 'B2', 'C3', 'D4', 'E5', 'F6', 'G7', 'H8'];
const statuses = ['BOOT', 'INIT', 'LOAD', 'SYNC', 'DONE'];
let bootProgress = 0;
let bootPhase = 0;

function runBoot() {
    bootProgress += Math.random() * 5 + 1;
    if (bootProgress > 100) bootProgress = 100;
    
    bootBar.style.width = bootProgress + '%';
    bootPct.textContent = Math.floor(bootProgress);
    
    bootPhase = Math.floor(bootProgress / 20);
    bootSector.textContent = sectors[Math.min(bootPhase, sectors.length - 1)];
    bootStatus.textContent = statuses[Math.min(bootPhase, statuses.length - 1)];
    
    if (bootProgress >= 100) {
        setTimeout(() => {
            boot.classList.add('done');
            initAfterBoot();
        }, 600);
    } else {
        setTimeout(runBoot, Math.random() * 150 + 50);
    }
}

setTimeout(runBoot, 500);

// ==================== CURSOR SYSTEM ====================
const cursorSystem = document.getElementById('cursorSystem');
const dotCore = document.querySelector('.cursor-dot-core');
const ring1 = document.querySelector('.cursor-ring-1');
const ring2 = document.querySelector('.cursor-ring-2');
const cursorGlow = document.getElementById('cursorGlow');
const cursorParticlesEl = document.getElementById('cursorParticles');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let dotX = mouseX, dotY = mouseY;
let r1X = mouseX, r1Y = mouseY;
let r2X = mouseX, r2Y = mouseY;
let glowX = mouseX, glowY = mouseY;
let lastCursorParticle = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Cursor particles
    const now = Date.now();
    if (now - lastCursorParticle > 30) {
        lastCursorParticle = now;
        const p = document.createElement('div');
        p.className = 'cursor-particle';
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 20;
        p.style.cssText = `
            left: ${mouseX}px;
            top: ${mouseY}px;
            background: ${['#fff', '#a29bfe', '#fd79a8', '#00cec9'][Math.floor(Math.random()*4)]};
            box-shadow: 0 0 10px currentColor;
            --tx: ${Math.cos(angle) * dist}px;
            --ty: ${Math.sin(angle) * dist}px;
        `;
        cursorParticlesEl.appendChild(p);
        setTimeout(() => p.remove(), 800);
    }
});

document.addEventListener('mousedown', () => cursorSystem.classList.add('click'));
document.addEventListener('mouseup', () => cursorSystem.classList.remove('click'));

function animateCursor() {
    dotX += (mouseX - dotX) * 0.95;
    dotY += (mouseY - dotY) * 0.95;
    r1X += (mouseX - r1X) * 0.2;
    r1Y += (mouseY - r1Y) * 0.2;
    r2X += (mouseX - r2X) * 0.12;
    r2Y += (mouseY - r2Y) * 0.12;
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    
    dotCore.style.left = dotX + 'px';
    dotCore.style.top = dotY + 'px';
    ring1.style.left = r1X + 'px';
    ring1.style.top = r1Y + 'px';
    ring2.style.left = r2X + 'px';
    ring2.style.top = r2Y + 'px';
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover detection
const hoverSelector = 'a, button, .planet-tile, .fact-box, .galaxy-visual, .spec, .tile-content';
document.querySelectorAll(hoverSelector).forEach(el => {
    el.addEventListener('mouseenter', () => cursorSystem.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorSystem.classList.remove('hover'));
});

// ==================== STARS CANVAS ====================
const starsCanvas = document.getElementById('starsCanvas');
const starsCtx = starsCanvas.getContext('2d');

function resizeStars() {
    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;
}
resizeStars();
window.addEventListener('resize', resizeStars);

let stars = [];
let shootingStars = [];
let mouseOffsetX = 0, mouseOffsetY = 0;

class Star {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * starsCanvas.width;
        this.y = Math.random() * starsCanvas.height;
        this.size = Math.random() * 2.2 + 0.2;
        this.color = ['#fff', '#a29bfe', '#fd79a8', '#74b9ff', '#ffeaa7'][Math.floor(Math.random()*5)];
        this.parallax = Math.random() * 0.6 + 0.1;
        this.phase = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.02 + 0.005;
    }
    draw(time) {
        const x = this.x + mouseOffsetX * this.parallax;
        const y = this.y + mouseOffsetY * this.parallax;
        const opacity = 0.3 + Math.sin(time * this.speed + this.phase) * 0.5;
        const size = this.size * (0.8 + Math.sin(time * this.speed * 2 + this.phase) * 0.3);
        
        starsCtx.beginPath();
        starsCtx.arc(x, y, size, 0, Math.PI * 2);
        starsCtx.fillStyle = this.color;
        starsCtx.globalAlpha = Math.max(0.1, opacity);
        starsCtx.shadowBlur = size * 6;
        starsCtx.shadowColor = this.color;
        starsCtx.fill();
        starsCtx.shadowBlur = 0;
        starsCtx.globalAlpha = 1;
    }
}

function initStars() {
    stars = [];
    const count = Math.floor((starsCanvas.width * starsCanvas.height) / 1800);
    for (let i = 0; i < count; i++) stars.push(new Star());
}
initStars();
window.addEventListener('resize', initStars);

class ShootingStar {
    constructor() {
        this.x = Math.random() * starsCanvas.width;
        this.y = Math.random() * starsCanvas.height * 0.5;
        this.length = Math.random() * 180 + 100;
        this.speed = Math.random() * 15 + 10;
        this.angle = Math.PI / 4 + (Math.random() - 0.5) * 0.4;
        this.opacity = 1;
        this.active = true;
        this.color = ['#fff', '#a29bfe', '#fd79a8', '#00cec9'][Math.floor(Math.random()*4)];
        this.width = Math.random() * 2 + 1;
    }
    update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.opacity -= 0.008;
        if (this.opacity <= 0 || this.x > starsCanvas.width || this.y > starsCanvas.height) this.active = false;
    }
    draw() {
        const gradient = starsCtx.createLinearGradient(
            this.x, this.y,
            this.x - Math.cos(this.angle) * this.length,
            this.y - Math.sin(this.angle) * this.length
        );
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(1, 'transparent');
        
        starsCtx.beginPath();
        starsCtx.strokeStyle = gradient;
        starsCtx.lineWidth = this.width;
        starsCtx.shadowBlur = 15;
        starsCtx.shadowColor = this.color;
        starsCtx.globalAlpha = this.opacity;
        starsCtx.lineCap = 'round';
        starsCtx.moveTo(this.x, this.y);
        starsCtx.lineTo(
            this.x - Math.cos(this.angle) * this.length,
            this.y - Math.sin(this.angle) * this.length
        );
        starsCtx.stroke();
        starsCtx.shadowBlur = 0;
        starsCtx.globalAlpha = 1;
    }
}

let shootingTimer = 0;

function animateStars(time) {
    starsCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
    
    mouseOffsetX += ((targetMouseOffsetX) - mouseOffsetX) * 0.05;
    mouseOffsetY += ((targetMouseOffsetY) - mouseOffsetY) * 0.05;
    
    stars.forEach(s => s.draw(time));
    
    shootingTimer++;
    if (shootingTimer > 70 && Math.random() < 0.06) {
        shootingStars.push(new ShootingStar());
        shootingTimer = 0;
    }
    shootingStars = shootingStars.filter(s => s.active);
    shootingStars.forEach(s => {
        s.update();
        s.draw();
    });
    
    requestAnimationFrame(animateStars);
}
requestAnimationFrame(animateStars);

let targetMouseOffsetX = 0, targetMouseOffsetY = 0;
document.addEventListener('mousemove', (e) => {
    targetMouseOffsetX = (e.clientX / window.innerWidth - 0.5) * 80;
    targetMouseOffsetY = (e.clientY / window.innerHeight - 0.5) * 80;
});

// ==================== PARTICLES CANVAS ====================
const particlesCanvas = document.getElementById('particlesCanvas');
const particlesCtx = particlesCanvas.getContext('2d');

function resizeParticles() {
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;
}
resizeParticles();
window.addEventListener('resize', resizeParticles);

let particles = [];
for (let i = 0; i < 80; i++) {
    particles.push({
        x: Math.random() * particlesCanvas.width,
        y: Math.random() * particlesCanvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5
    });
}

function animateParticles() {
    particlesCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
    
    particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > particlesCanvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > particlesCanvas.height) p.vy *= -1;
        
        particlesCtx.beginPath();
        particlesCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        particlesCtx.fillStyle = 'rgba(162, 155, 254, 0.6)';
        particlesCtx.shadowBlur = 6;
        particlesCtx.shadowColor = '#6c5ce7';
        particlesCtx.fill();
        particlesCtx.shadowBlur = 0;
        
        for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 140) {
                particlesCtx.beginPath();
                particlesCtx.moveTo(p.x, p.y);
                particlesCtx.lineTo(p2.x, p2.y);
                particlesCtx.strokeStyle = `rgba(108, 92, 231, ${0.2 * (1 - dist / 140)})`;
                particlesCtx.lineWidth = 0.5;
                particlesCtx.stroke();
            }
        }
    });
    
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ==================== PLANET CANVAS (HERO) ====================
const planetCanvas = document.getElementById('planetCanvas');
const planetCtx = planetCanvas.getContext('2d');

function initPlanetCanvas() {
    const rect = planetCanvas.getBoundingClientRect();
    planetCanvas.width = rect.width * 2;
    planetCanvas.height = rect.height * 2;
}

let planetT = 0;
function drawHeroPlanet() {
    const w = planetCanvas.width;
    const h = planetCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) / 2 - 10;
    
    planetCtx.clearRect(0, 0, w, h);
    
    // Outer glow
    const glowGrad = planetCtx.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 1.4);
    glowGrad.addColorStop(0, 'rgba(108, 92, 231, 0.4)');
    glowGrad.addColorStop(1, 'transparent');
    planetCtx.fillStyle = glowGrad;
    planetCtx.beginPath();
    planetCtx.arc(cx, cy, r * 1.4, 0, Math.PI * 2);
    planetCtx.fill();
    
    // Main planet gradient
    const planetGrad = planetCtx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 0, cx, cy, r);
    planetGrad.addColorStop(0, '#a29bfe');
    planetGrad.addColorStop(0.4, '#6c5ce7');
    planetGrad.addColorStop(0.8, '#3d2c8d');
    planetGrad.addColorStop(1, '#1a0f42');
    planetCtx.fillStyle = planetGrad;
    planetCtx.beginPath();
    planetCtx.arc(cx, cy, r, 0, Math.PI * 2);
    planetCtx.fill();
    
    // Atmosphere ring
    planetCtx.strokeStyle = 'rgba(162, 155, 254, 0.4)';
    planetCtx.lineWidth = 3;
    planetCtx.beginPath();
    planetCtx.arc(cx, cy, r, 0, Math.PI * 2);
    planetCtx.stroke();
    
    // Surface swirls
    planetCtx.save();
    planetCtx.beginPath();
    planetCtx.arc(cx, cy, r, 0, Math.PI * 2);
    planetCtx.clip();
    
    for (let i = 0; i < 6; i++) {
        const angle = planetT * 0.3 + (i * Math.PI / 3);
        const sx = cx + Math.cos(angle) * r * 0.5;
        const sy = cy + Math.sin(angle * 0.7) * r * 0.5;
        
        const swirlGrad = planetCtx.createRadialGradient(sx, sy, 0, sx, sy, r * 0.4);
        swirlGrad.addColorStop(0, `rgba(${i % 2 ? '253, 121, 168' : '0, 206, 201'}, 0.3)`);
        swirlGrad.addColorStop(1, 'transparent');
        planetCtx.fillStyle = swirlGrad;
        planetCtx.fillRect(0, 0, w, h);
    }
    
    // Highlight
    const highlightGrad = planetCtx.createRadialGradient(cx - r * 0.4, cy - r * 0.4, 0, cx - r * 0.4, cy - r * 0.4, r * 0.6);
    highlightGrad.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
    highlightGrad.addColorStop(1, 'transparent');
    planetCtx.fillStyle = highlightGrad;
    planetCtx.fillRect(0, 0, w, h);
    
    planetCtx.restore();
    
    planetT += 0.01;
    requestAnimationFrame(drawHeroPlanet);
}

// ==================== TILE PLANET CANVASES ====================
const planetConfigs = {
    mercury: { colors: ['#e8e8e8', '#8a8a8a', '#3a3a3a'], accent: '#b8b8b8' },
    venus: { colors: ['#ffe6a0', '#e8a87c', '#c06c4e'], accent: '#ffd89b' },
    earth: { colors: ['#6ab0ff', '#2b7a78', '#1e4d2b'], accent: '#4a9eff' },
    mars: { colors: ['#ff8a80', '#c0392b', '#7b241c'], accent: '#ff8a80' },
    jupiter: { colors: ['#f5deb3', '#d4a574', '#8b6914'], accent: '#f5deb3' },
    saturn: { colors: ['#f4e4a6', '#d4c47a', '#a89b4e'], accent: '#f4e4a6' },
    uranus: { colors: ['#a6e3e9', '#71c9ce', '#3a8f8f'], accent: '#a6e3e9' },
    neptune: { colors: ['#6a8cff', '#3a5fcd', '#1e3a8a'], accent: '#6a8cff' }
};

document.querySelectorAll('.tile-canvas').forEach(canvas => {
    const type = canvas.dataset.type;
    const config = planetConfigs[type];
    if (!config) return;
    
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    canvas.width = 260;
    canvas.height = 260;
    
    let t = Math.random() * 100;
    
    function drawTile() {
        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;
        const r = w * 0.42;
        
        ctx.clearRect(0, 0, w, h);
        
        // Glow
        const glow = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.3);
        glow.addColorStop(0, config.accent + '66');
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.3, 0, Math.PI * 2);
        ctx.fill();
        
        // Planet
        const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 0, cx, cy, r);
        grad.addColorStop(0, config.colors[0]);
        grad.addColorStop(0.5, config.colors[1]);
        grad.addColorStop(1, config.colors[2]);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        
        // Surface details
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.clip();
        
        if (type === 'jupiter' || type === 'saturn') {
            // Bands
            for (let i = 0; i < 6; i++) {
                const y = cy - r + (i / 6) * r * 2;
                ctx.fillStyle = i % 2 ? config.colors[2] + '80' : config.colors[0] + '40';
                ctx.fillRect(0, y, w, r * 0.15);
            }
        } else if (type === 'earth') {
            // Continents
            const conts = [[0.3, 0.4, 0.15], [0.7, 0.5, 0.2], [0.5, 0.7, 0.12]];
            conts.forEach(([px, py, pr]) => {
                ctx.fillStyle = 'rgba(46, 125, 50, 0.7)';
                ctx.beginPath();
                ctx.arc(cx + (px - 0.5) * r * 1.5, cy + (py - 0.5) * r * 1.5, r * pr, 0, Math.PI * 2);
                ctx.fill();
            });
        } else if (type === 'mercury' || type === 'mars') {
            // Craters
            for (let i = 0; i < 8; i++) {
                const angle = i * Math.PI / 4;
                const dist = r * 0.6;
                const cx2 = cx + Math.cos(angle + t) * dist;
                const cy2 = cy + Math.sin(angle + t) * dist;
                ctx.fillStyle = config.colors[2] + '60';
                ctx.beginPath();
                ctx.arc(cx2, cy2, r * 0.08, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (type === 'neptune' || type === 'uranus') {
            // Storms
            for (let i = 0; i < 3; i++) {
                const angle = t + i * 2;
                const sx = cx + Math.cos(angle) * r * 0.4;
                const sy = cy + Math.sin(angle * 0.5) * r * 0.4;
                ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
                ctx.beginPath();
                ctx.ellipse(sx, sy, r * 0.15, r * 0.08, angle, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        // Shadow
        const shadow = ctx.createRadialGradient(cx + r * 0.4, cy + r * 0.4, 0, cx + r * 0.2, cy + r * 0.2, r * 0.9);
        shadow.addColorStop(0, 'rgba(0,0,0,0)');
        shadow.addColorStop(1, 'rgba(0,0,0,0.7)');
        ctx.fillStyle = shadow;
        ctx.fillRect(0, 0, w, h);
        
        ctx.restore();
        
        // Highlight
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.beginPath();
        ctx.ellipse(cx - r * 0.3, cy - r * 0.35, r * 0.25, r * 0.15, -0.5, 0, Math.PI * 2);
        ctx.fill();
        
        // Saturn rings
        if (type === 'saturn') {
            ctx.strokeStyle = 'rgba(244, 228, 166, 0.6)';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.ellipse(cx, cy, r * 1.5, r * 0.4, -0.3, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = 'rgba(244, 228, 166, 0.3)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(cx, cy, r * 1.65, r * 0.45, -0.3, 0, Math.PI * 2);
            ctx.stroke();
        }
        
        t += 0.008;
        requestAnimationFrame(drawTile);
    }
    drawTile();
});

// ==================== GALAXY CANVASES ====================
document.querySelectorAll('.galaxy-canvas').forEach(canvas => {
    const type = canvas.dataset.type;
    const ctx = canvas.getContext('2d');
    
    function resize() {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * 2;
        canvas.height = rect.height * 2;
    }
    resize();
    window.addEventListener('resize', resize);
    
    const particles = [];
    const count = type === 'spiral' ? 500 : type === 'elliptical' ? 400 : 350;
    
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        let radius, color, size, speed;
        
        if (type === 'spiral') {
            radius = Math.random() * 200 + 20;
            color = ['#fff', '#a29bfe', '#fd79a8', '#00cec9', '#ffeaa7'][Math.floor(Math.random()*5)];
            size = Math.random() * 2 + 0.3;
            speed = 0.002 + Math.random() * 0.003;
            particles.push({ angle: angle + radius * 0.015, radius, color, size, speed, type });
        } else if (type === 'elliptical') {
            const x = (Math.random() - 0.5) * 250;
            const y = (Math.random() - 0.5) * 250;
            radius = Math.sqrt(x * x + y * y);
            color = ['#fff', '#ffeaa7', '#fdcb6e', '#e17055'][Math.floor(Math.random()*4)];
            size = Math.random() * 2.5 + 0.5;
            speed = (1 - radius / 200) * 0.008 + 0.001;
            particles.push({ angle: Math.atan2(y, x), radius: radius * 0.9, color, size, speed, type });
        } else {
            radius = Math.random() * 180 + 15;
            color = ['#fff', '#00cec9', '#6c5ce7', '#fd79a8'][Math.floor(Math.random()*4)];
            size = Math.random() * 2.5 + 0.5;
            speed = (Math.random() - 0.5) * 0.008;
            particles.push({ angle, radius, color, size, speed, type, wobble: Math.random() * 10 });
        }
    }
    
    let t = 0;
    
    function draw() {
        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;
        
        ctx.clearRect(0, 0, w, h);
        
        // Core
        const coreSize = type === 'elliptical' ? w * 0.18 : w * 0.12;
        const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreSize);
        if (type === 'spiral') {
            coreGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
            coreGrad.addColorStop(0.2, 'rgba(253, 121, 168, 0.8)');
            coreGrad.addColorStop(0.5, 'rgba(108, 92, 231, 0.4)');
            coreGrad.addColorStop(1, 'transparent');
        } else if (type === 'elliptical') {
            coreGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
            coreGrad.addColorStop(0.3, 'rgba(255, 234, 167, 0.8)');
            coreGrad.addColorStop(0.6, 'rgba(225, 112, 85, 0.4)');
            coreGrad.addColorStop(1, 'transparent');
        } else {
            coreGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
            coreGrad.addColorStop(0.3, 'rgba(0, 206, 201, 0.7)');
            coreGrad.addColorStop(0.6, 'rgba(108, 92, 231, 0.4)');
            coreGrad.addColorStop(1, 'transparent');
        }
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, coreSize, 0, Math.PI * 2);
        ctx.fill();
        
        // Nebula clouds for spiral
        if (type === 'spiral') {
            for (let i = 0; i < 2; i++) {
                const baseAngle = t * 0.3 + i * Math.PI;
                const cloudGrad = ctx.createRadialGradient(
                    cx + Math.cos(baseAngle) * 80,
                    cy + Math.sin(baseAngle) * 80,
                    0,
                    cx + Math.cos(baseAngle) * 80,
                    cy + Math.sin(baseAngle) * 80,
                    150
                );
                cloudGrad.addColorStop(0, i ? 'rgba(108, 92, 231, 0.15)' : 'rgba(253, 121, 168, 0.15)');
                cloudGrad.addColorStop(1, 'transparent');
                ctx.fillStyle = cloudGrad;
                ctx.fillRect(0, 0, w, h);
            }
        }
        
        // Particles
        particles.forEach(p => {
            let x, y;
            
            if (type === 'elliptical') {
                p.angle += p.speed * 0.3;
                x = cx + Math.cos(p.angle) * p.radius * 1.3;
                y = cy + Math.sin(p.angle) * p.radius * 0.7;
            } else if (type === 'irregular') {
                p.angle += p.speed;
                p.wobble += 0.015;
                const wob = Math.sin(p.wobble) * 20;
                x = cx + Math.cos(p.angle) * (p.radius + wob);
                y = cy + Math.sin(p.angle) * (p.radius + wob);
            } else {
                p.angle += p.speed;
                const pulse = Math.sin(t + p.radius * 0.05) * 6;
                x = cx + Math.cos(p.angle) * (p.radius + pulse);
                y = cy + Math.sin(p.angle) * (p.radius + pulse);
            }
            
            const opacity = 0.6 + Math.sin(t * 2 + p.angle * 3) * 0.3;
            
            ctx.beginPath();
            ctx.arc(x, y, p.size * 1.5, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = opacity;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.globalAlpha = 1;
        });
        
        t += 0.02;
        requestAnimationFrame(draw);
    }
    draw();
});

// ==================== NAVIGATION ====================
const nav = document.querySelector('.nav');
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Scroll progress + nav
const scrollProgress = document.getElementById('scrollProgress');
const progressPath = scrollProgress.querySelector('path');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
    
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = window.scrollY / docHeight;
    const totalLength = progressPath.getTotalLength();
    progressPath.style.strokeDasharray = totalLength;
    progressPath.style.strokeDashoffset = totalLength * (1 - progress);
});

// Active nav link
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) {
            current = section.getAttribute('id');
        }
    });
    navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

function goTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ==================== REVEAL OBSERVER ====================
const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('revealed');
            }, i * 80);
            revealObs.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' });

document.querySelectorAll('.planet-tile, .galaxy-row, .fact-box, .quote-section, .title-text').forEach(el => {
    revealObs.observe(el);
});

// ==================== COUNTER ====================
const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.count);
            animateCounter(el, target);
            counterObs.unobserve(el);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));

function animateCounter(el, target) {
    const duration = 2200;
    const start = performance.now();
    
    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.floor(target * eased);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
    }
    requestAnimationFrame(update);
}

// ==================== 3D TILT TILES ====================
document.querySelectorAll('.planet-tile').forEach(tile => {
    const content = tile.querySelector('.tile-content');
    
    tile.addEventListener('mousemove', (e) => {
        const rect = tile.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        content.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        content.style.setProperty('--mx', x + 'px');
        content.style.setProperty('--my', y + 'px');
    });
    
    tile.addEventListener('mouseleave', () => {
        content.style.transform = '';
    });
    
    tile.addEventListener('click', (e) => {
        createBurst(e.clientX, e.clientY);
    });
});

// ==================== GALAXY TILT ====================
document.querySelectorAll('.galaxy-row').forEach(row => {
    const visual = row.querySelector('.galaxy-visual');
    if (!visual) return;
    
    row.addEventListener('mousemove', (e) => {
        const rect = row.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        visual.style.transform = `perspective(1200px) rotateY(${x * 20}deg) rotateX(${-y * 20}deg) scale(1.05)`;
        visual.style.transition = 'transform 0.1s';
    });
    
    row.addEventListener('mouseleave', () => {
        visual.style.transform = '';
        visual.style.transition = 'transform 0.6s';
    });
});

// ==================== CLICK BURST ====================
function createBurst(x, y) {
    const colors = ['#fff', '#a29bfe', '#fd79a8', '#00cec9', '#ffeaa7'];
    
    for (let i = 0; i < 24; i++) {
        const p = document.createElement('div');
        const angle = (i / 24) * Math.PI * 2;
        const dist = 80 + Math.random() * 120;
        const size = 3 + Math.random() * 5;
        
        p.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: ${colors[i % colors.length]};
            pointer-events: none;
            z-index: 999999;
            box-shadow: 0 0 15px currentColor;
            animation: burstAnim 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
            --tx: ${Math.cos(angle) * dist}px;
            --ty: ${Math.sin(angle) * dist}px;
        `;
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 1000);
    }
    
    // Ring
    const ring = document.createElement('div');
    ring.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 20px;
        height: 20px;
        border: 2px solid #6c5ce7;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 999999;
        animation: ringBurst 0.9s ease-out forwards;
        box-shadow: 0 0 30px #6c5ce7, inset 0 0 20px #6c5ce7;
    `;
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 900);
}

const burstCSS = document.createElement('style');
burstCSS.textContent = `
    @keyframes burstAnim {
        0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0); opacity: 0; }
    }
    @keyframes ringBurst {
        0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(20); opacity: 0; }
    }
`;
document.head.appendChild(burstCSS);

// ==================== MAGNETIC BUTTONS ====================
document.querySelectorAll('.cta').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
    });
});

// ==================== PARALLAX ====================
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual && scrolled < window.innerHeight) {
        heroVisual.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
    
    document.querySelectorAll('.ambient-orb').forEach((orb, i) => {
        orb.style.transform = `translate(${scrolled * 0.05 * (i + 1)}px, ${scrolled * 0.03}px)`;
    });
});

// ==================== MOUSE PARALLAX HERO ====================
document.addEventListener('mousemove', (e) => {
    const heroVisual = document.querySelector('.hero-visual');
    if (!heroVisual) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 40;
    const y = (e.clientY / window.innerHeight - 0.5) * 40;
    heroVisual.style.transform = `translate(${x}px, ${y}px)`;
});

// ==================== POST-BOOT INIT ====================
function initAfterBoot() {
    initPlanetCanvas();
    drawHeroPlanet();
    
    // Typewriter subtitle
    const desc = document.querySelector('.hero-desc');
    if (desc && !desc.dataset.typed) {
        desc.dataset.typed = 'true';
        const text = desc.textContent;
        desc.textContent = '';
        let i = 0;
        setTimeout(() => {
            const t = setInterval(() => {
                if (i < text.length) {
                    desc.textContent += text.charAt(i);
                    i++;
                } else clearInterval(t);
            }, 20);
        }, 1500);
    }
}

// ==================== CONSOLE ====================
console.log('%c╔══════════════════════════════════╗', 'color: #6c5ce7; font-size: 14px;');
console.log('%c║      COSMOS ∞ ULTIMATE          ║', 'color: #a29bfe; font-size: 16px; font-weight: bold;');
console.log('%c║      V 3.0.0 — ONLINE           ║', 'color: #fd79a8; font-size: 14px;');
console.log('%c╚══════════════════════════════════╝', 'color: #6c5ce7; font-size: 14px;');
console.log('%c', 'font-size: 60px;');
console.log('%c🌌 Systems loaded:', 'color: #00cec9; font-weight: bold; font-size: 14px;');
console.log('%c  ✓ Boot Sequence Canvas', 'color: #a29bfe;');
console.log('%c  ✓ Multi-layer Cursor System', 'color: #a29bfe;');
console.log('%c  ✓ Star Field + Shooting Stars', 'color: #a29bfe;');
console.log('%c  ✓ Particle Network', 'color: #a29bfe;');
console.log('%c  ✓ Live Planet Rendering', 'color: #a29bfe;');
console.log('%c  ✓ Galaxy Canvas Simulations', 'color: #a29bfe;');
console.log('%c  ✓ 3D Tilt Interactions', 'color: #a29bfe;');
console.log('%c  ✓ Click Burst Particles', 'color: #a29bfe;');
console.log('%c  ✓ Glitch Text Effects', 'color: #a29bfe;');
console.log('%c  ✓ Morphing Counters', 'color: #a29bfe;');
console.log('%c✨ Barcha tizimlar tayyor!', 'color: #fd79a8; font-weight: bold; font-size: 16px;');