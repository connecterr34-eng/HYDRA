const btn = document.querySelector('.my-button');

btn.addEventListener('click', () => {
    
    
    document.body.style.backgroundColor = "red";
    
    setTimeout(() => {
        document.body.style.backgroundColor = "";
        
        const title = document.querySelector('h1');
        
        // ВОТ ЭТИ СТРОКИ (изменение текста и добавление эффекта)
        title.innerText = "DENIED";
        title.style.color = "#ff0000";
        title.classList.add('denied-glitch'); 
canvas.style.filter = "blur(40px) hue-rotate(120deg)";
        btn.style.display = "none";
        
        // НИЖНИЙ ТАЙМЕР (возврат в исходное состояние)
        setTimeout(() => {
            title.innerText = "WELCOME";
            title.classList.remove('denied-glitch'); 
            title.style.color = "";
            btn.style.display = "block";
            canvas.style.filter = "blur(40px) hue-rotate(0deg)";
        }, 3000);
    }, 150);
});
const canvas = document.getElementById('smoke-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = Math.random() * 60 + 20; // Размер облаков дыма
        this.speedY = Math.random() * 0.8 + 0.2; // Скорость подъема
        this.opacity = Math.random() * 0.3; // Прозрачность
    }
    update() {
        this.y -= this.speedY;
        if (this.opacity > 0) this.opacity -= 0.001;
    }
    draw() {
        // Найди это внутри функции draw()
ctx.fillStyle = `rgba(0, 255, 204, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function animateSmoke() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (particles.length < 40) {
        particles.push(new Particle());
    }
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].opacity <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }
    requestAnimationFrame(animateSmoke);
}

animateSmoke();