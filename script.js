document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("contactForm");
  const formMessage = document.getElementById("form-message");
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  // Typewriter effect function
  const textElement = document.getElementById('typewriter-text');
  const textToType = "Hey there, I'm Aditya Prabhakar";
  let i = 0;

  function typeWriter() {
    if (i < textToType.length) {
      textElement.innerHTML += textToType.charAt(i);
      i++;
      setTimeout(typeWriter, 80);
    }
  }

  // Start the typewriter effect when the page loads
  typeWriter();

  // Toggle mobile navigation menu
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("is-active");
    navLinks.classList.toggle("is-active");
  });

  // Hide mobile menu when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove("is-active");
      navLinks.classList.remove("is-active");
    });
  });

  // Handle form submission
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Client-side validation
    if (!name || !email || !message) {
      showMessage("Please fill out all fields.", "error");
      return;
    } else if (!emailPattern.test(email)) {
      showMessage("Please enter a valid email address.", "error");
      return;
    }

    // Submit form using Fetch API
    const formData = new FormData(form);
    fetch(form.action, {
      method: "POST",
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      if (response.ok) {
        showMessage("Message sent successfully!", "success");
        form.reset();
      } else {
        response.json().then(data => {
          if (Object.hasOwnProperty.call(data, 'errors')) {
            showMessage(data.errors.map(error => error.message).join(", "), "error");
          } else {
            showMessage("Oops! There was a problem sending your message.", "error");
          }
        });
      }
    })
    .catch(() => {
      showMessage("Oops! There was a problem sending your message.", "error");
    });
  });

  // Function to display form messages
  function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
  }

  // Back to top button functionality
  const backToTopButton = document.getElementById("back-to-top");

  window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  });
});