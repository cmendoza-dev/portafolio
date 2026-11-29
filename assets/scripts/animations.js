/* ============================================
   ANIMATIONS.JS v5.0 — Premium Interactions
   Cursor Glow + Magnetic + Tilt + Counters
   ============================================ */

const projectsData = {
  virtuallook: {
    title: "VirtualLook",
    category: "Mobile • AI",
    description: "Aplicación móvil interactiva con IA que permite probar prendas textiles en tiempo real sobre la silueta del usuario, disminuyendo devoluciones en e-commerce.",
    impact: "Reduce devoluciones en e-commerce un 35%",
    image: "./assets/Modelo.jpeg",
    imageAlt: "VirtualLook - Probador virtual con IA",
    tech: ["Flutter", "Gemini API", "Firebase", "Railway"],
    features: [
      { icon: "smart_toy", title: "IA en tiempo real", desc: "Gemini API para detección de pose" },
      { icon: "phone_android", title: "Mobile-first", desc: "Optimizado para Flutter" },
      { icon: "trending_down", title: "Menos devoluciones", desc: "35% reducción en returns" }
    ],
    links: [{ label: "Ver Demo en Video", icon: "play_arrow", type: "video", src: "assets/virtual-look.mp4" }]
  },
  enlazaqr: {
    title: "Enlaza QR",
    category: "SaaS • Front-End",
    description: "Plataforma SaaS para gestión de códigos QR con analíticas en tiempo real, generación corporativa y personalización de estilos visuales. En producción con clientes activos.",
    impact: "Plataforma en producción activa",
    image: "./assets/enlazaqr.png",
    imageAlt: "Enlaza QR Dashboard",
    tech: ["Astro.js", "Cloudflare", "Tailwind CSS", "Stitch"],
    features: [
      { icon: "qr_code", title: "Generación QR", desc: "Códigos personalizados" },
      { icon: "analytics", title: "Analíticas", desc: "Escaneos en tiempo real" },
      { icon: "palette", title: "Personalización", desc: "Estilos a medida" }
    ],
    links: [{ label: "Visitar sitio en vivo", icon: "open_in_new", url: "https://enlazaqr.com/" }]
  },
  aepn: {
    title: "Sistema de Gestión AEPN",
    category: "Backend • Administrativo",
    description: "Software institucional para control de miembros, registro de asistencia, administración de archivos y reportes estadísticos exportables.",
    impact: "Optimizó procesos administrativos en un 50%",
    image: "./assets/aenp.png",
    imageAlt: "Sistema AEPN Dashboard",
    tech: ["Laravel", "PostgreSQL", "Railway", "Reportes PDF"],
    features: [
      { icon: "groups", title: "Gestión de miembros", desc: "Control completo" },
      { icon: "event_available", title: "Asistencia", desc: "Seguimiento automático" },
      { icon: "description", title: "Reportes", desc: "Exportación PDF" }
    ],
    links: [{ label: "Ver Screenshots", icon: "image", url: "#contacto" }]
  },
  fooddelivery: {
    title: "Food Delivery App",
    category: "Académico • Tecsup",
    description: "App móvil de catálogo culinario y pedidos en línea con geolocalización, carrito dinámico y panel de confirmación instantánea.",
    impact: "Proyecto académico con arquitectura fullstack completa",
    image: "./assets/projectFoodDelivery.png",
    imageAlt: "Food Delivery App",
    tech: ["Flutter", "Node.js", "PostgreSQL"],
    features: [
      { icon: "location_on", title: "Geolocalización", desc: "Cálculo de rutas" },
      { icon: "shopping_cart", title: "Carrito dinámico", desc: "Gestión en tiempo real" },
      { icon: "restaurant", title: "Catálogo", desc: "Cocina peruana gourmet" }
    ],
    links: [{ label: "Ver en GitHub", icon: "code", url: "https://github.com/cmendoza-dev" }]
  }
};

