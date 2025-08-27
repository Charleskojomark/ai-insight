// Single Post Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    
    // Copy code functionality
    window.copyCode = function(button) {
        const codeBlock = button.closest('.code-block');
        const code = codeBlock.querySelector('code').textContent;
        
        // Create temporary textarea to copy text
        const textarea = document.createElement('textarea');
        textarea.value = code;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        
        // Update button text temporarily
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i> Copied!';
        button.style.background = '#90EE90';
        button.style.color = '#000000';
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = 'transparent';
            button.style.color = '#90EE90';
        }, 2000);
    };
    
    // Interactive attention visualization
    const words = document.querySelectorAll('.word');
    words.forEach(word => {
        word.addEventListener('mouseenter', function() {
            const attention = this.dataset.attention;
            const intensity = Math.min(parseFloat(attention) * 2, 1);
            
            this.style.background = `rgba(144, 238, 144, ${intensity})`;
            this.style.transform = 'scale(1.1)';
            this.style.boxShadow = `0 0 20px rgba(144, 238, 144, ${intensity * 0.5})`;
        });
        
        word.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(144, 238, 144, 0.1)';
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Article actions
    const likeBtn = document.querySelector('.like-btn');
    const shareBtn = document.querySelector('.share-btn');
    const bookmarkBtn = document.querySelector('.bookmark-btn');
    
    if (likeBtn) {
        likeBtn.addEventListener('click', function() {
            this.classList.toggle('liked');
            if (this.classList.contains('liked')) {
                this.innerHTML = '<i class="fas fa-heart"></i> Liked';
                this.style.borderColor = '#ff6b6b';
                this.style.color = '#ff6b6b';
            } else {
                this.innerHTML = '<i class="fas fa-heart"></i> Like';
                this.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                this.style.color = '#cccccc';
            }
        });
    }
    
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            if (navigator.share) {
                navigator.share({
                    title: document.title,
                    url: window.location.href
                });
            } else {
                // Fallback: copy URL to clipboard
                navigator.clipboard.writeText(window.location.href).then(() => {
                    showNotification('Link copied to clipboard!', 'success');
                });
            }
        });
    }
    
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', function() {
            this.classList.toggle('bookmarked');
            if (this.classList.contains('bookmarked')) {
                this.innerHTML = '<i class="fas fa-bookmark"></i> Bookmarked';
                this.style.borderColor = '#90EE90';
                this.style.color = '#90EE90';
            } else {
                this.innerHTML = '<i class="fas fa-bookmark"></i> Bookmark';
                this.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                this.style.color = '#cccccc';
            }
        });
    }
    
    // Newsletter form handling
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            showNotification('Newsletter subscription successful!', 'success');
            this.reset();
        });
    }
    
    // Reading progress indicator
    let readingProgress = 0;
    const articleContent = document.querySelector('.post-content');
    
    if (articleContent) {
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset;
            const articleTop = articleContent.offsetTop;
            const articleHeight = articleContent.offsetHeight;
            const windowHeight = window.innerHeight;
            
            if (scrollTop >= articleTop) {
                const progress = Math.min(
                    (scrollTop - articleTop) / (articleHeight - windowHeight),
                    1
                );
                readingProgress = progress;
                
                // Update progress bar if it exists
                updateReadingProgress(progress);
            }
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
    
    // Add floating animation to related cards
    const relatedCards = document.querySelectorAll('.related-card');
    relatedCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        card.classList.add('float-animation');
    });
    
    // Add hover effects to images
    const images = document.querySelectorAll('.featured-image, .inline-image');
    images.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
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
    
    function updateReadingProgress(progress) {
        // Create or update reading progress bar
        let progressBar = document.querySelector('.reading-progress-bar');
        
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'reading-progress-bar';
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 3px;
                background: rgba(144, 238, 144, 0.3);
                z-index: 10000;
            `;
            
            const progressFill = document.createElement('div');
            progressFill.className = 'reading-progress-fill';
            progressFill.style.cssText = `
                height: 100%;
                background: #90EE90;
                width: 0%;
                transition: width 0.3s ease;
            `;
            
            progressBar.appendChild(progressFill);
            document.body.appendChild(progressBar);
        }
        
        const progressFill = progressBar.querySelector('.reading-progress-fill');
        progressFill.style.width = `${progress * 100}%`;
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
        
        .related-card:hover {
            transform: translateY(-8px) !important;
        }
        
        .word {
            transition: all 0.3s ease;
        }
        
        .action-btn {
            transition: all 0.3s ease;
        }
        
        .action-btn.liked {
            border-color: #ff6b6b !important;
            color: #ff6b6b !important;
        }
        
        .action-btn.bookmarked {
            border-color: #90EE90 !important;
            color: #90EE90 !important;
        }
        
        .reading-progress-bar {
            transition: opacity 0.3s ease;
        }
        
        .reading-progress-fill {
            transition: width 0.3s ease;
        }
    `;
    
    document.head.appendChild(style);
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Add loaded class styles
        const loadedStyle = document.createElement('style');
        loadedStyle.textContent = `
            .loaded .article-header {
                animation: none;
            }
            
            .loaded .post-content {
                animation: none;
            }
        `;
        document.head.appendChild(loadedStyle);
    });
});
