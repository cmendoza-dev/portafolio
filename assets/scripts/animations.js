/* ============================================
   ANIMATIONS.JS
   Scroll Reveal + Active Nav + Project Modal System
   ============================================ */

/* ---- Data de proyectos para el modal ---- */
const projectsData = {
  virtuallook: {
    title: "VirtualLook",
    category: "Mobile • AI",
    description: "Aplicación móvil interactiva con Inteligencia Artificial que permite seleccionar y probar prendas textiles en tiempo real sobre la silueta del usuario, disminuyendo las devoluciones en e-commerce.",
    impact: "Reduce devoluciones en e-commerce un 35%.",
    image: "./assets/Modelo.jpeg",
    imageAlt: "VirtualLook - Probador virtual con IA",
    tech: ["Flutter", "Gemini API", "Firebase", "Railway"],
    features: [
      { icon: "smart_toy", title: "IA en tiempo real", desc: "Gemini API para detección de pose" },
      { icon: "phone_android", title: "Mobile-first", desc: "Optimizado para Flutter" },
      { icon: "trending_down", title: "Reducción de returns", desc: "35% menos devoluciones" }
    ],
    links: [
      { label: "Ver Demo en Video", icon: "play_arrow", type: "video", src: "assets/virtual-look.mp4" }
    ]
  },
  enlazaqr: {
    title: "Enlaza QR",
    category: "Front-End • SaaS",
    description: "Plataforma SaaS para gestión de códigos QR con analíticas en tiempo real, generación corporativa y personalización de estilos visuales. En producción con clientes activos.",
    impact: "Plataforma en producción activa.",
    image: "./assets/enlazaqr.png",
    imageAlt: "Enlaza QR - Dashboard de analíticas",
    tech: ["Astro.js", "Cloudflare", "Tailwind CSS", "Stitch"],
    features: [
      { icon: "qr_code", title: "Generación QR", desc: "Códigos personalizados corporativos" },
      { icon: "analytics", title: "Analíticas", desc: "Escaneos en tiempo real" },
      { icon: "palette", title: "Personalización", desc: "Estilos visuales a medida" }
    ],
    links: [
      { label: "Visitar sitio", icon: "open_in_new", url: "https://enlazaqr.com/" }
    ]
  },
  aepn: {
    title: "Sistema de Gestión AEPN",
    category: "Backend • Administrativo",
    description: "Software institucional para control de miembros, registro de asistencia, administración de archivos y reportes estadísticos exportables para gestión parroquial.",
    impact: "Optimizó procesos administrativos en un 50%.",
    image: "./assets/aenp.png",
    imageAlt: "Sistema de Gestión AEPN - Dashboard",
    tech: ["Laravel", "PostgreSQL", "Railway", "Reportes PDF"],
    features: [
      { icon: "groups", title: "Gestión de miembros", desc: "Control y registro completo" },
      { icon: "event_available", title: "Asistencia", desc: "Seguimiento automático" },
      { icon: "description", title: "Reportes", desc: "Exportación estadística PDF" }
    ],
    links: [
      { label: "Solicitar Demo", icon: "visibility", url: "#contacto" }
    ]
  },
  fooddelivery: {
    title: "Food Delivery App",
    category: "Académico • Tecsup",
    description: "Aplicación móvil de catálogo culinario y pedidos en línea con experiencia de usuario interactiva, cálculo de geolocalización para entregas, carrito de compras dinámico y panel de confirmación instantánea.",
    impact: "Proyecto académico con arquitectura fullstack completa.",
    image: "./assets/projectFoodDelivery.png",
    imageAlt: "Food Delivery App - Catálogo culinario",
    tech: ["Flutter", "Node.js", "PostgreSQL"],
    features: [
      { icon: "location_on", title: "Geolocalización", desc: "Cálculo de rutas de entrega" },
      { icon: "shopping_cart", title: "Carrito dinámico", desc: "Gestión de pedidos en tiempo real" },
      { icon: "restaurant", title: "Catálogo", desc: "Cocina peruana gourmet" }
    ],
    links: [
      { label: "Ver en GitHub", icon: "code", url: "https://github.com/cmendoza-dev" }
    ]
  }
};

(() => {
  /* ---- 1. Scroll Reveal ---- */
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
  );
  revealElements.forEach((el) => observer.observe(el));

  /* ---- 2. Active Nav ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[data-path]');
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const isActive = link.getAttribute('data-path') === id;
            link.classList.toggle('bg-primary', isActive);
            link.classList.toggle('text-on-primary', isActive);
            link.classList.toggle('font-semibold', isActive);
            link.classList.toggle('rounded-lg', isActive);
          });
        }
      });
    },
    { threshold: 0.35, rootMargin: '-80px 0px -50% 0px' }
  );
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

  /* ---- 4. Project Modal System ---- */
  const modal = document.getElementById('project-modal');
  const modalOverlay = modal?.querySelector('.modal-overlay-inner');
  const modalContent = modal?.querySelector('.modal-content-inner');
  const closeBtn = document.getElementById('close-project-modal');

  const openProjectModal = (projectId) => {
    const data = projectsData[projectId];
    if (!data || !modal) return;

    // Populate
    document.getElementById('modal-image').src = data.image;
    document.getElementById('modal-image').alt = data.imageAlt;
    document.getElementById('modal-category').textContent = data.category;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-impact').textContent = data.impact;
    document.getElementById('modal-description').textContent = data.description;

    // Features
    const featuresContainer = document.getElementById('modal-features');
    featuresContainer.innerHTML = data.features.map(f => `
      <div class="p-space-sm rounded-lg bg-surface-container-high/70 flex flex-col gap-1">
        <div class="flex items-center gap-space-xs">
          <span class="material-symbols-outlined text-[20px] text-primary">${f.icon}</span>
          <span class="font-label-code text-label-code text-on-surface font-semibold">${f.title}</span>
        </div>
        <p class="font-body-sm text-body-sm text-on-surface-variant">${f.desc}</p>
      </div>
    `).join('');

    // Tech tags
    const techContainer = document.getElementById('modal-tech');
    techContainer.innerHTML = data.tech.map(t => `
      <span class="px-space-sm py-1 rounded-full bg-surface-container-high font-label-code text-label-code text-primary">${t}</span>
    `).join('');

    // Links
    const linksContainer = document.getElementById('modal-links');
    linksContainer.innerHTML = data.links.map(l => {
      if (l.type === 'video') {
        return `<button class="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-primary text-on-primary font-label-code text-label-code font-bold hover:brightness-110 transition-all shadow-sm shimmer-btn" onclick="document.getElementById('project-modal-video').classList.remove('hidden'); this.classList.add('hidden');">
          <span class="material-symbols-outlined text-[18px]">${l.icon}</span>
          <span>${l.label}</span>
        </button>`;
      }
      return `<a class="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface-container-high text-on-surface font-label-code text-label-code hover:bg-surface-container-highest transition-all shadow-sm" href="${l.url}" ${l.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
        <span class="material-symbols-outlined text-[18px] text-primary">${l.icon}</span>
        <span>${l.label}</span>
      </a>`;
    }).join('');

    // Show modal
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

  // Bind triggers
  document.querySelectorAll('[data-project]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openProjectModal(btn.getAttribute('data-project'));
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('modal-overlay-inner')) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) closeProjectModal();
  });

  /* ---- 5. Contact form ---- */
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.classList.remove('hidden');
      feedback.classList.add('flex');
      form.reset();
      setTimeout(() => {
        feedback.classList.add('hidden');
        feedback.classList.remove('flex');
      }, 4000);
    });
  }
})();