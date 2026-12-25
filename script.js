(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Scroll Progress Bar
  // --------------------------------------------------------------------------
  const scrollProgress = document.getElementById('scrollProgress');

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (scrollProgress) {
      scrollProgress.style.width = `${pct}%`;
    }
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // --------------------------------------------------------------------------
  // 2. Scroll Reveal (IntersectionObserver)
  // --------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // --------------------------------------------------------------------------
  // 3. Subtle Mouse Parallax on Hero Orbital Emblem
  // --------------------------------------------------------------------------
  const orbitalWrap = document.getElementById('orbitalWrap');
  if (orbitalWrap && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      orbitalWrap.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }, { passive: true });
  }

  // --------------------------------------------------------------------------
  // 4. Project Detail Modal
  // --------------------------------------------------------------------------
  const PROJECTS = {
    'invest-iq': {
      category: 'AI / FINTECH',
      year: '2025',
      title: 'Invest-IQ',
      desc: 'An AI-powered guide to mutual funds, market signals and financial news — built to make complex decisions feel conversational.',
      highlights: [
        'RAG pipeline over mutual fund fact sheets and live market news using Gemini.',
        'FastAPI backend with structured citation grounding and low-latency streaming.',
        'Clean React interface designed for effortless conversational exploration.'
      ],
      stack: 'React · FastAPI · Gemini · RAG'
    },
    'talk-time': {
      category: 'REAL-TIME SYSTEMS',
      year: '2023',
      title: 'Talk-Time',
      desc: 'A secure, multimedia chat experience with WebSockets, contact privacy and frictionless sharing.',
      highlights: [
        'Bi-directional WebSocket messaging with typing indicators and delivery states.',
        'Contact privacy controls and encrypted session handling.',
        'Multimedia attachment pipeline backed by MongoDB and Node.js.'
      ],
      stack: 'React · Node.js · MongoDB'
    },
    's3-clone': {
      category: 'CLOUD STORAGE',
      year: '2024',
      title: 'S3 / Clone',
      desc: 'A scalable cloud storage service for structured file management and fast retrieval.',
      highlights: [
        'Bucket-style namespace hierarchy with presigned-like access tokens.',
        'Chunked stream uploads and metadata indexing in MongoDB.',
        'RESTful Express API designed for predictable throughput.'
      ],
      stack: 'Node.js · Express · MongoDB'
    },
    'ecommerce': {
      category: 'FULL-STACK PRODUCT',
      year: '2023',
      title: 'E-Commerce',
      desc: 'A multi-seller commerce platform with carts, wishlists, addresses and payment flows.',
      highlights: [
        'Relational SQL schema supporting multi-vendor inventory and order splitting.',
        'End-to-end checkout, saved addresses, and wishlist persistence.',
        'Role-based seller dashboard for catalog and fulfillment management.'
      ],
      stack: 'JavaScript · Node.js · SQL'
    }
  };

  const projectModal = document.getElementById('projectModal');
  const closeProjectModalBtn = document.getElementById('closeProjectModal');
  const modalCategory = document.getElementById('modalCategory');
  const modalYear = document.getElementById('modalYear');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalStack = document.getElementById('modalStack');

  function openProjectModal(key) {
    const data = PROJECTS[key];
    if (!data || !projectModal) return;

    modalCategory.textContent = data.category;
    modalYear.textContent = data.year;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalStack.textContent = data.stack;
    modalHighlights.innerHTML = data.highlights.map((item) => `<div>${item}</div>`).join('');

    projectModal.classList.add('is-open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-card').forEach((card) => {
    const key = card.getAttribute('data-project');
    card.addEventListener('click', () => openProjectModal(key));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(key);
      }
    });
  });

  if (closeProjectModalBtn) {
    closeProjectModalBtn.addEventListener('click', closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  // --------------------------------------------------------------------------
  // 5. Digital Twin Interactive Modal
  // --------------------------------------------------------------------------
  const twinModal = document.getElementById('twinModal');
  const openTwinNav = document.getElementById('openTwinNav');
  const openTwinContact = document.getElementById('openTwinContact');
  const closeTwinModalBtn = document.getElementById('closeTwinModal');
  const twinMessages = document.getElementById('twinMessages');
  const twinForm = document.getElementById('twinForm');
  const twinInput = document.getElementById('twinInput');

  const TWIN_KB = {
    experience:
      "At JK Tech (08/2024 – Present), Abhinav builds event-driven NestJS microservices, REST APIs, caching layers, and V2 Angular frontend workflows. Previously, he interned at Value Research (2023–2024) building fintech workflows and an LLM-powered customer support assistant.",
    'invest-iq':
      "Invest-IQ (2025) is an AI-powered financial guide built with React, FastAPI, Gemini, and RAG — designed to make mutual funds, market signals, and financial news feel conversational.",
    stack:
      "Abhinav's core stack includes JavaScript, TypeScript, Node.js, NestJS, React, Angular, Express, WebSockets, MongoDB, PostgreSQL, Docker, Tailwind CSS, and API Design.",
    contact:
      "You can reach Abhinav at abhinavsaxena217@gmail.com, +91 826 985 7079, on LinkedIn (linkedin.com/in/abhinav-saxena-2b41a0211), or GitHub (github.com/abhinav-217)."
  };

  function openTwinModal() {
    if (!twinModal) return;
    twinModal.classList.add('is-open');
    twinModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => twinInput && twinInput.focus(), 120);
  }

  function closeTwinModal() {
    if (!twinModal) return;
    twinModal.classList.remove('is-open');
    twinModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function appendTwinMsg(text, sender) {
    if (!twinMessages) return;
    const div = document.createElement('div');
    div.className = `twin-msg twin-msg--${sender}`;
    div.textContent = text;
    twinMessages.appendChild(div);
    twinMessages.scrollTop = twinMessages.scrollHeight;
  }

  function getTwinReply(query) {
    const q = query.toLowerCase();
    if (q.includes('jk') || q.includes('work') || q.includes('experience') || q.includes('value research')) {
      return TWIN_KB.experience;
    }
    if (q.includes('invest') || q.includes('project') || q.includes('rag') || q.includes('ai')) {
      return TWIN_KB['invest-iq'];
    }
    if (q.includes('stack') || q.includes('tech') || q.includes('skill') || q.includes('react') || q.includes('nest')) {
      return TWIN_KB.stack;
    }
    if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('reach')) {
      return TWIN_KB.contact;
    }
    if (q.includes('edu') || q.includes('college') || q.includes('btech')) {
      return "Abhinav completed his BTech in Computer Science & Engineering from SSIPMT, Raipur (2020–2024) with 84%.";
    }
    return "Abhinav is a Software Developer in Bangalore specializing in Backend (NestJS, Node.js), Frontend (React, Angular), and AI/RAG systems. Try asking about his experience at JK Tech, Invest-IQ, or his tech stack!";
  }

  if (openTwinNav) openTwinNav.addEventListener('click', openTwinModal);
  if (openTwinContact) openTwinContact.addEventListener('click', openTwinModal);
  if (closeTwinModalBtn) closeTwinModalBtn.addEventListener('click', closeTwinModal);
  if (twinModal) {
    twinModal.addEventListener('click', (e) => {
      if (e.target === twinModal) closeTwinModal();
    });
  }

  document.querySelectorAll('.twin-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-q');
      appendTwinMsg(chip.textContent, 'user');
      setTimeout(() => appendTwinMsg(TWIN_KB[key] || getTwinReply(chip.textContent), 'bot'), 220);
    });
  });

  if (twinForm) {
    twinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = twinInput.value.trim();
      if (!val) return;
      appendTwinMsg(val, 'user');
      twinInput.value = '';
      setTimeout(() => appendTwinMsg(getTwinReply(val), 'bot'), 260);
    });
  }

  // Close modals on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeTwinModal();
    }
  });

  // --------------------------------------------------------------------------
  // 6. Resume Download Button + Toast
  // --------------------------------------------------------------------------
  const downloadResumeBtn = document.getElementById('downloadResumeBtn');
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', () => {
      showToast('Downloading Abhinav_Saxena_Resume.pdf...');
    });
  }
})();
