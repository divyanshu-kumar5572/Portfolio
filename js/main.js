// Always open a freshly loaded page at the top instead of restoring the
// visitor's previous scroll position after a refresh.
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
  window.scrollTo(0, 0);
});

/**
 * =======================================
 * PROJECT DATA
 * =======================================
 * This is the single source of truth for the project data.
 * It is an array of objects, where each object represents a project.
 */
// We declare 'projects' as a constant because the array itself will not be reassigned.
// We will, however, modify its contents in the next step by adding objects to it.
const projects = [
  {
    // The title of the project. This will be displayed as the main heading of the card.
    title: "Portfolio Project (This Website!)",
    // A brief description of the project. Explain the technologies used and its purpose.
    description: "A responsive personal portfolio built from scratch using HTML, CSS, and vanilla JavaScript. Features a dynamic theme switcher and is populated by a JavaScript data structure.",
    // The path to the project's image. The path is relative to the index.html file.
    imageUrl: "images/project-placeholder-1.jpg",
    stack: ["HTML", "CSS", "JavaScript"],
    problemSolution: "Problem: present work and contact details in one clear place. Solution: a fast, responsive portfolio with accessible navigation and theme persistence.",
    // The URL to the live, deployed version of the project.
    liveUrl: "https://your-live-site.com", // Replace with your actual deployed URL when ready
    // The URL to the project's source code on a platform like GitHub.
    codeUrl: "https://github.com/your-username/your-repo-name" // Replace with your actual GitHub repo
  },
  {
    title: "E-commerce Website Concept",
    description: "A concept design and front-end implementation for an e-commerce platform. Focused on a clean UI, responsive product grids, and a streamlined checkout process using modern CSS techniques.",
    imageUrl: "./images/project-placeholder-2.jpg", // Make sure to add this image to your 'images' folder!
    stack: ["HTML", "CSS Grid", "JavaScript"],
    problemSolution: "Problem: make product discovery feel simple on smaller screens. Solution: a responsive storefront concept built around clear product grids and focused checkout flows.",
    liveUrl: "#", // Use "#" if there's no live link yet
    codeUrl: "https://github.com/your-username/ecommerce-repo" // Replace with your repo link
  },
  // Another comma to separate this object from the next one.

  // --- NEW PROJECT OBJECT 2 ---
  // Add as many projects as you like by following this pattern.
  {
    title: "Task Management App",
    description: "A client-side task management application built with vanilla JavaScript. Allows users to add, edit, delete, and mark tasks as complete, with all data saved to localStorage.",
    imageUrl: "./images/project-placeholder-3.jpg", // Add this image to your 'images' folder
    stack: ["JavaScript", "LocalStorage", "HTML", "CSS"],
    problemSolution: "Problem: keep everyday tasks organized without a complex setup. Solution: a browser-based task manager that saves tasks locally and supports completion tracking.",
    liveUrl: "#",
    codeUrl: "https://github.com/your-username/task-app-repo" // Replace with your repo link
  }
];

// This line selects the HTML element with the ID 'theme-toggle' and stores a reference to it in a constant variable named 'themeToggle'.
// 'const' is used because this reference will not be reassigned to a different element later in our code.
const themeToggle = document.querySelector('#theme-toggle');

// NEW: Select the root <html> element of the document.
// We will add/remove the 'data-theme' attribute to this element to switch themes.
const htmlElement = document.documentElement;
function updateThemeToggleLabel(theme) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
}

const projectsContainer = document.querySelector('.projects-container');
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const themeStatus = document.querySelector('#theme-status');
let previouslyFocusedElement;

const projectCardMarkup = (project, modal = false) => `
  <article class="${modal ? 'modal-project-slide' : 'project-card'}">
    <div class="${modal ? 'modal-project-scroll' : ''}">
      <div class="project-image-container">
        <img src="${project.imageUrl}" alt="Screenshot of the ${project.title} project" class="project-image">
      </div>
      <div class="project-info">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <ul class="project-tech-stack" aria-label="Technology stack">${project.stack.map(technology => `<li>${technology}</li>`).join('')}</ul>
        <p class="project-problem-solution">${project.problemSolution}</p>
      </div>
      <div class="project-links">
        <a href="${project.liveUrl}" class="btn" target="_blank" rel="noopener noreferrer">Live Demo</a>
        <a href="${project.codeUrl}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">View Code</a>
      </div>
    </div>
  </article>
`;

