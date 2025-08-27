// Project selection functionality
function selectProject(project) {
    const projectData = {
        transformer: {
            title: "Transformer Evolution",
            description: "Advanced neural architectures revolutionizing how machines understand and generate human language.",
            icon: "🤖"
        },
        multimodal: {
            title: "Multimodal AI",
            description: "Breakthrough systems that process and understand multiple types of data simultaneously.",
            icon: "🧠"
        },
        efficiency: {
            title: "Model Efficiency",
            description: "Optimized algorithms that deliver superior performance with reduced computational overhead.",
            icon: "⚡"
        }
    };
    
    const data = projectData[project];
    if (data) {
        document.querySelector('.ai-visual').textContent = data.icon;
        document.getElementById('current-project').textContent = data.title;
        document.querySelector('.visual-content p').textContent = data.description;
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to navigation
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(0, 0, 0, 0.8)';
    } else {
        nav.style.background = 'rgba(0, 0, 0, 0.3)';
    }
});

// Enhanced scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

// Main scroll observer for sections and major elements
const mainObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, observerOptions);

// Element observer for individual animated elements
const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe sections for reveal animation
document.querySelectorAll('section').forEach(section => {
    mainObserver.observe(section);
});

// Observe hero section
const hero = document.querySelector('.hero');
if (hero) {
    mainObserver.observe(hero);
}

// Observe contact content
const contactContent = document.querySelector('.contact-content');
if (contactContent) {
    mainObserver.observe(contactContent);
}

// Observe footer
const footer = document.querySelector('.footer');
if (footer) {
    mainObserver.observe(footer);
}

// Add animation classes to elements
document.querySelectorAll('.card').forEach((card, index) => {
    card.classList.add('animate-on-scroll', 'animate-up');
    if (index > 0) {
        card.classList.add(`animate-delay-${index + 1}`);
    }
    elementObserver.observe(card);
});

document.querySelectorAll('.service-card').forEach((card, index) => {
    card.classList.add('animate-on-scroll', 'animate-scale');
    if (index > 0) {
        card.classList.add(`animate-delay-${index + 1}`);
    }
    elementObserver.observe(card);
});

document.querySelectorAll('.blog-post').forEach((post, index) => {
    post.classList.add('animate-on-scroll', 'animate-up');
    if (index > 0) {
        post.classList.add(`animate-delay-${index + 1}`);
    }
    elementObserver.observe(post);
});

// Add animation to project items
document.querySelectorAll('.project-item').forEach((item, index) => {
    item.classList.add('animate-on-scroll', 'animate-left');
    if (index > 0) {
        item.classList.add(`animate-delay-${index + 1}`);
    }
    elementObserver.observe(item);
});

// Add animation to project visual
const projectVisual = document.querySelector('.project-visual');
if (projectVisual) {
    projectVisual.classList.add('animate-on-scroll', 'animate-right');
    elementObserver.observe(projectVisual);
}

// Add animation to contact items
document.querySelectorAll('.contact-item').forEach((item, index) => {
    item.classList.add('animate-on-scroll', 'animate-up');
    if (index > 0) {
        item.classList.add(`animate-delay-${index + 1}`);
    }
    elementObserver.observe(item);
});

// Add animation to contact form
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.classList.add('animate-on-scroll', 'animate-scale');
    elementObserver.observe(contactForm);
}

// Add animation to footer sections
document.querySelectorAll('.footer-section').forEach((section, index) => {
    section.classList.add('animate-on-scroll', 'animate-up');
    if (index > 0) {
        section.classList.add(`animate-delay-${index + 1}`);
    }
    elementObserver.observe(section);
});

// Contact form handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            // Simple validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Message sent successfully!', 'success');
            this.reset();
        });
    }
    
    // Newsletter form handling
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            if (!email || !isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            showNotification('Newsletter subscription successful!', 'success');
            this.querySelector('input[type="email"]').value = '';
        });
    }
    
    // Add hover effects to social links
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.1)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.opacity = '1';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing effect after a delay
        setTimeout(typeWriter, 1000);
    }
    
    // Add parallax effect to background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero::before');
        if (parallax) {
            const rate = scrolled * -0.5;
            parallax.style.transform = `translateY(${rate}px)`;
        }
    });
    
    // Add counter animation to statistics
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        
        function updateCounter() {
            const current = parseInt(counter.textContent);
            if (current < target) {
                counter.textContent = Math.ceil(current + increment);
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target;
            }
        }
        
        // Start counter animation when element comes into view
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    counterObserver.unobserve(entry.target);
                }
            });
        });
        
        counterObserver.observe(counter);
    });
    
    // Add floating animation to cards (enhanced)
    const floatingCards = document.querySelectorAll('.card, .service-card');
    floatingCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        card.classList.add('float-animation');
    });
    
    // Add glow effect to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 0 30px rgba(144, 238, 144, 0.5)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
});

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: #ffffff;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.background = '#90EE90';
            notification.style.color = '#000000';
            break;
        case 'error':
            notification.style.background = '#ff6b6b';
            break;
        default:
            notification.style.background = '#90EE90';
            notification.style.color = '#000000';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    .float-animation {
        animation: float 6s ease-in-out infinite;
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
    
    .card:hover,
    .service-card:hover,
    .blog-post:hover {
        transform: translateY(-8px) !important;
    }
    
    .notification {
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }
    
    .hero h1 {
        overflow: hidden;
        white-space: nowrap;
    }
    
    .status-badge {
        animation: slideInDown 1s ease-out;
    }
    
    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateY(-30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .section-tag {
        animation: fadeInUp 0.8s ease-out;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(style);

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loaded class styles
    const loadedStyle = document.createElement('style');
    loadedStyle.textContent = `
        .loaded .hero h1 {
            animation: none;
        }
        
        .loaded .status-badge {
            animation: none;
        }
        
        .loaded .section-tag {
            animation: none;
        }
    `;
    document.head.appendChild(loadedStyle);
});
