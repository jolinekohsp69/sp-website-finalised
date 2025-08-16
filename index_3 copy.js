
 // Function to update the countdown timer
function updateCountdown() {
    // Set the countdown date
    const countdownDate = new Date("October 27, 2024 00:00:00").getTime();
    const now = new Date().getTime(); // Get the current time
    const distance = countdownDate - now; // Calculate the time remaining

    // Check if the countdown has ended
    if (distance < 0) {
        clearInterval(interval); // Stop the interval timer
        document.getElementById("Days").innerText = "00"; // Set days to 00
        document.getElementById("Hours").innerText = "00"; // Set hours to 00
        document.getElementById("Minutes").innerText = "00"; // Set minutes to 00
        document.getElementById("Seconds").innerText = "00"; // Set seconds to 00
        return;
    }

    // Calculate days, hours, minutes, and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update the countdown display with leading zeros
    document.getElementById("Days").innerText = String(days).padStart(2, '0');
    document.getElementById("Hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("Minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("Seconds").innerText = String(seconds).padStart(2, '0');
}


// Call updateCountdown every second
const interval = setInterval(updateCountdown, 1000);

// Initial call to set the countdown immediately when the page loads
updateCountdown();

   // Bootstrap form validation JavaScript
   (function () {
    'use strict'

    var forms = document.querySelectorAll('.needs-validation')

    Array.prototype.slice.call(forms)
        .forEach(function (form) {
            form.addEventListener('submit', function (event) {
                if (!form.checkValidity()) {
                    event.preventDefault()
                    event.stopPropagation()
                }

                form.classList.add('was-validated')
            }, false)
        })
})()

/**
 * Scrolls the window to the top smoothly.
 */
function scrollToTop() {
    // Scroll to the top of the page
    window.scrollTo({
        top: 0, // Target the top of the page
        behavior: 'smooth' // Enable smooth scrolling effect
    });
}

