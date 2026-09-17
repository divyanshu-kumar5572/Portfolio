if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.addEventListener('load', () => {
  window.scrollTo(0, 0);
});
const siteHeader = document.querySelector('header');
const updateHeaderOnScroll = () => {
  siteHeader?.classList.toggle('is-scrolled', window.scrollY > 8);
};
window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !window.matchMedia('(pointer: coarse)').matches) {
  let pointerFrame;
  let pointerPosition = { x: 50, y: 20 };
  let targetPosition = pointerPosition;

  const updateCursorGlow = () => {
    pointerFrame = undefined;
    pointerPosition.x += (targetPosition.x - pointerPosition.x) * 0.12;
    pointerPosition.y += (targetPosition.y - pointerPosition.y) * 0.12;
    document.documentElement.style.setProperty('--cursor-x', `${pointerPosition.x}%`);
    document.documentElement.style.setProperty('--cursor-y', `${pointerPosition.y}%`);

    if (Math.abs(targetPosition.x - pointerPosition.x) > 0.05 || Math.abs(targetPosition.y - pointerPosition.y) > 0.05) {
      pointerFrame = requestAnimationFrame(updateCursorGlow);
    }
  };

  window.addEventListener('pointermove', event => {
    targetPosition = {
      x: (event.clientX / window.innerWidth) * 100,
      y: (event.clientY / window.innerHeight) * 100
    };
    if (!pointerFrame) {
      pointerFrame = requestAnimationFrame(updateCursorGlow);
    }
  }, { passive: true });
}
/**
 * =======================================
 * PROJECT DATA
 * =======================================
 * This is the single source of truth for the project data.
 * It is an array of objects, where each object represents a project.
 */
const projects = [
  {
    title: "Portfolio Project (This Website!)",
    description: "A responsive personal portfolio built from scratch using HTML, CSS, and vanilla JavaScript. Features a dynamic theme switcher and is populated by a JavaScript data structure.",
    imageUrl: "images/project-placeholder-1.jpg",
    stack: ["HTML", "CSS", "JavaScript"],
    problemSolution: "Problem: present work and contact details in one clear place. Solution: a fast, responsive portfolio with accessible navigation and theme persistence.",
    liveUrl: "https://your-live-site.com", 
    codeUrl: "https://github.com/your-username/your-repo-name" 
  },
  {
    title: "E-commerce Website Concept",
    description: "A concept design and front-end implementation for an e-commerce platform. Focused on a clean UI, responsive product grids, and a streamlined checkout process using modern CSS techniques.",
    imageUrl: "./images/project-placeholder-2.jpg", 
    stack: ["HTML", "CSS Grid", "JavaScript"],
    problemSolution: "Problem: make product discovery feel simple on smaller screens. Solution: a responsive storefront concept built around clear product grids and focused checkout flows.",
    liveUrl: "#", 
    codeUrl: "https://github.com/your-username/ecommerce-repo" 
  },
  {
    title: "Task Management App",
    description: "A client-side task management application built with vanilla JavaScript. Allows users to add, edit, delete, and mark tasks as complete, with all data saved to localStorage.",
    imageUrl: "./images/project-placeholder-3.jpg", 
    stack: ["JavaScript", "LocalStorage", "HTML", "CSS"],
    problemSolution: "Problem: keep everyday tasks organized without a complex setup. Solution: a browser-based task manager that saves tasks locally and supports completion tracking.",
    liveUrl: "#",
    codeUrl: "https://github.com/your-username/task-app-repo" 
  }
];
const themeToggle = document.querySelector('#theme-toggle');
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
        <p class="project-description">${project.description}</p>
        <ul class="project-tech-stack" aria-label="Technology stack">${project.stack.map(technology => `<li>${technology}</li>`).join('')}</ul>
        ${modal ? `<p class="project-problem-solution">${project.problemSolution}</p>` : ''}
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
  const scrollToProject = (direction) => {
    const currentIndex = Math.round(carousel.scrollLeft / carousel.clientWidth);
    const nextIndex = Math.max(0, Math.min(projects.length - 1, currentIndex + direction));
    carousel.scrollTo({ left: nextIndex * carousel.clientWidth, behavior: 'smooth' });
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
    scrollToProject(-1);
  });
  modal.querySelector('[data-carousel-next]').addEventListener('click', () => {
    scrollToProject(1);
  });
  carousel.addEventListener('scroll', updateStatus, { passive: true });
  updateStatus();
  return { modal, closeModal, closeButton, carousel, updateStatus };
};
/**.
 * 
 * 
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
      <span>View All</span>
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
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeToggleLabel(newTheme);
  themeStatus.textContent = `Theme switched to ${newTheme} mode.`;
});
(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'dark') {
      themeToggle.checked = true;
    }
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
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('nav-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  initResumeDownload();
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const submitButton = contactForm.querySelector('button[type="submit"]');
      formStatus.innerHTML = 'Sending...';
      formStatus.className = 'info'; 
      formStatus.style.display = 'block';
      submitButton.disabled = true;
      fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
      }).then(response => {
        if (response.ok) {
          formStatus.innerHTML = "Thank you! Your message has been sent.";
          formStatus.className = 'success';
          contactForm.reset();
        } else {
          response.json().then(data => {
            if (Object.hasOwn(data, 'errors')) {
              formStatus.innerHTML = data["errors"].map(error => error["message"]).join(", ");
            } else {
              formStatus.innerHTML = "Oops! Something went wrong. Please try again later.";
            }
            formStatus.className = 'error';
          })
        }
      }).catch(error => {
        formStatus.innerHTML = "Oops! A network error occurred. Please check your connection and try again.";
        formStatus.className = 'error';
      }).finally(() => {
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
      const downloadLink = document.createElement('a');
      downloadLink.href = 'output/pdf/DivyanshuResume.pdf';
      downloadLink.download = 'DivyanshuResume.pdf';
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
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
      setTimeout(hideToast, 400);
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && resumeToast && resumeToast.classList.contains('show')) {
      hideToast();
    }
  });
};
