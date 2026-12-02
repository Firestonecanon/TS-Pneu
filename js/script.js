// Smooth scrolling pour les liens de navigation
document.querySelectorAll('a[href^="#"]:not(.quote-cta)').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') {
            return;
        }

        const targetId = href.startsWith('#') ? href.slice(1) : href;

        if (!targetId || targetId === '#') {
            return;
        }

        const targetSelector = `#${targetId}`;
        const target = document.querySelector(targetSelector);

        if (!target) {
            return;
        }

        e.preventDefault();
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

function focusTireWidth() {
    const tireWidth = document.getElementById('tire-width');
    if (tireWidth) {
        tireWidth.focus({ preventScroll: true });
    }
}

document.querySelectorAll('.quote-cta').forEach(link => {
    link.addEventListener('click', event => {
        const target = document.getElementById('demande-devis');
        if (!target) {
            return;
        }

        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        focusTireWidth();
    });
});

function focusTireWidthForContactHash() {
    if (window.location.hash === '#demande-devis') {
        window.requestAnimationFrame(focusTireWidth);
    }
}

document.addEventListener('DOMContentLoaded', focusTireWidthForContactHash);
window.addEventListener('load', focusTireWidthForContactHash, { once: true });
window.addEventListener('hashchange', focusTireWidthForContactHash);

function getTireConfigSummary() {
    const width = document.getElementById('tire-width')?.value || '205';
    const height = document.getElementById('tire-height')?.value || '55';
    const diameter = document.getElementById('tire-diameter')?.value || 'R16';
    const quantity = document.getElementById('tire-quantity')?.value || '2 pneus';
    const season = document.querySelector('input[name="season"]:checked')?.value || '🌧️ 4 Saisons';
    const tireRange = document.querySelector('input[name="tire-range"]:checked')?.value || 'Qualité (ex: Nexen)';
    const delay = document.querySelector('input[name="tire-delay"]:checked')?.value || '🌿 Tarif Éco (3-4 jours ouvrés)';

    return {
        width,
        height,
        diameter,
        quantity,
        season,
        tireRange,
        delay
    };
}

function buildTireSummaryText(config = getTireConfigSummary()) {
    return `Bonjour TS PNEUS, demande de devis pour ${config.quantity} ${config.width}/${config.height} ${config.diameter} ${config.season} - Gamme ${config.tireRange} - ${config.delay}.`;
}

function updateTireConfig() {
    const config = getTireConfigSummary();
    const hiddenConfig = document.getElementById('tire-config');
    const messageField = document.getElementById('message');
    const whatsappText = buildTireSummaryText(config);

    if (hiddenConfig) {
        hiddenConfig.value = whatsappText;
    }

    if (messageField && !messageField.value.trim()) {
        messageField.value = whatsappText;
    }

    const whatsappLinks = document.querySelectorAll('.whatsapp-btn, .btn-whatsapp, .floating-whatsapp');
    whatsappLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.includes('wa.me/33664869951')) {
            link.href = `https://wa.me/33664869951?text=${encodeURIComponent(whatsappText)}`;
        }
    });
}

// Gestion du formulaire de contact
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function() {
        const hiddenConfig = document.getElementById('tire-config');
        const messageField = document.getElementById('message');

        if (hiddenConfig && hiddenConfig.value) {
            if (messageField && !messageField.value.trim()) {
                messageField.value = hiddenConfig.value;
            }
        }

        const submitBtn = this.querySelector('.submit-btn');
        if (submitBtn) {
            submitBtn.textContent = 'Envoi en cours...';
            submitBtn.disabled = true;
        }
    });
}

const tireControls = document.querySelectorAll('#tire-width, #tire-height, #tire-diameter, #tire-quantity, input[name="season"], input[name="tire-range"], input[name="tire-delay"]');
if (tireControls.length) {
    tireControls.forEach(control => {
        control.addEventListener('change', updateTireConfig);
    });
}

window.addEventListener('DOMContentLoaded', updateTireConfig);

// Validation en temps réel des champs email
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            const email = this.value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (email && !emailRegex.test(email)) {
                this.style.borderColor = '#dc3545';
            } else {
                this.style.borderColor = '#dee2e6';
            }
        });
    }

    const techVideo = document.querySelector('.tech-video');
    if (techVideo) {
        techVideo.muted = true;
        techVideo.play().catch(() => {});
    }
});

