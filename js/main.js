/* ============================================
   КАТКОВА — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation scroll effect ---
    const nav = document.getElementById('nav');
    if (nav && !nav.classList.contains('nav--solid')) {
        window.addEventListener('scroll', () => {
            nav.classList.toggle('nav--scrolled', window.scrollY > 50);
        });
    }

    // --- Mobile burger menu ---
    const burger = document.getElementById('burger');
    const navMenu = document.getElementById('navMenu');
    if (burger && navMenu) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('nav__burger--active');
            navMenu.classList.toggle('nav__menu--active');
            document.body.style.overflow = navMenu.classList.contains('nav__menu--active') ? 'hidden' : '';
        });

        navMenu.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('nav__burger--active');
                navMenu.classList.remove('nav__menu--active');
                document.body.style.overflow = '';
            });
        });
    }

    // --- Gallery filter ---
    const filters = document.querySelectorAll('.gallery__filter');
    const galleryItems = document.querySelectorAll('.gallery__item');

    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            // Update active button
            filters.forEach(f => f.classList.remove('gallery__filter--active'));
            btn.classList.add('gallery__filter--active');

            // Filter items with animation
            galleryItems.forEach(item => {
                const category = item.dataset.category;
                if (filter === 'all' || category === filter) {
                    item.style.display = '';
                    item.classList.remove('gallery__item--hidden');
                } else {
                    item.classList.add('gallery__item--hidden');
                    setTimeout(() => {
                        if (item.classList.contains('gallery__item--hidden')) {
                            item.style.display = 'none';
                        }
                    }, 400);
                }
            });
        });
    });

    // Handle hash navigation for category anchors
    if (window.location.hash) {
        const hash = window.location.hash.substring(1);
        const targetFilter = document.querySelector(`.gallery__filter[data-filter="${hash}"]`);
        if (targetFilter) {
            targetFilter.click();
            setTimeout(() => {
                const targetEl = document.getElementById(hash);
                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 100);
        }
    }

    // --- Lightbox ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCounter = document.getElementById('lightboxCounter');
    let currentImages = [];
    let currentIndex = 0;

    function openLightbox(index) {
        if (!lightbox) return;
        // Collect visible images
        currentImages = [];
        galleryItems.forEach(item => {
            if (item.style.display !== 'none' && !item.classList.contains('gallery__item--hidden')) {
                const img = item.querySelector('img');
                const placeholder = item.querySelector('.placeholder-image span');
                currentImages.push({
                    src: img ? img.src : '',
                    alt: img ? img.alt : (placeholder ? placeholder.textContent : ''),
                    element: item
                });
            }
        });

        // Find the correct index
        const clickedItem = galleryItems[index];
        currentIndex = currentImages.findIndex(img => img.element === clickedItem);
        if (currentIndex === -1) currentIndex = 0;

        updateLightboxImage();
        lightbox.classList.add('lightbox--active');
        document.body.style.overflow = 'hidden';
    }

    function updateLightboxImage() {
        if (currentImages.length === 0) return;
        const data = currentImages[currentIndex];
        if (data.src) {
            lightboxImage.src = data.src;
            lightboxImage.alt = data.alt;
            lightboxImage.style.display = '';
        } else {
            // For placeholder images, hide the img
            lightboxImage.style.display = 'none';
        }
        if (lightboxCounter) {
            lightboxCounter.textContent = `${currentIndex + 1} / ${currentImages.length}`;
        }
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('lightbox--active');
        document.body.style.overflow = '';
    }

    // Attach gallery item click handlers
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
    });

    if (lightbox) {
        lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
        lightbox.querySelector('.lightbox__prev').addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
            updateLightboxImage();
        });
        lightbox.querySelector('.lightbox__next').addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % currentImages.length;
            updateLightboxImage();
        });
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('lightbox--active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') {
            currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
            updateLightboxImage();
        }
        if (e.key === 'ArrowRight') {
            currentIndex = (currentIndex + 1) % currentImages.length;
            updateLightboxImage();
        }
    });

    // --- Contact form (EmailJS) ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        // Initialize EmailJS — replace with your actual public key
        // emailjs.init('YOUR_PUBLIC_KEY');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('submitBtn');
            const formStatus = document.getElementById('formStatus');
            const btnText = submitBtn.querySelector('.btn__text');
            const btnLoading = submitBtn.querySelector('.btn__loading');

            btnText.style.display = 'none';
            btnLoading.style.display = '';
            submitBtn.disabled = true;

            // EmailJS send — uncomment and configure when ready:
            // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactForm)
            //     .then(() => {
            //         formStatus.textContent = 'Сообщение отправлено! Я свяжусь с вами в ближайшее время.';
            //         formStatus.className = 'form__status form__status--success';
            //         contactForm.reset();
            //     })
            //     .catch(() => {
            //         formStatus.textContent = 'Ошибка отправки. Попробуйте связаться через мессенджеры.';
            //         formStatus.className = 'form__status form__status--error';
            //     })
            //     .finally(() => {
            //         btnText.style.display = '';
            //         btnLoading.style.display = 'none';
            //         submitBtn.disabled = false;
            //     });

            // Demo mode (remove when EmailJS is configured):
            setTimeout(() => {
                formStatus.textContent = 'Сообщение отправлено! Я свяжусь с вами в ближайшее время.';
                formStatus.className = 'form__status form__status--success';
                contactForm.reset();
                btnText.style.display = '';
                btnLoading.style.display = 'none';
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // --- Scroll reveal animations ---
    const revealElements = document.querySelectorAll(
        '.about__grid, .about__image-wrapper, .about__content, .featured__item, .contact__form-wrapper, .contact__info, .contact__method'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal--visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
