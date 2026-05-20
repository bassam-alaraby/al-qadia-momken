/**
 * Al Qadia Momken - Tribute Site Script
 * Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Exact goal timestamp: 27 November 2020 — 10:40:45 PM (Cairo Time UTC+2)
    const goalDate = new Date('2020-11-27T22:40:45+02:00');

    const timerElements = {
        years:   document.getElementById('years'),
        days:    document.getElementById('days'),
        hours:   document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds'),
        fridays: document.getElementById('fridays-count-box')
    };

    /**
     * Updates the main live timer
     */
    function updateTimer() {
        const now  = new Date();
        const diff = now - goalDate;

        if (diff < 0) return;

        // FIX 1: Calculate years from actual calendar dates, not milliseconds.
        // Using 365.25 caused days to occasionally exceed 365.
        let years = now.getFullYear() - goalDate.getFullYear();
        const anniversaryThisYear = new Date(goalDate);
        anniversaryThisYear.setFullYear(now.getFullYear());
        if (now < anniversaryThisYear) years--;

        // Days remaining after the last full anniversary
        const lastAnniversary = new Date(goalDate);
        lastAnniversary.setFullYear(goalDate.getFullYear() + years);
        const days = Math.floor((now - lastAnniversary) / (1000 * 60 * 60 * 24));

        // Time-of-day components
        const timeSince = now - lastAnniversary;
        const hours   = Math.floor((timeSince % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeSince % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeSince % (1000 * 60)) / 1000);

        // Update DOM
        if (timerElements.years)   timerElements.years.textContent   = years;
        if (timerElements.days)    timerElements.days.textContent    = days;
        if (timerElements.hours)   timerElements.hours.textContent   = String(hours).padStart(2, '0');
        if (timerElements.minutes) timerElements.minutes.textContent = String(minutes).padStart(2, '0');
        if (timerElements.seconds) timerElements.seconds.textContent = String(seconds).padStart(2, '0');
    }

    // FIX 2: Use setInterval (repeats every second) instead of recursive setTimeout.
    updateTimer();
    setInterval(updateTimer, 1000);

    /**
     * Calculates total Fridays passed since the goal
     */
    function calculateFridays() {
        const start = new Date(goalDate);
        const end   = new Date();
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

    calculateFridays();

    /**
     * Create floating particles + subtle glow on mousemove
     */
    function createParticles() {
        const hero = document.querySelector('.hero-section');
        if (!hero) return;

        const particleCount = 20;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            const left     = Math.random() * 100;
            const top      = Math.random() * 100;
            const duration = 10 + Math.random() * 20;
            const delay    = Math.random() * 5;

            particle.style.left              = `${left}%`;
            particle.style.top               = `${top}%`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay    = `-${delay}s`;

            hero.appendChild(particle);
        }

        hero.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth)  * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            hero.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(193, 39, 45, 0.15) 0%, transparent 70%)`;
        });
    }

    createParticles();

    /**
     * Scroll Reveal Animations
     */
    const observerOptions = {
        threshold:  0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.timeline-item-refined, .context-card-refined').forEach(el => {
        revealObserver.observe(el);
    });
});