// Animation des éléments au scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .feature, .contact-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.8) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialisation des animations
document.addEventListener('DOMContentLoaded', function() {
    // Style initial pour l'animation
    const animatedElements = document.querySelectorAll('.service-card, .feature, .contact-item');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Déclenchement des animations
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);
});

// Gestion du menu mobile (responsive)
function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    if (!nav || !menuBtn) return;

    const isOpen = nav.classList.toggle('mobile-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
}

document.addEventListener('DOMContentLoaded', function() {
    const nav = document.querySelector('.nav');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    if (!nav || !menuBtn) return;

    menuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMobileMenu();
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                nav.classList.remove('mobile-open');
                menuBtn.setAttribute('aria-expanded', 'false');
                menuBtn.setAttribute('aria-label', 'Ouvrir le menu');
            }
        });
    });

    document.addEventListener('click', function(event) {
        if (window.innerWidth > 768) return;
        if (!nav.contains(event.target) && !menuBtn.contains(event.target)) {
            nav.classList.remove('mobile-open');
            menuBtn.setAttribute('aria-expanded', 'false');
            menuBtn.setAttribute('aria-label', 'Ouvrir le menu');
        }
    });
});

const brandGroups = {
    premium: {
        title: 'Marques Premium',
        description: 'Leaders technologiques mondiaux, performances et sécurité maximales.',
        brands: ['Michelin', 'Continental', 'Bridgestone', 'Goodyear', 'Pirelli', 'Dunlop', 'Hankook', 'Yokohama']
    },
    quality: {
        title: 'Gamme Qualité / Quality',
        description: 'Excellent rapport longévité / prix, marques filiales de grands groupes ou reconnues.',
        brands: ['Nexen', 'Kumho', 'Falken', 'Uniroyal', 'Nankang', 'Firestone', 'Kleber', 'Barum', 'BFGoodrich', 'Fulda', 'Semperit', 'Toyo', 'Vredestein', 'Avon', 'Maxxis', 'Nokian Tyres']
    },
    budget: {
        title: '1er Prix / Budget (Économique)',
        description: 'Maîtrise du budget sans compromis sur les normes européennes obligatoires.',
        brands: ['Tourador', 'Triangle', 'Linglong', 'Westlake', 'Tracmax', 'Goodride', 'Arivo', 'Hifly', 'Imperial', 'Minerva', 'Rotalla', 'Sailun', 'Landsail', 'Zeta']
    }
};

function openBrandModal(groupKey) {
    const modal = document.getElementById('brandModal');
    const title = document.getElementById('brandModalTitle');
    const description = document.getElementById('brandModalDescription');
    const list = document.getElementById('brandModalList');

    if (!modal || !title || !description || !list || !brandGroups[groupKey]) return;

    const data = brandGroups[groupKey];
    title.textContent = data.title;
    description.textContent = data.description;
    list.innerHTML = data.brands.map(brand => `<span>${brand}</span>`).join('');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeBrandModal() {
    const modal = document.getElementById('brandModal');
    if (!modal) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('brandModal');
    const closeButton = document.querySelector('.brand-modal-close');
    const backdrop = document.querySelector('.brand-modal-backdrop');
    const brandCards = document.querySelectorAll('.brand-card');

    brandCards.forEach(card => {
        const trigger = () => openBrandModal(card.dataset.brandGroup);
        card.addEventListener('click', trigger);
        card.addEventListener('keydown', function(event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                trigger();
            }
        });
    });

    if (closeButton) {
        closeButton.addEventListener('click', closeBrandModal);
    }

    if (backdrop) {
        backdrop.addEventListener('click', closeBrandModal);
    }

    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeBrandModal();
            }
        });
    }

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
            closeBrandModal();
        }
    });
});

// Carrousel de la galerie
const galleryImages = [
    '20230922_105758.jpg',
    '20230922_105807.jpg',
    '20250731_142616.jpg',
    '20250829_013645.jpg',
    '20250923_225209.jpg',
    '20251019_180729.jpg',
    '20251107_112003.jpg',
    '20251114_001101.jpg',
    '20260506_103852.jpg',
    '20260507_194504.jpg',
    '20260509_192621.jpg',
    '20260522_210318.jpg',
    '20260602_105938.jpg'
];

