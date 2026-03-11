/* ========================================
   USA Family Restaurant - JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ---------- Preloader ----------
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 800);
    });
    // Fallback: hide preloader after 3 seconds regardless
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 3000);

    // ---------- Navbar Scroll ----------
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function handleNavScroll() {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    function highlightNavLink() {
        const scrollPos = window.scrollY + 150;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', () => {
        handleNavScroll();
        highlightNavLink();
    }, { passive: true });

    handleNavScroll();

    // ---------- Mobile Menu ----------
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksContainer.classList.toggle('open');
        document.body.style.overflow = navLinksContainer.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (navLinksContainer.classList.contains('open') &&
            !navLinksContainer.contains(e.target) &&
            !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('open');
            document.body.style.overflow = '';
        }
    });

    // ---------- Menu Filters ----------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            menuCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ---------- Reviews Slider ----------
    const track = document.getElementById('reviewsTrack');
    const prevBtn = document.getElementById('prevReview');
    const nextBtn = document.getElementById('nextReview');
    const dotsContainer = document.getElementById('reviewDots');
    const reviewCards = track.querySelectorAll('.review-card');
    let currentReview = 0;
    const totalReviews = reviewCards.length;

    // Create dots
    for (let i = 0; i < totalReviews; i++) {
        const dot = document.createElement('div');
        dot.className = 'review-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToReview(i));
        dotsContainer.appendChild(dot);
    }

    const dots = dotsContainer.querySelectorAll('.review-dot');

    function goToReview(index) {
        if (index < 0) index = totalReviews - 1;
        if (index >= totalReviews) index = 0;
        currentReview = index;
        track.style.transform = `translateX(-${currentReview * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === currentReview));
    }

    prevBtn.addEventListener('click', () => goToReview(currentReview - 1));
    nextBtn.addEventListener('click', () => goToReview(currentReview + 1));

    // Auto-slide reviews
    let reviewInterval = setInterval(() => goToReview(currentReview + 1), 5000);

    // Pause on hover
    const reviewsSlider = document.querySelector('.reviews-slider');
    reviewsSlider.addEventListener('mouseenter', () => clearInterval(reviewInterval));
    reviewsSlider.addEventListener('mouseleave', () => {
        reviewInterval = setInterval(() => goToReview(currentReview + 1), 5000);
    });

    // Touch support for reviews
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) goToReview(currentReview + 1);
            else goToReview(currentReview - 1);
        }
    }, { passive: true });

    // ---------- Gallery Lightbox ----------
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const galleryItems = document.querySelectorAll('.gallery-item');
    let currentGalleryIdx = 0;

    const galleryImages = [];
    galleryItems.forEach((item, idx) => {
        const img = item.querySelector('img');
        galleryImages.push(img.src);

        item.addEventListener('click', () => {
            currentGalleryIdx = idx;
            openLightbox(idx);
        });
    });

    function openLightbox(idx) {
        lightboxImg.src = galleryImages[idx];
        lightboxImg.alt = galleryItems[idx].querySelector('img').alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        currentGalleryIdx = (currentGalleryIdx - 1 + galleryImages.length) % galleryImages.length;
        lightboxImg.src = galleryImages[currentGalleryIdx];
    });

    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        currentGalleryIdx = (currentGalleryIdx + 1) % galleryImages.length;
        lightboxImg.src = galleryImages[currentGalleryIdx];
    });

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') {
            currentGalleryIdx = (currentGalleryIdx - 1 + galleryImages.length) % galleryImages.length;
            lightboxImg.src = galleryImages[currentGalleryIdx];
        }
        if (e.key === 'ArrowRight') {
            currentGalleryIdx = (currentGalleryIdx + 1) % galleryImages.length;
            lightboxImg.src = galleryImages[currentGalleryIdx];
        }
    });

    // ---------- Scroll Reveal Animations ----------
    const revealElements = document.querySelectorAll(
        '.about-content, .about-images, .service-item, .menu-card, .review-card, ' +
        '.gallery-item, .contact-card, .contact-map, .cta-content, .section-header'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // ---------- Staggered animations for grid items ----------
    const staggerContainers = [
        { selector: '.menu-grid', child: '.menu-card' },
        { selector: '.services-grid', child: '.service-item' },
        { selector: '.gallery-grid', child: '.gallery-item' }
    ];

    staggerContainers.forEach(({ selector, child }) => {
        const container = document.querySelector(selector);
        if (!container) return;

        const staggerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const children = container.querySelectorAll(child);
                    children.forEach((item, i) => {
                        setTimeout(() => {
                            item.classList.add('visible');
                        }, i * 100);
                    });
                    staggerObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        staggerObserver.observe(container);
    });

    // ---------- Smooth Scroll for anchor links ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ---------- Counter Animation (About section) ----------
    const expNumber = document.querySelector('.exp-number');
    if (expNumber) {
        let counted = false;
        const countObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counted) {
                    counted = true;
                    animateCount(expNumber, 0, 25, 1500);
                }
            });
        }, { threshold: 0.5 });

        countObserver.observe(expNumber);
    }

    function animateCount(el, start, end, duration) {
        let startTime = null;
        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (end - start) * eased);
            el.textContent = current + '+';
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }
        requestAnimationFrame(step);
    }

});
