// Articles page functionality
document.addEventListener('DOMContentLoaded', function() {
    
    // Sample articles data (in a real app, this would come from a database/API)
    const articles = [
        {
            id: 1,
            title: "The Future of Large Language Models: What's Next After GPT-4?",
            excerpt: "Exploring the next generation of LLMs and their potential impact on various industries, from creative writing to scientific research.",
            category: "machine-learning",
            readTime: "8 min read",
            author: "Dr. Sarah Chen",
            authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            publishDate: "Aug 20, 2025",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 2,
            title: "AI in Scientific Discovery: Accelerating Breakthroughs",
            excerpt: "How artificial intelligence is accelerating breakthroughs in physics, chemistry, and biology through advanced pattern recognition.",
            category: "deep-learning",
            readTime: "6 min read",
            author: "Prof. Michael Rodriguez",
            authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            publishDate: "Aug 18, 2025",
            image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 3,
            title: "Creative AI: Art Meets Algorithm",
            excerpt: "The intersection of artificial intelligence and creativity, exploring how AI tools are transforming the landscape of digital art.",
            category: "nlp",
            readTime: "7 min read",
            author: "Dr. Emily Watson",
            authorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            publishDate: "Aug 15, 2025",
            image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 4,
            title: "AI-Powered Healthcare Revolution",
            excerpt: "Examining how machine learning algorithms are revolutionizing medical diagnosis, drug discovery, and personalized treatment plans.",
            category: "machine-learning",
            readTime: "9 min read",
            author: "Dr. James Thompson",
            authorAvatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            publishDate: "Aug 12, 2025",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 5,
            title: "Sustainable AI: Green Computing",
            excerpt: "Addressing the environmental impact of AI systems and exploring sustainable approaches to machine learning infrastructure.",
            category: "ethics",
            readTime: "5 min read",
            author: "Dr. Lisa Park",
            authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            publishDate: "Aug 10, 2025",
            image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 6,
            title: "AI Ethics and Privacy: Navigating the Complex Landscape",
            excerpt: "Navigating the complex landscape of AI ethics, data privacy, and responsible development practices in the modern era.",
            category: "ethics",
            readTime: "10 min read",
            author: "Prof. David Kim",
            authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            publishDate: "Aug 8, 2025",
            image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 7,
            title: "Computer Vision: Seeing the World Through AI Eyes",
            excerpt: "How computer vision systems are revolutionizing industries from autonomous vehicles to medical imaging and security.",
            category: "computer-vision",
            readTime: "8 min read",
            author: "Dr. Alex Johnson",
            authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            publishDate: "Aug 5, 2025",
            image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            id: 8,
            title: "Natural Language Processing: Understanding Human Communication",
            excerpt: "Deep dive into NLP techniques that enable machines to understand, interpret, and generate human language.",
            category: "nlp",
            readTime: "7 min read",
            author: "Dr. Maria Garcia",
            authorAvatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            publishDate: "Aug 3, 2025",
            image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        }
    ];

    let currentArticles = [...articles];
    let currentCategory = 'all';
    let currentPage = 1;
    const articlesPerPage = 6;

    // Initialize the page
    initializeArticles();
    setupEventListeners();

    function initializeArticles() {
        displayArticles(currentArticles.slice(0, articlesPerPage));
        updateLoadMoreButton();
    }

    function setupEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', handleSearch);

        // Filter tabs
        const filterTabs = document.querySelectorAll('.filter-tab');
        filterTabs.forEach(tab => {
            tab.addEventListener('click', () => handleFilter(tab.dataset.category));
        });

        // Load more button
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        loadMoreBtn.addEventListener('click', loadMoreArticles);

        // Newsletter form
        const newsletterForm = document.getElementById('newsletterForm');
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }

    function handleSearch(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        if (searchTerm === '') {
            currentArticles = articles.filter(article => 
                currentCategory === 'all' || article.category === currentCategory
            );
        } else {
            currentArticles = articles.filter(article => 
                (currentCategory === 'all' || article.category === currentCategory) &&
                (article.title.toLowerCase().includes(searchTerm) ||
                 article.excerpt.toLowerCase().includes(searchTerm) ||
                 article.author.toLowerCase().includes(searchTerm))
            );
        }
        
        currentPage = 1;
        displayArticles(currentArticles.slice(0, articlesPerPage));
        updateLoadMoreButton();
    }

    function handleFilter(category) {
        currentCategory = category;
        currentPage = 1;
        
        // Update active tab
        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.category === category) {
                tab.classList.add('active');
            }
        });
        
        // Filter articles
        if (category === 'all') {
            currentArticles = [...articles];
        } else {
            currentArticles = articles.filter(article => article.category === category);
        }
        
        // Apply search filter if there's a search term
        const searchInput = document.getElementById('searchInput');
        if (searchInput.value) {
            const searchTerm = searchInput.value.toLowerCase();
            currentArticles = currentArticles.filter(article => 
                article.title.toLowerCase().includes(searchTerm) ||
                article.excerpt.toLowerCase().includes(searchTerm) ||
                article.author.toLowerCase().includes(searchTerm)
            );
        }
        
        displayArticles(currentArticles.slice(0, articlesPerPage));
        updateLoadMoreButton();
    }

    function displayArticles(articlesToShow) {
        const articlesGrid = document.getElementById('articlesGrid');
        
        if (articlesToShow.length === 0) {
            articlesGrid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search" style="font-size: 3rem; color: #90EE90; margin-bottom: 1rem;"></i>
                    <h3>No articles found</h3>
                    <p>Try adjusting your search terms or filters</p>
                </div>
            `;
            return;
        }
        
        articlesGrid.innerHTML = articlesToShow.map(article => `
            <article class="article-card animate-on-scroll animate-up" data-article-id="${article.id}">
                <div class="article-image">
                    <img src="${article.image}" alt="${article.title}">
                </div>
                <div class="article-content">
                    <div class="article-meta-small">
                        <span class="category-small">${getCategoryDisplayName(article.category)}</span>
                        <span class="read-time-small">
                            <i class="fas fa-clock"></i> ${article.readTime}
                        </span>
                    </div>
                    <h3 class="article-title">${article.title}</h3>
                    <p class="article-excerpt">${article.excerpt}</p>
                    <div class="article-author">
                        <img src="${article.authorAvatar}" alt="${article.author}" class="author-avatar-small">
                        <div class="author-details-small">
                            <span class="author-name-small">${article.author}</span>
                            <span class="publish-date-small">${article.publishDate}</span>
                        </div>
                    </div>
                </div>
            </article>
        `).join('');
        
        // Add click event to article cards
        document.querySelectorAll('.article-card').forEach(card => {
            card.addEventListener('click', () => {
                const articleId = card.dataset.articleId;
                // Navigate to the single post page
                window.location.href = `single-post.html?id=${articleId}`;
            });
        });
    }

    function loadMoreArticles() {
        const startIndex = currentPage * articlesPerPage;
        const endIndex = startIndex + articlesPerPage;
        const nextArticles = currentArticles.slice(startIndex, endIndex);
        
        if (nextArticles.length > 0) {
            const articlesGrid = document.getElementById('articlesGrid');
            const currentArticlesHTML = articlesGrid.innerHTML;
            
            const newArticlesHTML = nextArticles.map(article => `
                <article class="article-card animate-on-scroll animate-up" data-article-id="${article.id}">
                    <div class="article-image">
                        <img src="${article.image}" alt="${article.title}">
                    </div>
                    <div class="article-content">
                        <div class="article-meta-small">
                            <span class="category-small">${getCategoryDisplayName(article.category)}</span>
                            <span class="read-time-small">
                                <i class="fas fa-clock"></i> ${article.readTime}
                            </span>
                        </div>
                        <h3 class="article-title">${article.title}</h3>
                        <p class="article-excerpt">${article.excerpt}</p>
                        <div class="article-author">
                            <img src="${article.authorAvatar}" alt="${article.author}" class="author-avatar-small">
                            <div class="author-details-small">
                                <span class="author-name-small">${article.author}</span>
                                <span class="publish-date-small">${article.publishDate}</span>
                            </div>
                        </div>
                    </div>
                </article>
            `).join('');
            
            articlesGrid.innerHTML = currentArticlesHTML + newArticlesHTML;
            currentPage++;
            
            // Add click events to new cards
            document.querySelectorAll('.article-card').forEach(card => {
                if (!card.hasAttribute('data-click-bound')) {
                    card.setAttribute('data-click-bound', 'true');
                    card.addEventListener('click', () => {
                        const articleId = card.dataset.articleId;
                        // Navigate to the single post page
                        window.location.href = `single-post.html?id=${articleId}`;
                    });
                }
            });
        }
        
        updateLoadMoreButton();
    }

    function updateLoadMoreButton() {
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        const totalPages = Math.ceil(currentArticles.length / articlesPerPage);
        
        if (currentPage >= totalPages) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-flex';
        }
    }

    function getCategoryDisplayName(category) {
        const categoryMap = {
            'machine-learning': 'Machine Learning',
            'deep-learning': 'Deep Learning',
            'nlp': 'NLP',
            'computer-vision': 'Computer Vision',
            'ethics': 'AI Ethics'
        };
        return categoryMap[category] || category;
    }

    function handleNewsletterSubmit(e) {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        
        // Simulate newsletter subscription
        showNotification('Newsletter subscription successful!', 'success');
        e.target.reset();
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
});
