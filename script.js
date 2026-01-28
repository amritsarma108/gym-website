/* ============================================
   ELITE FITNESS GYM - JAVASCRIPT
   ============================================ */

// ============================================
// Mobile Menu Toggle
// ============================================

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});

// ============================================
// WhatsApp Contact Function
// ============================================

function contactWhatsApp(message) {
    // IMPORTANT: Replace with your actual WhatsApp business number
    // Format: Country code + phone number (e.g., 1234567890 for +1 234-567-890)
    const phoneNumber = '1234567890';
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}

// ============================================
// Contact Form Submission
// ============================================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Create WhatsApp message with form data
        const whatsappMessage = `*New Contact Form Submission*\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage: ${message}`;
        contactWhatsApp(whatsappMessage);
        
        // Reset form
        contactForm.reset();
        
        // Show success message (optional)
        const submitBtn = contactForm.querySelector('button');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = '#25D366';
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
        }, 3000);
    });
}

// ============================================
// Smooth Scroll & Intersection Observer
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards, trainer cards, and plan cards
document.querySelectorAll('.service-card, .trainer-card, .plan-card, .testimonial-card, .why-us-card').forEach(card => {
    observer.observe(card);
});

// ============================================
// Navbar Scroll Effects
// ============================================

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add shadow when scrolling down
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ============================================
// Active Navigation Link Highlighting
// ============================================

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
            link.style.color = 'var(--primary)';
        } else {
            link.style.color = '';
        }
    });
});

// ============================================
// Staggered Animation Delays
// ============================================

window.addEventListener('load', () => {
    const cards = document.querySelectorAll('.service-card, .trainer-card, .plan-card, .testimonial-card, .why-us-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// ============================================
// Counter Animation (Optional - for statistics)
// ============================================

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ============================================
// Form Validation
// ============================================

const inputs = document.querySelectorAll('input[required], textarea[required]');

inputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (!input.value.trim()) {
            input.style.borderColor = '#E50914';
        } else {
            input.style.borderColor = '';
        }
    });
});

// ============================================
// Page Load Animation
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Elite Fitness Gym Website Loaded Successfully!');
    
    // Add fade-in to hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 1s ease-out';
    }
    
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ============================================
// Responsive Utilities
// ============================================

// Check if device is mobile
const isMobile = () => window.innerWidth <= 768;

// Debounce function for window resize
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle responsive behavior
window.addEventListener('resize', debounce(() => {
    // Close mobile menu on resize
    if (!isMobile() && navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }
}, 250));

// ============================================
// Accessibility Features
// ============================================

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }
    
    // Quick scroll to top with Ctrl+Home
    if (e.ctrlKey && e.key === 'Home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// ============================================
// Performance Optimization
// ============================================

// Lazy loading for images (if added)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// Track Custom Events (Optional - Analytics)
// ============================================

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // You can integrate Google Analytics, Mixpanel, etc. here
        console.log('Button clicked:', btn.textContent);
    });
});

// ============================================
// Auto-hide navbar on scroll down
// ============================================

let lastScrollPosition = 0;
const navBar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    
    // Optional: Add logic to hide/show navbar based on scroll direction
    // if (scrollPosition > lastScrollPosition && scrollPosition > 100) {
    //     navBar.style.top = '-100px'; // Hide
    // } else {
    //     navBar.style.top = '0'; // Show
    // }
    
    lastScrollPosition = scrollPosition;
});