const createProjectsModal = () => {
  const modal = document.createElement('div');
  modal.className = 'projects-modal';
  modal.id = 'projects-modal';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="projects-modal__backdrop" data-close-modal></div>
    <section class="projects-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="projects-modal-title">
      <div class="projects-modal__header">
        <h2 id="projects-modal-title">All Projects</h2>
        <button class="projects-modal__close" type="button" aria-label="Close all projects">&times;</button>
      </div>
      <div class="projects-carousel" aria-label="All projects. Scroll sideways or use the next and previous buttons.">
        ${projects.map(project => projectCardMarkup(project, true)).join('')}
      </div>
      <div class="projects-carousel__controls">
        <button type="button" class="carousel-button" data-carousel-previous aria-label="Previous project">&larr; Previous</button>
        <span class="projects-carousel__status" aria-live="polite"></span>
        <button type="button" class="carousel-button" data-carousel-next aria-label="Next project">Next &rarr;</button>
      </div>
    </section>
  `;
  document.body.append(modal);

  const carousel = modal.querySelector('.projects-carousel');
  const status = modal.querySelector('.projects-carousel__status');
  const closeButton = modal.querySelector('.projects-modal__close');
  const updateStatus = () => {
    const index = Math.round(carousel.scrollLeft / carousel.clientWidth);
    status.textContent = `Project ${index + 1} of ${projects.length}`;
  };
  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    previouslyFocusedElement?.focus();
  };

  modal.querySelector('[data-close-modal]').addEventListener('click', closeModal);
  closeButton.addEventListener('click', closeModal);
  modal.querySelector('[data-carousel-previous]').addEventListener('click', () => {
    carousel.scrollBy({ left: -carousel.clientWidth, behavior: 'smooth' });
  });
  modal.querySelector('[data-carousel-next]').addEventListener('click', () => {
    carousel.scrollBy({ left: carousel.clientWidth, behavior: 'smooth' });
  });
  carousel.addEventListener('scroll', updateStatus, { passive: true });
  updateStatus();
  return { modal, closeModal, closeButton, carousel, updateStatus };
};
/**
 * =======================================
 * RENDER PROJECTS FUNCTION
 * =======================================
 * This function is responsible for rendering the project cards to the DOM.
 */
const renderProjects = () => {
  const previewProjects = projects.slice(0, 3);
  projectsContainer.innerHTML = `${previewProjects.map(project => projectCardMarkup(project)).join('')}
    <button class="more-projects-card" type="button" aria-haspopup="dialog" aria-controls="projects-modal">
      <span class="more-projects-card__icon" aria-hidden="true">+</span>
      <span>More Projects</span>
      <small>Browse all ${projects.length} projects</small>
    </button>`;

  const modalControls = createProjectsModal();
  const moreProjectsButton = projectsContainer.querySelector('.more-projects-card');
  moreProjectsButton.addEventListener('click', () => {
    previouslyFocusedElement = moreProjectsButton;
    modalControls.modal.classList.add('is-open');
    modalControls.modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalControls.carousel.scrollTo({ left: 0 });
    modalControls.updateStatus();
    modalControls.closeButton.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modalControls.modal.classList.contains('is-open')) {
      modalControls.closeModal();
    }
  });
};

themeToggle.addEventListener('click', () => {
  const newTheme = themeToggle.checked ? 'dark' : 'light';

  // 2. Apply the new theme.
  //    The setAttribute method changes the 'data-theme' attribute on the <html> element.
  //    This triggers the CSS rules you defined earlier for html[data-theme='dark'].
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeToggleLabel(newTheme);
  themeStatus.textContent = `Theme switched to ${newTheme} mode.`;
});

// We use an Immediately Invoked Function Expression (IIFE) to run this code once on script load.
(() => {
  // 1. Check for a saved theme in localStorage.
  //    localStorage.getItem('theme') will return 'dark', 'light', or null.
  const savedTheme = localStorage.getItem('theme');

  // 2. If a saved theme exists, apply it.
  if (savedTheme) {
    // a. Apply the theme to the <html> element.
    htmlElement.setAttribute('data-theme', savedTheme);

    // b. Crucially, update the toggle switch's state to match the saved theme.
    //    If the saved theme is 'dark', we need to make sure the checkbox is checked.
    if (savedTheme === 'dark') {
      themeToggle.checked = true;
    }
    // No 'else' is needed because the checkbox is unchecked by default.
  }
  updateThemeToggleLabel(savedTheme || 'light');
})();

// --- Mobile menu toggle ---
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('header nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('nav-open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// Close the menu when a nav link is clicked (nice on mobile)
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('nav-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('DOMContentLoaded', () => {
  // When the DOM is ready, we call our function to render the projects.
  renderProjects();
  initResumeDownload();
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      // 1. Prevent the default form submission behavior (the page redirect).
      event.preventDefault();

      // 2. Collect the form data using the FormData API.
      // This is a modern way to get all form fields.
      const formData = new FormData(contactForm);
      const submitButton = contactForm.querySelector('button[type="submit"]');

      // Provide immediate user feedback: show a "sending" state.
      formStatus.innerHTML = 'Sending...';
      formStatus.className = 'info'; // You could add an .info style for this
      formStatus.style.display = 'block';
      submitButton.disabled = true;

      // 3. Use the fetch API to send the data.
      fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        // We tell Formspree we want to receive a JSON response.
        headers: {
            'Accept': 'application/json'
        }
      }).then(response => {
        // 4. Handle the response from the server.
        if (response.ok) {
          // Success! Show the success message.
          formStatus.innerHTML = "Thank you! Your message has been sent.";
          formStatus.className = 'success';
          // Clear the form fields after a successful submission.
          contactForm.reset();
        } else {
          // The server responded with an error. Try to parse the error message.
          response.json().then(data => {
            if (Object.hasOwn(data, 'errors')) {
              // This is a validation error from Formspree.
              formStatus.innerHTML = data["errors"].map(error => error["message"]).join(", ");
            } else {
              // This is a generic server error.
              formStatus.innerHTML = "Oops! Something went wrong. Please try again later.";
            }
            formStatus.className = 'error';
          })
        }
      }).catch(error => {
        // 5. Handle network errors (e.g., user is offline).
        formStatus.innerHTML = "Oops! A network error occurred. Please check your connection and try again.";
        formStatus.className = 'error';
      }).finally(() => {
        // Re-enable the submit button regardless of success or failure.
        submitButton.disabled = false;
      });
    });
  }
});

// --- Resume Download and Confirmation Notification ---
const initResumeDownload = () => {
  const resumeBtn = document.querySelector('#resume-download-btn');
  const resumeToast = document.querySelector('#resume-toast');
  const resumeToastClose = document.querySelector('#resume-toast-close');
  const resumeToastDismiss = document.querySelector('#resume-toast-dismiss');
  const resumeToastOpen = document.querySelector('#resume-toast-open');
  let toastTimer = null;

  const showToast = () => {
    if (!resumeToast) return;
    resumeToast.classList.add('show');
    resumeToast.setAttribute('aria-hidden', 'false');

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    // Auto dismiss after 10 seconds if not interacted with
    toastTimer = setTimeout(() => {
      hideToast();
    }, 10000);
  };

  const hideToast = () => {
    if (!resumeToast) return;
    resumeToast.classList.remove('show');
    resumeToast.setAttribute('aria-hidden', 'true');
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
  };

  if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
      // 1. Programmatically trigger download of the resume
      const downloadLink = document.createElement('a');
      downloadLink.href = 'output/pdf/DivyanshuResume.pdf';
      downloadLink.download = 'DivyanshuResume.pdf';
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();

      // 2. Display confirmation toast message
      showToast();
    });
  }

  if (resumeToastClose) {
    resumeToastClose.addEventListener('click', hideToast);
  }

  if (resumeToastDismiss) {
    resumeToastDismiss.addEventListener('click', hideToast);
  }

  if (resumeToastOpen) {
    resumeToastOpen.addEventListener('click', () => {
      // Allow user to open in new tab and hide toast after a slight moment
      setTimeout(hideToast, 400);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && resumeToast && resumeToast.classList.contains('show')) {
      hideToast();
    }
  });
};

