// Rachana Bashyal Portfolio JS Logic

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Sticky Glass Header Scroll Effect
  const header = document.querySelector('header');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled', 'py-4');
      header.classList.remove('py-6');
    } else {
      header.classList.remove('scrolled', 'py-4');
      header.classList.add('py-6');
    }
  };
  window.addEventListener('scroll', handleScroll);
  // Run once on load to ensure state consistency
  handleScroll();

  // 3. Mobile Navigation Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuBtn && mobileMenu) {
    const icon = mobileMenuBtn.querySelector('i');
    
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');
      
      // Update menu icon
      if (icon && typeof lucide !== 'undefined') {
        if (!isExpanded) {
          icon.setAttribute('data-lucide', 'x');
        } else {
          icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
      }
    });

    // Close mobile menu when clicking navigation links
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        if (icon && typeof lucide !== 'undefined') {
          icon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });
  }

  // 4. Scroll-Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.12 // Trigger when 12% of the element is visible
  };

  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Stop observing once animated in
        observer.unobserve(entry.target);
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(revealCallback, revealObserverOptions);
    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(element => {
      element.classList.add('active');
    });
  }

  // 5. Contact Form Submission & Client-Side Verification
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');

  if (contactForm && toast) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    // Email validation utility
    const isValidEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    // Helper to toggle error states
    const setErrorState = (input, errorEl, hasError) => {
      if (hasError) {
        input.classList.add('border-rose-500', 'focus:ring-rose-500', 'focus:border-rose-500');
        input.classList.remove('border-slate-200', 'focus:ring-teal-500', 'focus:border-teal-500');
        errorEl.classList.remove('hidden');
      } else {
        input.classList.remove('border-rose-500', 'focus:ring-rose-500', 'focus:border-rose-500');
        input.classList.add('border-slate-200', 'focus:ring-teal-500', 'focus:border-teal-500');
        errorEl.classList.add('hidden');
      }
    };

    // Real-time validation listeners
    nameInput.addEventListener('input', () => {
      setErrorState(nameInput, nameError, nameInput.value.trim() === '');
    });

    emailInput.addEventListener('input', () => {
      setErrorState(emailInput, emailError, emailInput.value.trim() === '' || !isValidEmail(emailInput.value));
    });

    messageInput.addEventListener('input', () => {
      setErrorState(messageInput, messageError, messageInput.value.trim() === '');
    });

    // Form submit listener
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      let hasValidationErrors = false;

      // Validate Name
      if (nameVal === '') {
        setErrorState(nameInput, nameError, true);
        hasValidationErrors = true;
      } else {
        setErrorState(nameInput, nameError, false);
      }

      // Validate Email
      if (emailVal === '' || !isValidEmail(emailVal)) {
        setErrorState(emailInput, emailError, true);
        hasValidationErrors = true;
      } else {
        setErrorState(emailInput, emailError, false);
      }

      // Validate Message
      if (messageVal === '') {
        setErrorState(messageInput, messageError, true);
        hasValidationErrors = true;
      } else {
        setErrorState(messageInput, messageError, false);
      }

      if (hasValidationErrors) {
        // Focus on the first error input
        if (nameVal === '') {
          nameInput.focus();
        } else if (emailVal === '' || !isValidEmail(emailVal)) {
          emailInput.focus();
        } else {
          messageInput.focus();
        }
        return;
      }

      // Form is valid - Simulate premium submission animation
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn.innerHTML;

      // Display submitting state
      submitBtn.disabled = true;
      submitBtn.classList.add('opacity-80', 'cursor-not-allowed');
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Sending Message...</span>
      `;

      setTimeout(() => {
        // Toast show transitions
        toast.classList.remove('translate-y-24', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');

        // Reset submit button state
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-80', 'cursor-not-allowed');
        submitBtn.innerHTML = originalBtnHTML;

        // Reset form inputs
        contactForm.reset();

        // Auto-hide toast after 4 seconds
        setTimeout(() => {
          toast.classList.remove('translate-y-0', 'opacity-100');
          toast.classList.add('translate-y-24', 'opacity-0');
        }, 4000);

      }, 1200); // 1.2s artificial delay for professional response feel
    });
  }
});
