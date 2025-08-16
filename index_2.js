
// Event listener to run code when the DOM content is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Select the element with the class 'animate-in'
    const h1Element = document.querySelector('.animate-in');
  
    // Create an IntersectionObserver instance
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        // Check if the element is intersecting the viewport
        if (entry.isIntersecting) {
          // Add the 'visible' class to trigger animation
          h1Element.classList.add('visible');
          // Stop observing the element once it becomes visible
          observer.unobserve(h1Element);
        }
      });
    }, { threshold: 0.1 }); // Trigger observer when 10% of the element is visible
  
    // Start observing the h1 element
    observer.observe(h1Element);
  });
  
  // Function to smoothly scroll to the top of the page
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  // Event listener to run code when the DOM content is fully loaded
  document.addEventListener('DOMContentLoaded', () => {
    // Options for the IntersectionObserver
    const observerOptions = {
      threshold: 0.1 // Trigger the observer when 10% of the element is visible
    };
  
    // Create an IntersectionObserver instance
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        // Check if the element is intersecting the viewport
        if (entry.isIntersecting) {
          // Add the 'show' class to trigger animation
          entry.target.classList.add('show');
          // Stop observing the element once it becomes visible
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
  
    // Select all elements with the class 'h1'
    const hiddenElements = document.querySelectorAll('.h1');
    hiddenElements.forEach(element => {
      // Initially hide the elements
      element.classList.add('hidden');
      // Start observing each hidden element
      observer.observe(element);
    });
  });
  

  