document.addEventListener('DOMContentLoaded', () => {
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            
            // Icon toggle
            const icon = mobileMenuBtn.querySelector('i');
            if (mainNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
                document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
                document.body.style.overflow = '';
            }
        });
    }

    // Smooth Scroll with Custom Duration (500ms)
    function smoothScroll(target, duration) {
        var targetElement = document.querySelector(target);
        if (!targetElement) return;

        var targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
        var startPosition = window.pageYOffset;
        var distance = targetPosition - startPosition;
        var startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            var timeElapsed = currentTime - startTime;
            var run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        // Ease function (easeInOutQuad)
        function ease(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        requestAnimationFrame(animation);
    }

    // Intercept anchor clicks
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            smoothScroll(target, 500); // 500ms duration
            
            // Close mobile menu if open
             if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
                document.body.style.overflow = '';
            }
        });
    });

    // Active Link Indicator on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.site-header');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) { // Offset for better UX
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-target') === current) {
                link.classList.add('active');
            }
        });
        
        // Header Scroll Effect
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Hero Card Slider (Auto Rotation 7s)
    const heroSlides = document.querySelectorAll('.hero-card-slider .slide');
    const heroDots = document.querySelectorAll('.slider-dots .dot');
    const heroPrevBtn = document.querySelector('.hero-card-slider .prev-btn');
    const heroNextBtn = document.querySelector('.hero-card-slider .next-btn');
    let currentHeroSlide = 0;
    const slideIntervalTime = 7000; // 7 seconds
    const pauseDuration = 15000; // 15 seconds
    let slideInterval;
    let resumeTimeout;

    function showHeroSlide(index) {
        heroSlides.forEach(slide => slide.classList.remove('active'));
        heroDots.forEach(dot => dot.classList.remove('active'));
        
        // Ensure index is within bounds
        if (index >= 0 && index < heroSlides.length) {
            heroSlides[index].classList.add('active');
            heroDots[index].classList.add('active');
            currentHeroSlide = index;
        }
    }

    function nextHeroSlide() {
        let nextIndex = (currentHeroSlide + 1) % heroSlides.length;
        showHeroSlide(nextIndex);
    }

    function prevHeroSlide() {
        let prevIndex = (currentHeroSlide - 1 + heroSlides.length) % heroSlides.length;
        showHeroSlide(prevIndex);
    }

    function startAutoRotation() {
        if (slideInterval) clearInterval(slideInterval);
        slideInterval = setInterval(nextHeroSlide, slideIntervalTime);
    }

    function handleManualInteraction() {
        // Stop current rotation
        if (slideInterval) clearInterval(slideInterval);
        
        // Clear any pending resume
        if (resumeTimeout) clearTimeout(resumeTimeout);
        
        // Set new resume timeout
        resumeTimeout = setTimeout(() => {
            startAutoRotation();
        }, pauseDuration);
    }

    if (heroSlides.length > 0) {
        // Initial start
        startAutoRotation();

        // Event Listeners
        if (heroNextBtn) {
            heroNextBtn.addEventListener('click', (e) => {
                e.preventDefault(); // Prevent default button behavior
                nextHeroSlide();
                handleManualInteraction();
            });
        }

        if (heroPrevBtn) {
            heroPrevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                prevHeroSlide();
                handleManualInteraction();
            });
        }

        heroDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showHeroSlide(index);
                handleManualInteraction();
            });
        });
    }

    // Testimonial Carousel (Simple Implementation)
    const testimonials = [
        {
            text: "Trabalhar na VLN Group é fazer parte de um time colaborativo, que valoriza o conhecimento, a troca de experiências e o entendimento real das necessidades dos clientes. Aqui somos incentivados a ir além da solução técnica, entregando qualidade, compromisso e resultados que realmente fazem a diferença no negócio de cada cliente.",
            author: "Jones Cabrera",
            role: "Mike"
        },
        {
            text: "A VLN Group nos proporcionou uma transformação digital completa. A equipe técnica é extremamente qualificada e o suporte é ágil. Recomendo fortemente para qualquer empresa que busca inovação e estabilidade.",
            author: "Maria Silva",
            role: "CTO, TechCorp"
        },
        {
            text: "Excelente parceiro de negócios. A implementação do sistema foi tranquila e o retorno sobre o investimento foi visível em poucos meses.",
            author: "Carlos Mendes",
            role: "Diretor, Global Solutions"
        }
    ];

    let currentTestimonial = 0;
    const testimonialText = document.querySelector('.testimonial-text');
    const testimonialAuthor = document.querySelector('.testimonial-author');
    const prevBtn = document.querySelector('.nav-btn.prev');
    const nextBtn = document.querySelector('.nav-btn.next');

    function updateTestimonial(index) {
        // Fade out
        testimonialText.style.opacity = '0';
        
        setTimeout(() => {
            testimonialText.textContent = testimonials[index].text;
            testimonialAuthor.innerHTML = `<strong>${testimonials[index].author}</strong>, ${testimonials[index].role}`;
            
            // Fade in
            testimonialText.style.opacity = '1';
        }, 300);
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
            updateTestimonial(currentTestimonial);
        });

        nextBtn.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            updateTestimonial(currentTestimonial);
        });
    }

    // Smooth Scroll for Anchor Links (Backup for older browsers)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
