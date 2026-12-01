document.addEventListener('DOMContentLoaded', () => {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const dateEl = document.getElementById('date');
    
    // Create background particles
    createParticles();
    
    // Update clock
    updateClock();
    setInterval(updateClock, 1000);
    
    // Add hover effects for interactive experience
    const clock = document.querySelector('.clock');
    clock.addEventListener('mousemove', (e) => {
        const rect = clock.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Calculate angle for 3D tilt effect
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const angleX = (y - centerY) / 20;
        const angleY = (centerX - x) / 20;
        
        clock.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg)`;
    });
    
    clock.addEventListener('mouseleave', () => {
        clock.style.transform = 'rotateX(0) rotateY(0)';
        clock.style.transition = 'transform 0.5s ease';
    });
    
    clock.addEventListener('mouseenter', () => {
        clock.style.transition = 'transform 0.1s ease';
    });
});

function updateClock() {
    // Get current UTC time
    const now = new Date();
    
    // Calculate time for +5:30 timezone (IST)
    const utcTime = now.getTime();
    const istOffset = (5 * 60 + 30) * 60 * 1000; // +5:30 in milliseconds
    const istTime = new Date(utcTime + istOffset);
    
    // Update time
    const hours = String(istTime.getUTCHours()).padStart(2, '0');
    const minutes = String(istTime.getUTCMinutes()).padStart(2, '0');
    const seconds = String(istTime.getUTCSeconds()).padStart(2, '0');
    
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
    
    // Add animation to changing digits
    if (seconds === '00') {
        animateElement(document.getElementById('minutes'));
        if (minutes === '00') {
            animateElement(document.getElementById('hours'));
        }
    }
    animateElement(document.getElementById('seconds'));
    
    // Update date with IST date
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    
    const dayOfWeek = days[istTime.getUTCDay()];
    const month = months[istTime.getUTCMonth()];
    const day = String(istTime.getUTCDate()).padStart(2, '0');
    
    document.getElementById('date').textContent = `${dayOfWeek} ${month} ${day}`;
}

function animateElement(element) {
    element.classList.add('pulse');
    setTimeout(() => {
        element.classList.remove('pulse');
    }, 500);
}

function createParticles() {
    const container = document.querySelector('.container');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random positions
        const posX = Math.random() * window.innerWidth;
        const posY = Math.random() * window.innerHeight;
        
        // Random sizes
        const size = Math.random() * 5 + 1;
        
        // Random opacity
        const opacity = Math.random() * 0.5 + 0.1;
        
        // Random color variation (cyan/blue hues)
        const hue = 180 + Math.random() * 60;
        
        // Set styles
        particle.style.cssText = `
            position: absolute;
            top: ${posY}px;
            left: ${posX}px;
            width: ${size}px;
            height: ${size}px;
            background-color: hsla(${hue}, 100%, 70%, ${opacity});
            border-radius: 50%;
            pointer-events: none;
            box-shadow: 0 0 ${size * 2}px hsla(${hue}, 100%, 70%, ${opacity});
            animation: float ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: -${Math.random() * 10}s;
        `;
        
        container.appendChild(particle);
    }
    
    // Add the animation to the stylesheet
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% {
                transform: translate(0, 0);
            }
            25% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
            }
            50% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
            }
            75% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
            }
            100% {
                transform: translate(0, 0);
            }
        }
        
        .pulse {
            animation: pulse 0.5s ease-in-out;
        }
        
        @keyframes pulse {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.1);
                text-shadow: 0 0 15px #00eeff;
            }
        }
    `;
    document.head.appendChild(style);
} 