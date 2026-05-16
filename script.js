/**
 * Al Qadia Momken - Tribute Site Script
 * Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Exact goal timestamp: 27 November 2020 — 10:40:45 PM (Cairo Time UTC+2)
    const goalDate = new Date('2020-11-27T22:40:45+02:00');

    const timerElements = {
        years: document.getElementById('years'),
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds'),
        fridays: document.getElementById('fridays-count-box')
    };

    /**
     * Updates the main live timer
     */
    function updateTimer() {
        const now = new Date();
        const diff = now - goalDate;

        if (diff < 0) return;

        // Years calculation (approximate but accurate enough for display)
        const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
        
        // Days calculation (remaining days after years)
        const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24));
        
        // Time components
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        // Update DOM
        if (timerElements.years) timerElements.years.textContent = years;
        if (timerElements.days) timerElements.days.textContent = days;
        if (timerElements.hours) timerElements.hours.textContent = String(hours).padStart(2, '0');
        if (timerElements.minutes) timerElements.minutes.textContent = String(minutes).padStart(2, '0');
        if (timerElements.seconds) timerElements.seconds.textContent = String(seconds).padStart(2, '0');

        setTimeout(updateTimer, 1000);
    }

    /**
     * Calculates total Fridays passed since the goal
     */
    function calculateFridays() {
        const start = new Date(goalDate);
        const end = new Date();
        let fridays = 0;

        // Move to the next Friday if start is not Friday
        while (start.getDay() !== 5) {
            start.setDate(start.getDate() + 1);
        }

        // Count every 7 days
        while (start < end) {
            fridays++;
            start.setDate(start.getDate() + 7);
        }

        if (timerElements.fridays) {
            timerElements.fridays.textContent = fridays;
        }
    }

    // Initialize timer and Friday count
    updateTimer();
    calculateFridays();

    /**
     * Create floating particles
     */
    function createParticles() {
        const particleCount = 20;
        const hero = document.querySelector('.hero-section');
        if (!hero) return;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random position and animation delay
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const duration = 10 + Math.random() * 20;
            const delay = Math.random() * 5;

            particle.style.left = `${left}%`;
            particle.style.top = `${top}%`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `-${delay}s`;

            hero.appendChild(particle);
        }
    }

    createParticles();

    /**
     * Scroll Reveal Animations
     */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optional: stop observing once revealed
                // revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all timeline items and sections we want to animate
    document.querySelectorAll('.timeline-item-refined, .context-card-refined').forEach(el => {
        revealObserver.observe(el);
    });

    /**
     * Smooth Background Interactions
     * Subtle glow following mouse position (optional premium touch)
     */
    const hero = document.querySelector('.hero-section');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth) * 100;
            const y = (clientY / window.innerHeight) * 100;
            hero.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(193, 39, 45, 0.15) 0%, transparent 70%)`;
        });
    }
});
