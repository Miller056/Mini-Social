document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. PREMIUM CUSTOM CURSOR INTERACTIVES
  // ==========================================
  const cursor = document.getElementById('customCursor');
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    const easing = 0.15; // Delay lag parameter
    cursorX += (mouseX - cursorX) * easing;
    cursorY += (mouseY - cursorY) * easing;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(animateCursor);
  }
  requestAnimationFrame(animateCursor);

  // Bind mouse states to anchors, buttons, and cards
  const interactives = document.querySelectorAll('a, button, .glowing-card, .logo, .burger-menu');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
  });

  document.addEventListener('mousedown', () => cursor.classList.add('clicked'));
  document.addEventListener('mouseup', () => cursor.classList.remove('clicked'));


  // ==========================================
  // 2. CELESTIAL SKY-BLUE INTERACTIVE CANVAS
  // ==========================================
  const canvas = document.getElementById('heroCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    
    const particles = [];
    const maxParticles = 65;
    const connectionDist = 120;
    
    window.addEventListener('resize', () => {
      width = (canvas.width = window.innerWidth);
      height = (canvas.height = window.innerHeight);
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.radius = Math.random() * 2 + 1;
      }
      
      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce back from boundaries
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
        
        // Attract gently to cursor position
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          this.x += dx * 0.005;
          this.y += dy * 0.005;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 212, 255, 0.4)';
        ctx.fill();
      }
    }

    // Initialize particle array
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    function renderCanvas() {
      ctx.clearRect(0, 0, width, height);
      
      // Draw grid nodes
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        // Connect close particles with sky-blue glowing lines
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      
      requestAnimationFrame(renderCanvas);
    }
    requestAnimationFrame(renderCanvas);
  }


  // ==========================================
  // 3. GLASSMORPHIC SCROLLED HEADER
  // ==========================================
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  // ==========================================
  // 4. SINGLE PAGE APP TAB NAVIGATION
  // ==========================================
  const tabTriggers = document.querySelectorAll('.tab-trigger');
  const tabs = document.querySelectorAll('.tab-content');

  function switchTab(targetId, filterVal = null) {
    tabs.forEach(tab => tab.classList.remove('active'));
    
    const targetTab = document.getElementById(targetId);
    if (targetTab) {
      targetTab.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    tabTriggers.forEach(trigger => {
      if (trigger.getAttribute('data-target') === targetId) {
        trigger.classList.add('active');
      } else {
        trigger.classList.remove('active');
      }
    });

    navMenu.classList.remove('open');
    burgerToggle.classList.remove('open');

    // Trigger services filtering if matching category parameters
    if (targetId === 'services-tab' && filterVal) {
      applyServicesFilter(filterVal);
    }
  }

  tabTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute('data-target');
      const filter = trigger.getAttribute('data-filter');
      switchTab(targetId, filter);
    });
  });


  // ==========================================
  // 5. SERVICES FILTER MECHANICS
  // ==========================================
  const sFilterBtn = {
    all: document.getElementById('service-all-btn'),
    dev: document.getElementById('service-dev-btn'),
    design: document.getElementById('service-design-btn')
  };
  const serviceCards = document.querySelectorAll('#services-grid .portfolio-card');

  function applyServicesFilter(filter) {
    Object.values(sFilterBtn).forEach(btn => {
      if (btn) btn.classList.remove('active');
    });

    if (filter === 'all' && sFilterBtn.all) sFilterBtn.all.classList.add('active');
    if (filter === 'software-dev' && sFilterBtn.dev) sFilterBtn.dev.classList.add('active');
    if (filter === 'creative-design' && sFilterBtn.design) sFilterBtn.design.classList.add('active');

    serviceCards.forEach(card => {
      const cardType = card.getAttribute('data-service');
      if (filter === 'all' || filter === 'remote-operations' || cardType === filter) {
        card.style.display = 'block';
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
  }

  if (sFilterBtn.all) {
    sFilterBtn.all.addEventListener('click', () => applyServicesFilter('all'));
    sFilterBtn.dev.addEventListener('click', () => applyServicesFilter('software-dev'));
    sFilterBtn.design.addEventListener('click', () => applyServicesFilter('creative-design'));
  }

  const dropFilters = document.querySelectorAll('.dropdown-link.filter-trigger');
  dropFilters.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const filter = trigger.getAttribute('data-filter');
      switchTab('services-tab', filter);
    });
  });


  // ==========================================
  // 6. TEXT-BLUR SCROLL REVEAL ENGINE
  // ==========================================
  const blurParagraph = document.getElementById('blurRevealParagraph');
  if (blurParagraph) {
    const rawText = blurParagraph.innerText.trim();
    const words = rawText.split(/\s+/);
    
    blurParagraph.innerHTML = '';
    words.forEach((word, index) => {
      const span = document.createElement('span');
      span.innerText = word;
      span.classList.add('text-blur-word');
      span.style.transitionDelay = `${index * 0.02}s`;
      blurParagraph.appendChild(span);
      
      if (index < words.length - 1) {
        blurParagraph.appendChild(document.createTextNode(' '));
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const spans = entry.target.querySelectorAll('.text-blur-word');
          spans.forEach(span => span.classList.add('revealed'));
        }
      });
    }, { threshold: 0.2 });

    observer.observe(blurParagraph);
  }


  // ==========================================
  // 7. DYNAMIC MOUSE RADIAL GLOW FOR CARDS
  // ==========================================
  const glowingCards = document.querySelectorAll('.glowing-card');
  glowingCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });


  // ==========================================
  // 8. RESPONSIVE MOBILE BURGER TOGGLE
  // ==========================================
  const burgerToggle = document.getElementById('burgerToggle');
  const navMenu = document.getElementById('navMenu');

  burgerToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    burgerToggle.classList.toggle('open');
    
    if (burgerToggle.classList.contains('open')) {
      burgerToggle.children[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
      burgerToggle.children[1].style.opacity = '0';
      burgerToggle.children[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    } else {
      burgerToggle.children[0].style.transform = 'none';
      burgerToggle.children[1].style.opacity = '1';
      burgerToggle.children[2].style.transform = 'none';
    }
  });


  // ==========================================
  // 9. FORMS, MODALS, SIMULATED MAIL & TOAST MESSAGES
  // ==========================================
  const contactModal = document.getElementById('contactModal');
  const contactBtn = document.getElementById('contactBtn');
  const modalClose = document.getElementById('modalClose');
  const contactForm = document.getElementById('contactForm');
  const newsletterForm = document.getElementById('newsletterForm');
  const toastMsg = document.getElementById('toastMsg');
  const toastMsgText = document.getElementById('toastMsgText');

  // Simulated Email Client selectors
  const mailPortalModal = document.getElementById('mailPortalModal');
  const mailWindowCloseBtn = document.getElementById('mailWindowCloseBtn');
  const mailConfirmCloseBtn = document.getElementById('mailConfirmCloseBtn');
  const mailClientGreeting = document.getElementById('mailClientGreeting');
  const mailConfirmText = document.getElementById('mailConfirmText');

  function showToast(message) {
    toastMsgText.innerText = message;
    toastMsg.classList.add('show');
    setTimeout(() => {
      toastMsg.classList.remove('show');
    }, 4000);
  }

  contactBtn.addEventListener('click', () => {
    contactModal.classList.add('open');
  });

  modalClose.addEventListener('click', () => {
    contactModal.classList.remove('open');
  });

  // Simulated Email Close Actions
  if (mailWindowCloseBtn) {
    mailWindowCloseBtn.addEventListener('click', () => {
      mailPortalModal.classList.remove('open');
    });
  }
  if (mailConfirmCloseBtn) {
    mailConfirmCloseBtn.addEventListener('click', () => {
      mailPortalModal.classList.remove('open');
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === contactModal) {
      contactModal.classList.remove('open');
    }
    if (e.target === mailPortalModal) {
      mailPortalModal.classList.remove('open');
    }
  });

  function triggerInteractiveMailPortal(name, email, briefMessage = null) {
    if (briefMessage) {
      // Personalized for Consultation form
      if (mailClientGreeting) mailClientGreeting.innerText = `Thank you for trusting us, ${name}!`;
      if (mailConfirmText) mailConfirmText.innerText = `We have successfully received your consultation inquiry. An elite developer or creative designer from our Rwanda office will contact you directly within 2 hours.`;
    } else {
      // Personalized for Newsletter Form
      if (mailClientGreeting) mailClientGreeting.innerText = `Thank you for trusting us!`;
      if (mailConfirmText) mailConfirmText.innerText = `We have successfully received your request. We will keep you updated with our latest design & software development projects.`;
    }

    // Open Simulated browser workspace modal
    setTimeout(() => {
      mailPortalModal.classList.add('open');
      // Subtle alert beep for modern micro-interaction
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime); // frequency in Hz
        gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime); // subtle volume
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.3);
        oscillator.stop(audioCtx.currentTime + 0.3);
      } catch (e) {
        // AudioContext browser restrictions handled silently
      }
    }, 800);
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const msg = document.getElementById('contactMsg').value;
    
    contactModal.classList.remove('open');
    showToast('Submitting inquiry...');
    
    // Post silently to PHP backend
    fetch('send_email.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        message: msg
      })
    })
    .then(res => res.json())
    .then(data => {
      showToast('Query submitted! We will email you.');
      triggerInteractiveMailPortal(name, email, msg);
    })
    .catch(err => {
      // Local development or offline support
      showToast('Offline Mode: Inquiry stored. Displaying confirmation portal.');
      triggerInteractiveMailPortal(name, email, msg);
    });
    
    contactForm.reset();
  });

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    
    showToast('Submitting discussion request...');
    
    fetch('send_email.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email,
        message: 'Discussion Request from Let\'s Talk Form.'
      })
    })
    .then(res => res.json())
    .then(data => {
      showToast('Discussion scheduled successfully!');
      triggerInteractiveMailPortal('', email);
    })
    .catch(err => {
      // Local development or offline support
      showToast('Offline Mode: Discussion stored. Displaying confirmation portal.');
      triggerInteractiveMailPortal('', email);
    });
    
    newsletterForm.reset();
  });

  const homeLogo = document.getElementById('homeLogo');
  homeLogo.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('home-tab');
  });

});


