
// List of phrases to type out
const typingPhrases = [
  'Web Developer',
  'React Specialist',
  'Video Editor',
  'Data Analyst',
  'IT Enthusiast'
];

// Track which phrase and character we're on
let phraseIndex  = 0;   // which phrase in the array
let charIndex    = 0;   // which character in the phrase
let isDeleting   = false; // are we deleting or typing?

// Get the element where text appears
const typingElement = document.getElementById('typingText');

// This function runs repeatedly to create the typing effect
function runTypingAnimation() {

  // Get the current phrase
  const currentPhrase = typingPhrases[phraseIndex];

  if (!isDeleting) {
    // --- TYPING: add one character ---
    charIndex++;
    typingElement.textContent = currentPhrase.slice(0, charIndex);

    // If we finished typing the full phrase, wait then start deleting
    if (charIndex === currentPhrase.length) {
      isDeleting = true;
      setTimeout(runTypingAnimation, 1800); // pause before deleting
      return;
    }

  } else {
    // --- DELETING: remove one character ---
    charIndex--;
    typingElement.textContent = currentPhrase.slice(0, charIndex);

    // If fully deleted, move to next phrase
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length; // loop back
    }
  }

  // How fast to type or delete
  const speed = isDeleting ? 45 : 80;
  setTimeout(runTypingAnimation, speed);
}



// Get the navbar element
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  // If user scrolled more than 60px down, add 'scrolled' class
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}



const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

function setupHamburger() {
  // Toggle menu open/closed when hamburger is clicked
  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });

  // Close menu when any nav link is clicked
  const allNavLinks = navLinks.querySelectorAll('a');
  allNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
    });
  });
}


/* =====================================================
   4. SCROLL-TO-TOP BUTTON
   Button appears after user scrolls down 400px.
===================================================== */

const scrollTopBtn = document.getElementById('scrollTopBtn');

// Show or hide the button based on scroll position
function handleScrollTopButton() {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
}

// Scroll smoothly back to top when button is clicked
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}


/* =====================================================
   5. ACTIVE NAV LINK HIGHLIGHT
   Highlights the nav link for the section currently in view.
===================================================== */

// Get all sections with an id
const allSections = document.querySelectorAll('section[id]');

function highlightActiveNavLink() {
  let currentSectionId = '';

  // Check each section: if we scrolled past its top, it's "current"
  allSections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 200) {
      currentSectionId = section.getAttribute('id');
    }
  });

  // Update nav link colors
  const allLinks = document.querySelectorAll('.nav-links a');
  allLinks.forEach(function (link) {
    const href = link.getAttribute('href'); // e.g. "#about"
    if (href === '#' + currentSectionId) {
      link.style.color = 'var(--cyan)';     // highlight active
    } else {
      link.style.color = '';                // reset others
    }
  });
}


/* =====================================================
   6. SCROLL REVEAL ANIMATION
   Elements fade in and slide up when they enter the viewport.
===================================================== */

// Get all elements with the 'reveal' class
const revealElements = document.querySelectorAll('.reveal');

// IntersectionObserver watches when elements enter/leave the screen
const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      // When element is visible on screen, add 'visible' class
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  {
    threshold: 0.1,           // trigger when 10% of element is visible
    rootMargin: '0px 0px -40px 0px' // trigger 40px before element hits bottom
  }
);

// Tell the observer to watch each reveal element
function setupRevealAnimation() {
  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });
}


/* =====================================================
   7. SKILL BAR ANIMATION
   Skill bars fill up with a smooth animation when visible.
===================================================== */

// Get all skill category cards
const skillCards = document.querySelectorAll('.skill-card');

// When a skill card enters the screen, animate its bars
const skillObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {

        // Find all skill fill bars inside this card
        const fills = entry.target.querySelectorAll('.skill-fill');

        fills.forEach(function (fill) {
          // Get the target width from the data-width attribute
          // e.g. <div class="skill-fill" data-width="90">
          const targetWidth = fill.getAttribute('data-width');

          // Set the width so the CSS transition animates it
          fill.style.width = targetWidth + '%';
        });

      }
    });
  },
  {
    threshold: 0.3 // trigger when 30% of card is visible
  }
);

function setupSkillBars() {
  skillCards.forEach(function (card) {
    skillObserver.observe(card);
  });
}


/* =====================================================
   8. PROJECT FILTER BUTTONS
   Show/hide project cards based on selected category.
===================================================== */

function filterProjects(category, clickedButton) {

  // Remove 'active' class from all filter buttons
  const allFilterBtns = document.querySelectorAll('.filter-btn');
  allFilterBtns.forEach(function (btn) {
    btn.classList.remove('active');
  });

  // Add 'active' class to the clicked button
  clickedButton.classList.add('active');

  // Get all project cards
  const allCards = document.querySelectorAll('.project-card');

  allCards.forEach(function (card) {
    const cardCategory = card.getAttribute('data-category');

    if (category === 'all' || cardCategory === category) {
      // Show this card
      card.style.opacity = '1';
      card.style.transform = '';
      card.style.pointerEvents = '';
    } else {
      // Dim this card (fade out)
      card.style.opacity = '0.2';
      card.style.transform = 'scale(0.97)';
      card.style.pointerEvents = 'none';
    }
  });
}

// Make filterProjects available globally (called from HTML onclick)
window.filterProjects = filterProjects;


/* =====================================================
   9. CONTACT FORM SEND BUTTON
   Simulates sending a message with loading and success states.
===================================================== */

function sendMessage() {
  const sendButton = document.getElementById('sendBtn');

  // Store original button text
  const originalContent = sendButton.innerHTML;

  // Step 1: Show "Sending..." state
  sendButton.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
  sendButton.disabled = true;

  // Step 2: After 1.5 seconds, show "Sent!" success state
  setTimeout(function () {
    sendButton.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
    sendButton.style.background = 'linear-gradient(135deg, #34d399, #059669)';

    // Step 3: After 3 more seconds, reset back to original
    setTimeout(function () {
      sendButton.innerHTML = originalContent;
      sendButton.style.background = '';
      sendButton.disabled = false;
    }, 3000);

  }, 1500);
}

// Make sendMessage available globally (called from HTML onclick)
window.sendMessage = sendMessage;


/* =====================================================
   10. EVERYTHING STARTS HERE
   When the page is fully loaded, run all our setup functions.
===================================================== */

document.addEventListener('DOMContentLoaded', function () {

  // Start the typing animation in the hero section
  runTypingAnimation();

  // Set up hamburger menu click behavior
  setupHamburger();

  // Start watching elements for scroll reveal
  setupRevealAnimation();

  // Start watching skill cards to animate bars
  setupSkillBars();

  // Listen for scroll events to handle multiple things
  window.addEventListener('scroll', function () {
    handleNavbarScroll();       // shrink nav on scroll
    handleScrollTopButton();    // show/hide scroll-to-top button
    highlightActiveNavLink();   // highlight current section in nav
  });

  // Also run once on load (in case page loads mid-scroll)
  handleNavbarScroll();
  handleScrollTopButton();
  highlightActiveNavLink();

});
