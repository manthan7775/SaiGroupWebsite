// JavaScript for Sai Care Group of Institute Website

document.addEventListener('DOMContentLoaded', function() {
    console.log('Sai Care Group Website Loaded');
    
    // Initialize all features
    initSmoothScrolling();
    initNavbarBehavior();
    initCounterAnimation();
    initContentEnhancements();
    initResponsiveFeatures();
});

// Animated counter for statistics
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    // Observe counters and animate when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Smooth scroll to top button
    const scrollToTop = document.createElement('button');
    scrollToTop.innerHTML = '↑';
    scrollToTop.className = 'scroll-to-top';
    scrollToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--secondary-color), var(--primary-color));
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 999;
    `;
    
    document.body.appendChild(scrollToTop);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTop.style.opacity = '1';
            scrollToTop.style.visibility = 'visible';
        } else {
            scrollToTop.style.opacity = '0';
            scrollToTop.style.visibility = 'hidden';
        }
    });
    
    scrollToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Navbar behavior on scroll
function initNavbarBehavior() {
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add shadow and styling when scrolling
        if (scrollTop > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Content enhancements
function initContentEnhancements() {
    // Add IDs to headings for navigation
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    headings.forEach((heading, index) => {
        if (!heading.id) {
            const id = heading.textContent
                .toLowerCase()
                .replace(/[^a-z0-9\s]/g, '')
                .replace(/\s+/g, '-')
                .trim();
            heading.id = id || `heading-${index}`;
        }
    });
    
    // Enhance tables with responsive wrapper
    const tables = document.querySelectorAll('.content-table');
    tables.forEach(table => {
        if (!table.closest('.table-wrapper')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'table-wrapper';
            wrapper.style.overflowX = 'auto';
            wrapper.style.margin = '1rem 0';
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
        }
    });
    
    // Add animation to content sections
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe content elements
    const contentElements = document.querySelectorAll('.content > *');
    contentElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Responsive features
function initResponsiveFeatures() {
    // Mobile menu toggle (if needed in future)
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Handle window resize
    window.addEventListener('resize', function() {
        // Adjust any responsive elements if needed
        handleTableResponsiveness();
    });
    
    // Initial call
    handleTableResponsiveness();
}

// Make tables more responsive
function handleTableResponsiveness() {
    const tables = document.querySelectorAll('.content-table');
    
    tables.forEach(table => {
        const wrapper = table.closest('.table-wrapper');
        if (wrapper && window.innerWidth < 768) {
            // Add scroll hint for mobile
            if (!wrapper.querySelector('.scroll-hint')) {
                const hint = document.createElement('div');
                hint.className = 'scroll-hint';
                hint.textContent = 'Swipe to view more →';
                hint.style.cssText = `
                    text-align: center;
                    font-size: 0.8rem;
                    color: #666;
                    padding: 0.5rem;
                    background: #f8f9fa;
                `;
                wrapper.appendChild(hint);
            }
        }
    });
}

// Utility functions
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

// Search functionality (if needed in future)
function initSearch() {
    const searchInput = document.querySelector('#search-input');
    if (!searchInput) return;
    
    const searchContent = debounce(function(query) {
        const content = document.querySelectorAll('.content p, .content h1, .content h2, .content h3, .content h4, .content h5, .content h6');
        
        content.forEach(element => {
            const text = element.textContent.toLowerCase();
            const searchTerm = query.toLowerCase();
            
            if (searchTerm === '' || text.includes(searchTerm)) {
                element.style.display = '';
                element.parentNode.style.display = '';
            } else {
                element.style.display = 'none';
            }
        });
    }, 300);
    
    searchInput.addEventListener('input', function() {
        searchContent(this.value);
    });
}

// Print functionality
function printPage() {
    window.print();
}

// Export data functionality (if needed)
function exportToJSON() {
    const content = {
        title: document.title,
        headings: Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map(h => ({
            level: h.tagName,
            text: h.textContent,
            id: h.id
        })),
        paragraphs: Array.from(document.querySelectorAll('p')).map(p => p.textContent),
        tables: Array.from(document.querySelectorAll('.content-table')).map(table => {
            const rows = Array.from(table.querySelectorAll('tr'));
            return rows.map(row => {
                return Array.from(row.querySelectorAll('th, td')).map(cell => cell.textContent);
            });
        })
    };
    
    const dataStr = JSON.stringify(content, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'sai-care-group-content.json';
    link.click();
}

// Make functions available globally if needed
window.SaiCareWebsite = {
    printPage,
    exportToJSON,
    initSearch
};

// Toggle course details
function toggleDetails(courseId) {
    const detailsDiv = document.getElementById(courseId);
    const button = event.target;
    
    if (detailsDiv.style.display === 'none' || detailsDiv.style.display === '') {
        detailsDiv.style.display = 'block';
        button.textContent = 'Hide Details';
    } else {
        detailsDiv.style.display = 'none';
        button.textContent = 'View Details';
    }
}

// Make toggle function globally available
window.toggleDetails = toggleDetails;