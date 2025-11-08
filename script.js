// ================================================
// MEDICAL TECHNOLOGY WEBSITE TEMPLATE - JAVASCRIPT
// Interactive features and animations
// ================================================

// ================================================
// CONFIGURATION
// ================================================
const config = {
    // Intersection Observer settings for scroll animations
    observerOptions: {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    },

    // Scroll detection threshold for header
    scrollThreshold: 50
};

// ================================================
// NAVIGATION & MOBILE MENU
// ================================================
class Navigation {
    constructor() {
        this.header = document.getElementById('header');
        this.hamburger = document.getElementById('hamburger');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');

        this.init();
    }

    init() {
        // Mobile menu toggle
        if (this.hamburger && this.navMenu) {
            this.hamburger.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Close mobile menu when clicking nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMobileMenu());
        });

        // Scroll detection for header styling
        window.addEventListener('scroll', () => this.handleScroll());

        // Smooth scroll to sections
        this.setupSmoothScroll();
    }

    toggleMobileMenu() {
        this.hamburger.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        document.body.style.overflow = this.navMenu.classList.contains('active') ? 'hidden' : '';
    }

    closeMobileMenu() {
        this.hamburger.classList.remove('active');
        this.navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    handleScroll() {
        if (window.scrollY > config.scrollThreshold) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }
    }

    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetSection = document.getElementById(targetId);

                    if (targetSection) {
                        const headerHeight = this.header.offsetHeight;
                        const targetPosition = targetSection.offsetTop - headerHeight;

                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }
}

// ================================================
// SCROLL ANIMATIONS
// ================================================
class ScrollAnimations {
    constructor() {
        this.animatedElements = document.querySelectorAll('.fade-in-section');
        this.init();
    }

    init() {
        // Create Intersection Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optionally unobserve after animation
                    // observer.unobserve(entry.target);
                }
            });
        }, config.observerOptions);

        // Observe all animated elements
        this.animatedElements.forEach(element => {
            observer.observe(element);
        });
    }
}

// ================================================
// TECH CARD INTERACTIONS
// ================================================
class TechCardEffects {
    constructor() {
        this.techCards = document.querySelectorAll('.tech-card');
        this.init();
    }

    init() {
        this.techCards.forEach(card => {
            card.addEventListener('mouseenter', (e) => this.handleMouseEnter(e));
            card.addEventListener('mousemove', (e) => this.handleMouseMove(e));
            card.addEventListener('mouseleave', (e) => this.handleMouseLeave(e));
        });
    }

    handleMouseEnter(e) {
        const card = e.currentTarget;
        card.style.transition = 'transform 0.1s ease';
    }

    handleMouseMove(e) {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }

    handleMouseLeave(e) {
        const card = e.currentTarget;
        card.style.transition = 'transform 0.3s ease';
        card.style.transform = '';
    }
}

// ================================================
// PRODUCT CARD ANIMATION
// ================================================
class ProductAnimations {
    constructor() {
        this.productImages = document.querySelectorAll('.product-image-placeholder');
        this.init();
    }

    init() {
        this.productImages.forEach(image => {
            image.addEventListener('mouseenter', () => {
                image.style.transform = 'scale(1.05) rotate(2deg)';
            });

            image.addEventListener('mouseleave', () => {
                image.style.transform = '';
            });
        });
    }
}

// ================================================
// PROJECT CARDS
// ================================================
class ProjectCards {
    constructor() {
        this.projectCards = document.querySelectorAll('.project-card');
        this.init();
    }

    init() {
        this.projectCards.forEach((card, index) => {
            // Stagger animation delay
            card.style.transitionDelay = `${index * 0.1}s`;

            // Add hover effect
            card.addEventListener('mouseenter', () => {
                this.animateProjectCard(card);
            });
        });
    }

    animateProjectCard(card) {
        const status = card.querySelector('.project-status');
        if (status) {
            status.style.transform = 'scale(1.1)';
            setTimeout(() => {
                status.style.transform = '';
            }, 300);
        }
    }
}

// ================================================
// TEAM MEMBER CARDS
// ================================================
class TeamMemberCards {
    constructor() {
        this.teamMembers = document.querySelectorAll('.team-member');
        this.init();
    }

    init() {
        this.teamMembers.forEach(member => {
            const photo = member.querySelector('.member-photo');

            member.addEventListener('mouseenter', () => {
                if (photo) {
                    photo.style.transform = 'scale(1.1) rotate(5deg)';
                }
            });

            member.addEventListener('mouseleave', () => {
                if (photo) {
                    photo.style.transform = '';
                }
            });
        });
    }
}

// ================================================
// CONTACT SECTION ANIMATIONS
// ================================================
class ContactAnimations {
    constructor() {
        this.contactMethods = document.querySelectorAll('.contact-method');
        this.init();
    }

    init() {
        this.contactMethods.forEach((method, index) => {
            method.style.animationDelay = `${index * 0.2}s`;

            method.addEventListener('mouseenter', () => {
                method.style.transform = 'scale(1.05)';
                method.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
            });

            method.addEventListener('mouseleave', () => {
                method.style.transform = '';
                method.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            });
        });
    }
}

// ================================================
// PRINCIPLE CARDS ANIMATION
// ================================================
class PrincipleCards {
    constructor() {
        this.principles = document.querySelectorAll('.principle');
        this.init();
    }

    init() {
        this.principles.forEach((principle, index) => {
            // Stagger animation
            principle.style.transitionDelay = `${index * 0.05}s`;
        });
    }
}

// ================================================
// SCROLL PROGRESS INDICATOR
// ================================================
class ScrollProgress {
    constructor() {
        this.createProgressBar();
        this.init();
    }

    createProgressBar() {
        const progressBar = document.createElement('div');
        progressBar.id = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #0066cc, #00c9a7);
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
        this.progressBar = progressBar;
    }

    init() {
        window.addEventListener('scroll', () => this.updateProgress());
    }

    updateProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
        this.progressBar.style.width = `${scrollPercent}%`;
    }
}

// ================================================
// UTILITY FUNCTIONS
// ================================================
const utils = {
    // Debounce function for performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Check if element is in viewport
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    // Smooth scroll to top
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
};

// ================================================
// PERFORMANCE OPTIMIZATIONS
// ================================================
// Lazy load images when they come into view
class LazyLoader {
    constructor() {
        this.images = document.querySelectorAll('img[data-src]');
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });

            this.images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for browsers without IntersectionObserver
            this.images.forEach(img => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        }
    }
}

// ================================================
// ANALYTICS & TRACKING (Optional)
// ================================================
class Analytics {
    constructor() {
        this.trackPageView();
        this.trackButtonClicks();
    }

    trackPageView() {
        // Add your analytics code here (Google Analytics, etc.)
        console.log('Page view tracked');
    }

    trackButtonClicks() {
        const ctaButtons = document.querySelectorAll('.btn');
        ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const buttonText = button.textContent.trim();
                console.log(`Button clicked: ${buttonText}`);
                // Add your analytics tracking here
            });
        });
    }
}

// ================================================
// INITIALIZATION
// ================================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    new Navigation();
    new ScrollAnimations();
    new TechCardEffects();
    new ProductAnimations();
    new ProjectCards();
    new TeamMemberCards();
    new ContactAnimations();
    new PrincipleCards();
    new ScrollProgress();
    new LazyLoader();

    // Optional: Initialize analytics
    // new Analytics();

    console.log('Medical Technology Website Template loaded successfully');
});

// ================================================
// EXPOSE UTILITIES GLOBALLY (Optional)
// ================================================
window.siteUtils = utils;
