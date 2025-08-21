document.addEventListener('DOMContentLoaded', () => {
    // ---- Custom Cursor Logic ----
    const cursor = document.querySelector('.custom-cursor');
    const interactiveElements = document.querySelectorAll('a, button');

    // This function updates the position of the custom cursor to follow the mouse.
    document.addEventListener('mousemove', e => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // This loop adds hover effects to all interactive elements (links and buttons).
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('link-hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('link-hover');
        });
    });

    // ---- Dark Mode Toggle Logic ----
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const iconSpan = themeToggleBtn.querySelector('.icon');
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 100;

    // This function sets the theme (light or dark) and updates the UI accordingly.
    // It also saves the user's preference to local storage.
    function setTheme(isLightMode) {
        if (isLightMode) {
            body.classList.add('light-mode');
            iconSpan.textContent = '🌙'; // Change icon to moon
            localStorage.setItem('theme', 'light');
            setParticleColor('rgba(0, 0, 0, 0.5)'); // Black for light mode
        } else {
            body.classList.remove('light-mode');
            iconSpan.textContent = '☀️'; // Change icon to sun
            localStorage.setItem('theme', 'dark');
            setParticleColor('rgba(255, 255, 255, 0.5)'); // White for dark mode
        }
    }

    // Check for saved theme preference on initial load
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        setTheme(true);
    } else {
        setTheme(false); // Default to dark mode
    }

    // Add a click event listener to the toggle button to switch themes
    themeToggleBtn.addEventListener('click', () => {
        const isLightMode = body.classList.contains('light-mode');
        setTheme(!isLightMode);
    });

    // ---- Particle Background Logic ----
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2 + 1,
                speedX: Math.random() * 0.5 - 0.25,
                speedY: Math.random() * 0.5 - 0.25
            });
        }
    }

    let particleColor = 'rgba(255, 255, 255, 0.5)'; // Default to white particles for dark mode
    function setParticleColor(color) {
        particleColor = color;
    }

    // This is the animation loop that draws and updates the particles.
    function animateParticles() {
        requestAnimationFrame(animateParticles);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = particleColor;
        for (let i = 0; i < particles.length; i++) {
            let p = particles[i];
            
            p.x += p.speedX;
            p.y += p.speedY;

            // Wrap particles around the screen so they don't disappear
            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Initialize the particle animation
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    createParticles();
    animateParticles();

    // ---- Timeline Scroll Animation Logic ----
    const skillItems = document.querySelectorAll('.skill-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.5 });

    skillItems.forEach(item => {
        observer.observe(item);
    });
});
