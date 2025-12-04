document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('date-input');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultContainer = document.getElementById('result-container');
    const yearsDisplay = document.getElementById('years');
    const monthsDisplay = document.getElementById('months');
    const daysDisplay = document.getElementById('days');

    // Set max date to today to prevent future dates
    const today = new Date();
    dateInput.max = today.toISOString().split('T')[0];

    calculateBtn.addEventListener('click', calculateAge);

    function calculateAge() {
        const birthDateValue = dateInput.value;

        if (!birthDateValue) {
            alert("Please select your date of birth.");
            return;
        }

        const birthDate = new Date(birthDateValue);
        const currentDate = new Date();

        if (birthDate > currentDate) {
            alert("Date of birth cannot be in the future.");
            return;
        }

        let years = currentDate.getFullYear() - birthDate.getFullYear();
        let months = currentDate.getMonth() - birthDate.getMonth();
        let days = currentDate.getDate() - birthDate.getDate();

        // Adjust for negative days (borrow from previous month)
        if (days < 0) {
            months--;
            // Get days in the previous month
            const previousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
            days += previousMonth.getDate();
        }

        // Adjust for negative months (borrow from previous year)
        if (months < 0) {
            years--;
            months += 12;
        }

        displayResult(years, months, days);
    }

    function displayResult(y, m, d) {
        // Show the container with animation
        resultContainer.classList.remove('show');

        // Small delay to restart animation if already shown
        setTimeout(() => {
            resultContainer.classList.add('show');
            animateValue(yearsDisplay, 0, y, 1000);
            animateValue(monthsDisplay, 0, m, 1000);
            animateValue(daysDisplay, 0, d, 1000);
        }, 100);
    }

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);

            // Ease out quart function for smooth animation
            const easeProgress = 1 - Math.pow(1 - progress, 4);

            obj.innerHTML = Math.floor(progress * (end - start) + start);

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end;
            }
        };
        window.requestAnimationFrame(step);
    }
});
