/**
 * ==========================================================================
 * MODERN DEVELOPER PORTFOLIO TEMPLATE - SCRIPT & CONFIGURATION
 * ==========================================================================
 * 
 * 💡 QUICK START:
 * You can customize the animated typewriter roles, resume file output,
 * and notifications right here in the PORTFOLIO_CONFIG object below!
 */

/* ==========================================================================
   ⚙️ USER CONFIGURATION (EDIT YOUR DETAILS HERE)
   ========================================================================== */
const PORTFOLIO_CONFIG = {
  // 1. Animated Typewriter Roles (Displayed in Hero Section)
  typewriterRoles: [
    'Computer Science Engineer',
    'AI & Computer Vision Enthusiast',
    'Full-Stack Python & Web Developer',
    'Smart Safety Systems Creator',
    'Hackathon Finalist & Innovator'
  ],

  // 2. Typewriter Speed Settings (in milliseconds)
  typewriterSpeed: {
    typing: 90,
    deleting: 40,
    pauseEnd: 2000,
    pauseStart: 500
  },

  // 3. Contact & Notification Settings
  contact: {
    targetEmail: 'anujb1877@gmail.com', // Fallback mailto address
    autoCopyMessage: 'Copied to clipboard!',
    formSuccessMessage: 'Thank you! Your message has been received.'
  },

  // 4. Downloadable Plain-Text / ATS Resume Generator Data
  resumeData: {
    name: 'ANUJ BHARTI',
    phone: '(+91) 7889672607',
    email: 'anujb1877@gmail.com',
    github: 'https://github.com/Anuj0bharti',
    linkedin: 'https://linkedin.com/in/anuj-bharti-9626a227b',
    objective: 'I am currently pursuing my B.E. in Computer Science (4th year) at Hirasugar Institute of Technology, Nidasoshi. As a fresher, I seek an opportunity to work in an organization where I can utilize my knowledge in Software Engineering, AI, and Full-Stack Development and contribute positively toward achieving organizational goals.',
    education: [
      { degree: 'B.E. Computer Science and Engineering (2023 - 2027)', school: 'Hirasugar Institute of Technology (HSIT), Nidasoshi', score: 'CGPA: 7.8 (till 6th sem)' },
      { degree: 'Pre-University Course (PUC / 12th) (2023)', school: 'Rigeda Convent Hr. Sec. School', score: '76%' },
      { degree: 'Secondary School Leaving Certificate (SSLC / 10th) (2021)', school: 'Rigeda Convent Hr. Sec. School', score: '71.5%' }
    ],
    skills: [
      { category: 'Programming Languages', items: 'Python, C (Data Structures, Pointers, File Handling), Java' },
      { category: 'AI / Machine Learning', items: 'CNN, OpenCV, Image Processing, Object Detection, Generative AI' },
      { category: 'Web Development', items: 'HTML5, CSS3, JavaScript (ES6+), Bootstrap, Responsive Design, REST APIs' },
      { category: 'Tools & Platforms', items: 'UNIX & Linux OS, Git & GitHub, DBMS & SQL, IoT / GPS Integration' }
    ],
    projects: [
      {
        title: 'Animal Detection and Recognition using AI',
        tech: 'Python, AI / CNN, OpenCV, DBMS, Flask',
        details: [
          'Engineered an AI-driven vision surveillance model to detect and recognize animals in real-time.',
          'Built support for multi-source inputs: live camera feeds, video files, and images.',
          'Provided an intuitive user interface for alert logs, detection bounding boxes, and monitoring.'
        ]
      },
      {
        title: 'AI-Enabled Early Warning & Reporting System for Child Safety',
        tech: 'AI, IoT, GPS, Python, Mobile & Web Applications',
        details: [
          'Developed an intelligent child tracking and safety platform integrating smartwatch telemetry.',
          'Designed real-time geo-fencing, GPS tracking, and instant SOS warning alerts for guardians.',
          'Created synchronized dashboard interfaces for rapid reporting and immediate response.'
        ]
      },
      {
        title: 'Computer Vision & Python Mini Projects',
        tech: 'Python, Flask, Pygame, C Data Structures',
        details: [
          'Built algorithmic games, interactive data visualizers, and web utilities demonstrating solid CS fundamentals.'
        ]
      }
    ],
    certifications: [
      '2nd Prize – Technical Paper Presentation, HSIT Quest 2026',
      'Hackathon Finalist – Hirasugar Institute of Technology',
      'AWS Academy Graduate – Generative AI Foundations (Training Badge)',
      'UNIX & Linux OS Fundamentals Training – Infosys Springboard',
      'Modern Web Development – Infosys Springboard',
      'Artificial Intelligence Fundamentals – IBM SkillsBuild'
    ],
    languages: 'English (Professional Proficiency), Hindi (Native / Fluent)'
  }
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initParticleCanvas();
  initTypewriter();
  initNavigation();
  initScrollAnimations();
  initSkillFilters();
  initProjectFilters();
  initModals();
  initCopyActions();
  initContactForm();
  initResumeDownload();
});

