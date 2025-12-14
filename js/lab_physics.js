/**
 * Módulo 1: Laboratorio de Física (Canvas 2D)
 */

window.onload = function() {
    initBouncingBall();
    initParticleSystem();
};

function initBouncingBall() {
    const canvas = document.getElementById('ballCanvas');
    const ctx = canvas.getContext('2d');
    
    // Ajustar canvas al contenedor si se desea, por ahora fijo
    
    const ball = {
        x: canvas.width / 2,
        y: canvas.height / 2,
        dx: 4,
        dy: 4,
        radius: 20,
        color: '#2563EB'
    };

    function drawBall() {
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fillStyle = ball.color;
        ctx.fill();
        ctx.closePath();
    }

    function animate() {
        requestAnimationFrame(animate);

        // ESTE ES EL TRUCO DEL MOTION BLUR
        // En lugar de borrar todo (ctx.clearRect), pintamos una capa semitransparente
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Movimiento
        ball.x += ball.dx;
        ball.y += ball.dy;

        // Rebote en X
        if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
            ball.dx = -ball.dx;
            // Cambio de color aleatorio al rebotar
            ball.color = `hsl(${Math.random() * 360}, 70%, 50%)`;
        }

        // Rebote en Y
        if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
            ball.dy = -ball.dy;
            ball.color = `hsl(${Math.random() * 360}, 70%, 50%)`;
        }

        drawBall();
    }

    animate();
}

function initParticleSystem() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const mouse = { x: null, y: null };

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        
        // Crear partículas al mover el mouse
        for(let i=0; i<5; i++) {
            particles.push(new Particle(mouse.x, mouse.y));
        }
    });

    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            // Velocidad aleatoria
            this.size = Math.random() * 5 + 1;
            this.speedX = Math.random() * 3 - 1.5;
            this.speedY = Math.random() * 3 - 1.5;
            this.color = `hsl(${Math.random() * 60 + 10}, 100%, 50%)`; // Fuegos/Naranjas
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Reducir tamaño (vida de la partícula)
            if (this.size > 0.2) this.size -= 0.1;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function handleParticles() {
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            // Eliminar partículas muy pequeñas
            if (particles[i].size <= 0.2) {
                particles.splice(i, 1);
                i--;
            }
        }
    }

    function animateParticles() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'; // Estela más corta
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        handleParticles();
        
        // Auto-generar partículas en el centro si no se mueve el mouse para la demo
        if (particles.length < 50) {
             particles.push(new Particle(canvas.width/2, canvas.height/2));
        }
        
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
}
