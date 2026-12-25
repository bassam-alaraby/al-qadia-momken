/**
 * Al Qadia Momken - Tribute Site Script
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

    const pad = (value) => String(value).padStart(2, '0');

    /**
     * Updates the main live timer
     */
    function updateTimer() {
        const now  = new Date();
        const diff = now - goalDate;

        if (diff < 0) return;

        // Years from actual calendar dates, not milliseconds.
        let years = now.getFullYear() - goalDate.getFullYear();
        const anniversaryThisYear = new Date(goalDate);
        anniversaryThisYear.setFullYear(now.getFullYear());
        if (now < anniversaryThisYear) years--;

        // Days remaining after the last full anniversary
        const lastAnniversary = new Date(goalDate);
        lastAnniversary.setFullYear(goalDate.getFullYear() + years);
        const timeSince = now - lastAnniversary;
        const days = Math.floor(timeSince / (1000 * 60 * 60 * 24));

        // Time-of-day components
        const hours   = Math.floor((timeSince % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeSince % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeSince % (1000 * 60)) / 1000);

        if (timerElements.years)   timerElements.years.textContent   = pad(years);
        if (timerElements.days)    timerElements.days.textContent    = pad(days);
        if (timerElements.hours)   timerElements.hours.textContent   = pad(hours);
        if (timerElements.minutes) timerElements.minutes.textContent = pad(minutes);
        if (timerElements.seconds) timerElements.seconds.textContent = pad(seconds);
    }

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
});