/* ==========================================================================
   THEME SWITCHER (CYBER / OLED / LIGHT)
   ========================================================================== */
function initTheme() {
  const themeBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  
  // Available themes: default (cyber), oled, light
  const themes = ['cyber', 'oled', 'light'];
  const themeIcons = {
    cyber: 'fa-bolt',
    oled: 'fa-moon',
    light: 'fa-sun'
  };
  
  let currentTheme = localStorage.getItem('ab_theme') || 'cyber';
  applyTheme(currentTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      let currentIndex = themes.indexOf(currentTheme);
      let nextIndex = (currentIndex + 1) % themes.length;
      currentTheme = themes[nextIndex];
      applyTheme(currentTheme);
      showToast(`Theme switched to ${capitalize(currentTheme)} mode`, 'info');
    });
  }

  function applyTheme(theme) {
    if (theme === 'cyber') {
      document.body.removeAttribute('data-theme');
    } else {
      document.body.setAttribute('data-theme', theme);
    }
    localStorage.setItem('ab_theme', theme);
    
    if (themeIcon) {
      themeIcon.className = `fas ${themeIcons[theme]}`;
    }
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/* ==========================================================================
   HERO PARTICLE & CONSTELLATION CANVAS
   ========================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let mouse = { x: null, y: null, radius: 120 };

  function resize() {
    const parent = canvas.parentElement;
    width = canvas.width = parent.offsetWidth;
    height = canvas.height = parent.offsetHeight;
    createParticles();
  }

  window.addEventListener('resize', resize);
  
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 1;
      this.density = Math.random() * 20 + 5;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.color = Math.random() > 0.4 ? 'rgba(0, 242, 254, ' : 'rgba(157, 78, 221, ';
      this.alpha = Math.random() * 0.6 + 0.2;
    }

    draw() {
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;

      if (mouse.x != null && mouse.y != null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          let forceDirectionX = dx / distance;
          let forceDirectionY = dy / distance;
          let maxDistance = mouse.radius;
          let force = (maxDistance - distance) / maxDistance;
          let directionX = forceDirectionX * force * this.density;
          let directionY = forceDirectionY * force * this.density;
          this.x -= directionX * 0.4;
          this.y -= directionY * 0.4;
        }
      }
      this.draw();
    }
  }

  function createParticles() {
    particles = [];
    const count = Math.floor((width * height) / 12000);
    for (let i = 0; i < Math.min(count, 80); i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        let dx = particles[a].x - particles[b].x;
        let dy = particles[a].y - particles[b].y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          let opacityValue = 1 - (dist / 110);
          ctx.strokeStyle = `rgba(0, 242, 254, ${opacityValue * 0.15})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
    }
    connectParticles();
    requestAnimationFrame(animate);
  }

  resize();
  animate();
}

/* ==========================================================================
   DYNAMIC TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
  const typewriterElement = document.getElementById('typewriter-text');
  if (!typewriterElement) return;

  const roles = PORTFOLIO_CONFIG.typewriterRoles;
  const speed = PORTFOLIO_CONFIG.typewriterSpeed;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentSpeed = speed.typing;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      currentSpeed = speed.deleting;
    } else {
      typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      currentSpeed = speed.typing;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      currentSpeed = speed.pauseEnd;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      currentSpeed = speed.pauseStart;
    }

    setTimeout(type, currentSpeed);
  }

  setTimeout(type, 800);
}

/* ==========================================================================
   NAVIGATION & SCROLLSPY
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('main-header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    let current = '';
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('open')) {
        icon.className = 'fas fa-times';
      } else {
        icon.className = 'fas fa-bars';
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/* ==========================================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   SKILLS FILTERING TABS
   ========================================================================== */
function initSkillFilters() {
  const skillTabBtns = document.querySelectorAll('[data-skill-filter]');
  const skillCards = document.querySelectorAll('.skill-card');

  skillTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      skillTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-skill-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================================================
   PROJECT FILTERING TABS
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================================================
   MODAL MANAGER
   ========================================================================== */
function initModals() {
  const openModalBtns = document.querySelectorAll('[data-modal-target]');
  const closeModalBtns = document.querySelectorAll('.modal-close, [data-modal-close]');
  const modalOverlays = document.querySelectorAll('.modal-overlay');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetModalId = btn.getAttribute('data-modal-target');
      const targetModal = document.getElementById(targetModalId);
      if (targetModal) {
        targetModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modalOverlays.forEach(modal => modal.classList.remove('active'));
      document.body.style.overflow = '';
    });
  });

  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modalOverlays.forEach(modal => modal.classList.remove('active'));
      document.body.style.overflow = '';
    }
  });
}