(() => {
  /* ---- 1. Scroll Reveal ---- */
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  revealElements.forEach((el) => observer.observe(el));

  /* ---- 2. Active Nav ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[data-path]');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isActive = link.getAttribute('data-path') === id;
          link.classList.toggle('bg-primary', isActive);
          link.classList.toggle('text-on-primary', isActive);
          link.classList.toggle('font-semibold', isActive);
          link.classList.toggle('shadow-md', isActive);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' });
  sections.forEach((sec) => navObserver.observe(sec));

  /* ---- 3. Terminal typing ---- */
  const terminalLines = document.querySelectorAll('[data-terminal-line]');
  terminalLines.forEach((line, index) => {
    line.style.opacity = '0';
    setTimeout(() => {
      line.style.transition = 'opacity 0.4s ease';
      line.style.opacity = '1';
    }, 500 + index * 300);
  });

  /* ---- 4. Cursor Glow Follower ---- */
  const cursorGlow = document.querySelector('.cursor-glow');
  if (cursorGlow && window.matchMedia('(min-width: 769px)').matches) {
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    const animateGlow = () => {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      cursorGlow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateGlow);
    };
    animateGlow();
  }

  /* ---- 5. Magnetic Buttons ---- */
  const magneticElements = document.querySelectorAll('.magnetic');
  magneticElements.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const strength = 0.25;
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
    });
  });

  /* ---- 6. 3D Card Tilt ---- */
  const tiltCards = document.querySelectorAll('.card-tilt');
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  /* ---- 7. Number Counters ---- */
  const counters = document.querySelectorAll('[data-counter]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-counter'));
        const suffix = el.getAttribute('data-suffix') || '';
        const prefix = el.getAttribute('data-prefix') || '';
        let current = 0;
        const duration = 1800;
        const startTime = performance.now();
        const animate = (now) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          current = Math.floor(easeOut * target);
          el.textContent = prefix + current + suffix;
          if (progress < 1) requestAnimationFrame(animate);
          else el.textContent = prefix + target + suffix;
        };
        requestAnimationFrame(animate);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => counterObserver.observe(c));

  /* ---- 8. Scroll Progress Bar ---- */
  const progressBar = document.querySelector('.scroll-progress');
  const updateProgress = () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    if (progressBar) progressBar.style.width = progress + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });

  /* ---- 9. Scroll to Top Button ---- */
  const scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 600) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }, { passive: true });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- 10. Project Modal ---- */
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('close-project-modal');

  const openProjectModal = (projectId) => {
    const data = projectsData[projectId];
    if (!data || !modal) return;

    document.getElementById('modal-image').src = data.image;
    document.getElementById('modal-image').alt = data.imageAlt;
    document.getElementById('modal-category').textContent = data.category;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-impact').textContent = data.impact;
    document.getElementById('modal-description').textContent = data.description;

    const featuresContainer = document.getElementById('modal-features');
    featuresContainer.innerHTML = data.features.map(f => `
      <div class="p-space-sm rounded-lg bg-surface-container-low border border-outline-variant/30 flex flex-col gap-1">
        <div class="flex items-center gap-space-xs">
          <span class="material-symbols-outlined text-[20px] text-primary">${f.icon}</span>
          <span class="font-label-code text-label-code text-on-surface font-semibold">${f.title}</span>
        </div>
        <p class="font-body-sm text-body-sm text-on-surface-variant">${f.desc}</p>
      </div>
    `).join('');

    const techContainer = document.getElementById('modal-tech');
    techContainer.innerHTML = data.tech.map(t => `
      <span class="px-space-sm py-1 rounded-full bg-primary/10 font-label-code text-label-code text-primary">${t}</span>
    `).join('');

    const linksContainer = document.getElementById('modal-links');
    linksContainer.innerHTML = data.links.map(l => {
      if (l.type === 'video') {
        return `<button class="shimmer-btn glow-primary inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-primary text-on-primary font-label-code text-label-code font-bold hover:brightness-110 transition-all" onclick="document.getElementById('project-modal-video').classList.remove('hidden'); this.classList.add('hidden');">
          <span class="material-symbols-outlined text-[18px]">${l.icon}</span><span>${l.label}</span></button>`;
      }
      return `<a class="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface-container-high text-on-surface font-label-code text-label-code hover:bg-surface-container-highest transition-all shadow-sm" href="${l.url}" ${l.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
        <span class="material-symbols-outlined text-[18px] text-primary">${l.icon}</span><span>${l.label}</span></a>`;
    }).join('');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    if (closeBtn) closeBtn.focus();
  };

  const closeProjectModal = () => {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
    const video = document.getElementById('project-modal-video');
    if (video) {
      video.classList.add('hidden');
      const v = video.querySelector('video');
      if (v) { v.pause(); v.currentTime = 0; }
    }
  };

  document.querySelectorAll('[data-project]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openProjectModal(btn.getAttribute('data-project'));
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) closeProjectModal();
  });

  /* ---- 11. Contact form ---- */
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.classList.remove('hidden');
      feedback.classList.add('flex');
      form.reset();
      setTimeout(() => { feedback.classList.add('hidden'); feedback.classList.remove('flex'); }, 4000);
    });
  }
})();