document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.gallery-slider');
    if (!slider) return;

    const slideTrack = document.getElementById('gallery-slide-track');
    const dotsContainer = document.getElementById('gallery-dots');
    const prevButton = slider.querySelector('.gallery-arrow.prev');
    const nextButton = slider.querySelector('.gallery-arrow.next');

    if (!slideTrack || !dotsContainer) return;

    const slides = [];
    galleryImages.forEach((imageName, index) => {
        const slide = document.createElement('div');
        slide.className = 'gallery-slide' + (index === 0 ? ' is-active' : '');
        slide.setAttribute('aria-hidden', index === 0 ? 'false' : 'true');

        const img = document.createElement('img');
        img.src = `images/${imageName}`;
        img.alt = `Atelier TS Pneu - photo ${index + 1}`;
        slide.appendChild(img);
        slideTrack.appendChild(slide);
        slides.push(slide);

        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'gallery-dot' + (index === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', `Afficher la slide ${index + 1}`);
        dot.dataset.index = String(index);
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.querySelectorAll('.gallery-dot'));
    let currentIndex = 0;
    let autoRotate = null;

    function showSlide(index) {
        if (!slides.length) return;

        currentIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === currentIndex;
            slide.classList.toggle('is-active', isActive);
            slide.setAttribute('aria-hidden', String(!isActive));
        });

        dots.forEach((dot, dotIndex) => {
            const isActive = dotIndex === currentIndex;
            dot.classList.toggle('is-active', isActive);
            dot.setAttribute('aria-current', isActive ? 'true' : 'false');
        });
    }

    function stopAutoRotate() {
        if (autoRotate) {
            clearInterval(autoRotate);
            autoRotate = null;
        }
    }

    function startAutoRotate() {
        stopAutoRotate();
        autoRotate = setInterval(() => {
            showSlide(currentIndex + 1);
        }, 4500);
    }

    prevButton?.addEventListener('click', function() {
        showSlide(currentIndex - 1);
        startAutoRotate();
    });

    nextButton?.addEventListener('click', function() {
        showSlide(currentIndex + 1);
        startAutoRotate();
    });

    dots.forEach((dot) => {
        dot.addEventListener('click', function() {
            const index = Number(this.dataset.index);
            showSlide(index);
            startAutoRotate();
        });
    });

    slider.addEventListener('mouseenter', stopAutoRotate);
    slider.addEventListener('mouseleave', startAutoRotate);

    showSlide(currentIndex);
    startAutoRotate();
});

// Gestion du scroll header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (!header) return;

    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(10, 13, 20, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = '';
        header.style.backdropFilter = '';
    }
});

// Fonction pour générer un devis automatique (exemple)
function generateQuote() {
    const vehicle = document.getElementById('vehicle').value;
    const message = document.getElementById('message').value;
    
    if (vehicle && message) {
        // Ici, vous pourriez ajouter une logique pour générer un devis
        console.log('Génération de devis pour:', vehicle, message);
    }
}

// Validation du numéro de téléphone
document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('phone') || document.getElementById('telephone');
    if (!phoneInput) return;

    phoneInput.addEventListener('input', function() {
        const phone = this.value.trim();
        const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;

        if (phone && !phoneRegex.test(phone)) {
            this.style.borderColor = '#ffa500';
        } else {
            this.style.borderColor = '#dee2e6';
        }
    });
});

// Fonction pour afficher les horaires d'ouverture
function displayOpeningHours() {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    const minutes = now.getMinutes();
    const currentMinutes = hour * 60 + minutes;

    const isOpen = (() => {
        if (day === 0) return false;
        if (day === 6) return currentMinutes >= 8 * 60 && currentMinutes < 12 * 60;
        return currentMinutes >= 8 * 60 && currentMinutes < 18 * 60;
    })();

    const status = isOpen ? 'Ouvert' : 'Fermé';
    const statusNode = document.getElementById('business-status');

    if (statusNode) {
        statusNode.textContent = status;
        statusNode.dataset.status = status;
    }

    return status;
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    displayOpeningHours();
    setInterval(displayOpeningHours, 60000);
});