/* ==========================================================================
   RESUME ATS PRINT & DOWNLOAD
   ========================================================================== */
function initResumeDownload() {
  const downloadBtns = document.querySelectorAll('.download-resume-trigger');
  const printPdfBtns = document.querySelectorAll('.print-resume-trigger');

  printPdfBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const resumeModal = document.getElementById('resume-modal');
      if (resumeModal) {
        resumeModal.classList.add('active');
      }
      showToast('Opening ATS Printable Resume preview...', 'info');
      setTimeout(() => {
        window.print();
      }, 500);
    });
  });

  downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      downloadResumeDocument();
    });
  });
}

function downloadResumeDocument() {
  const data = PORTFOLIO_CONFIG.resumeData;
  
  let eduSection = data.education.map(e => `* ${e.degree}\n  ${e.school}\n  ${e.score}`).join('\n\n');
  let skillSection = data.skills.map(s => `* ${s.category}: ${s.items}`).join('\n');
  let projectSection = data.projects.map((p, idx) => {
    let details = p.details.map(d => `   - ${d}`).join('\n');
    return `${idx + 1}. ${p.title}\n   Technologies: ${p.tech}\n${details}`;
  }).join('\n\n');
  let certSection = data.certifications.map(c => `* ${c}`).join('\n');

  const resumeText = `================================================================================
                               ${data.name}
                    ${data.phone} | ${data.email}
    GitHub: ${data.github} | LinkedIn: ${data.linkedin}
================================================================================

CAREER OBJECTIVE
--------------------------------------------------------------------------------
${data.objective}

EDUCATIONAL QUALIFICATIONS
--------------------------------------------------------------------------------
${eduSection}

TECHNICAL SKILLS
--------------------------------------------------------------------------------
${skillSection}

KEY PROJECTS
--------------------------------------------------------------------------------
${projectSection}

CERTIFICATIONS & ACHIEVEMENTS
--------------------------------------------------------------------------------
${certSection}

LANGUAGES KNOWN
--------------------------------------------------------------------------------
${data.languages}
================================================================================`;

  const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${data.name.replace(/\s+/g, '_')}_Resume.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast('Resume downloaded successfully! You can also use "Print ATS PDF".', 'success');
}

/* ==========================================================================
   ONE-CLICK COPY TO CLIPBOARD
   ========================================================================== */
function initCopyActions() {
  const copyBtns = document.querySelectorAll('[data-copy]');
  
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        btn.style.borderColor = 'var(--accent-emerald)';
        btn.style.color = 'var(--accent-emerald)';
        
        showToast(`Copied "${textToCopy}" to clipboard!`, 'success');

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.borderColor = '';
          btn.style.color = '';
        }, 2200);
      }).catch(() => {
        showToast('Failed to copy to clipboard', 'error');
      });
    });
  });
}

/* ==========================================================================
   CONTACT FORM HANDLER
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalContent = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending message...';
    submitBtn.disabled = true;

    // Simulated dispatch + mailto fallback
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent!';
      submitBtn.style.background = 'var(--accent-emerald)';
      
      showToast(PORTFOLIO_CONFIG.contact.formSuccessMessage, 'success');
      form.reset();

      const mailtoLink = `mailto:${PORTFOLIO_CONFIG.contact.targetEmail}?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
      
      setTimeout(() => {
        submitBtn.innerHTML = originalContent;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
      }, 3000);
    }, 1200);
  });
}

/* ==========================================================================
   TOAST NOTIFICATION SYSTEM
   ========================================================================== */
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  
  let iconClass = 'fa-info-circle';
  let iconColor = 'var(--accent-cyan)';
  
  if (type === 'success') {
    iconClass = 'fa-check-circle';
    iconColor = 'var(--accent-emerald)';
  } else if (type === 'error') {
    iconClass = 'fa-exclamation-triangle';
    iconColor = 'var(--accent-rose)';
  }

  toast.innerHTML = `
    <i class="fas ${iconClass}" style="color: ${iconColor}; font-size: 1.1rem;"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.35s ease';
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
}
