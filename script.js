// --- GESTION DU THEME ---
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        themeToggle.innerText = document.body.classList.contains('light-mode') ? '🌙' : '🌓';
    });
}

// --- ANIMATION DES LETTRES (Ton code intact) ---
const allSymbols = ['π', 'Σ', 'Δ', 'θ', 'λ', 'Ω', '∞', '∫', '√', 'α', 'β', 'γ', 'i', 'e', 'ƒ', '∂', '∇', 'ℝ', 'ℂ', 'ℕ', 'ℤ'];
const NUMBER_OF_SYMBOLS = 150;

class BouncingSymbol {
    constructor(char) {
        this.element = document.createElement('div');
        this.element.className = 'math-symbol';
        this.element.innerText = char;
        const size = 0.6 + Math.random() * 1; 
        this.element.style.fontSize = `${size}rem`;
        this.element.style.opacity = 0.2 + Math.random() * 0.4;
        document.body.appendChild(this.element);
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.dx = (Math.random() - 0.5) * 1.5; 
        this.dy = (Math.random() - 0.5) * 1.5; 
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 0.8; 
    }
    update() {
        this.x += this.dx;
        this.y += this.dy;
        this.rotation += this.rotationSpeed;
        if (this.x <= 0 || this.x >= window.innerWidth - 20) this.dx *= -1;
        if (this.y <= 0 || this.y >= window.innerHeight - 20) this.dy *= -1;
        this.element.style.transform = `translate3d(${this.x}px, ${this.y}px, 0) rotate(${this.rotation}deg)`;
    }
}

const instances = [];
for (let i = 0; i < NUMBER_OF_SYMBOLS; i++) {
    instances.push(new BouncingSymbol(allSymbols[Math.floor(Math.random() * allSymbols.length)]));
}

function animate() {
    instances.forEach(i => i.update());
    requestAnimationFrame(animate);
}
animate();

// --- HORLOGE ---
function updateClock() {
    const clockElement = document.getElementById('clock');
    if (clockElement) {
        const now = new Date();
        clockElement.innerText = now.toLocaleTimeString('fr-FR');
    }
}
setInterval(updateClock, 1000);
updateClock();

window.addEventListener('resize', () => {
    instances.forEach(i => {
        i.x = Math.min(i.x, window.innerWidth - 30);
        i.y = Math.min(i.y, window.innerHeight - 30);
    });
});