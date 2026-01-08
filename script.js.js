// ===== DOM ELEMENTS =====
const preloader = document.querySelector('.preloader');
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const themeToggle = document.querySelector('.theme-toggle');
const themeBtn = document.querySelector('.theme-btn');
const backToTopBtn = document.querySelector('.back-to-top');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioGrid = document.querySelector('.portfolio-grid');
const statNumbers = document.querySelectorAll('.stat-number');
const skillProgressBars = document.querySelectorAll('.skill-progress');
const timelineItems = document.querySelectorAll('.timeline-item');
const form = document.querySelector('.contact-form');

// ===== PORTFOLIO DATA =====
const portfolioItems = [
    {
        id: 1,
        title: "Brand Identity Design",
        category: "branding",
        description: "Complete brand identity package including logo, business cards, and brand guidelines."
    },
    {
        id: 2,
        title: "Social Media Campaign",
        category: "social",
        description: "Complete social media graphics package for a 30-day marketing campaign."
    },
    {
        id: 3,
        title: "Brochure Design",
        category: "print",
        description: "Tri-fold brochure design for corporate client with compelling visuals."
    },
    {
        id: 4,
        title: "Packaging Design",
        category: "print",
        description: "Product packaging design that stands out on retail shelves."
    },
    {
        id: 5,
        title: "Website UI Design",
        category: "branding",
        description: "Modern and user-friendly website interface design."
    },
    {
        id: 6,
        title: "Instagram Story Templates",
        category: "social",
        description: "Custom animated Instagram story templates for brand consistency."
    }
];

// ===== PRELOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('fade-out');
        
        setTimeout(() => {
            preloader.style.display = 'none';
            
            // Animate hero elements
            document.querySelectorAll('.title-line').forEach((line, index) => {
                line.style.animationDelay = `${index * 0.2}s`;
            });
        }, 500);
    }, 2000);
});

// ===== CUSTOM CURSOR =====
window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
    
    cursorOutline.style.left = `${posX}px`;
    cursorOutline.style.top = `${posY}px`;
    
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Interactive elements cursor effect
document.querySelectorAll('a, button, .portfolio-item').forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursorDot.style.width = '20px';
        cursorDot.style.height = '20px';
        cursorOutline.style.width = '60px';
        cursorOutline.style.height = '60px';
        cursorOutline.style.borderWidth = '3px';
    });
    
    element.addEventListener('mouseleave', () => {
        cursorDot.style.width = '8px';
        cursorDot.style.height = '8px';
        cursorOutline.style.width = '40px';
        cursorOutline.style.height = '40px';
        cursorOutline.style.borderWidth = '2px';
    });
});

// ===== THEME TOGGLE =====
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Add animation effect
    themeBtn.style.transform = 'scale(0.9)';
    setTimeout(() => {
        themeBtn.style.transform = 'scale(1)';
    }, 200);
});

// ===== BACK TO TOP =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== MOBILE NAVIGATION =====
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking on links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== PORTFOLIO FILTER =====
function renderPortfolioItems(filter = 'all') {
    portfolioGrid.innerHTML = '';
    
    const filteredItems = filter === 'all' 
        ? portfolioItems 
        : portfolioItems.filter(item => item.category === filter);
    
    filteredItems.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = `portfolio-item ${item.category}`;
        portfolioItem.setAttribute('data-category', item.category);
        
        // Random color for placeholder
        const colors = ['#4361ee', '#3a0ca3', '#4cc9f0', '#7209b7', '#f72585'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        portfolioItem.innerHTML = `
            <div style="background: ${randomColor}; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem;">
                <i class="fas fa-image"></i>
            </div>
            <div class="portfolio-overlay">
                <span class="portfolio-category">${item.category.toUpperCase()}</span>
                <h3 class="portfolio-title">${item.title}</h3>
                <p class="portfolio-description">${item.description}</p>
            </div>
        `;
        
        portfolioGrid.appendChild(portfolioItem);
    });
}

// Initialize portfolio
renderPortfolioItems();

// Filter functionality
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter items
        const filter = button.getAttribute('data-filter');
        renderPortfolioItems(filter);
    });
});

// ===== ANIMATED COUNTERS =====
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// ===== SKILL BARS ANIMATION =====
function animateSkillBars() {
    skillProgressBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = `${width}%`;
    });
}

// ===== TIMELINE ANIMATION =====
function checkTimelineVisibility() {
    timelineItems.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (itemTop < windowHeight * 0.8) {
            item.classList.add('visible');
        }
    });
}

// ===== SCROLL ANIMATIONS =====
function handleScrollAnimations() {
    // Stats counter
    const statsSection = document.querySelector('.hero-stats');
    const statsRect = statsSection.getBoundingClientRect();
    
    if (statsRect.top < window.innerHeight * 0.8 && !statsSection.classList.contains('animated')) {
        statsSection.classList.add('animated');
        statNumbers.forEach(animateCounter);
    }
    
    // Skill bars
    const skillsSection = document.querySelector('.skills');
    const skillsRect = skillsSection.getBoundingClientRect();
    
    if (skillsRect.top < window.innerHeight * 0.8 && !skillsSection.classList.contains('animated')) {
        skillsSection.classList.add('animated');
        animateSkillBars();
    }
    
    // Timeline
    checkTimelineVisibility();
}

// ===== FORM HANDLING =====
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Simulate form submission
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // In a real implementation, you would send the data to a server here
        
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        successMsg.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <p>Message sent successfully! I'll get back to you soon.</p>
        `;
        successMsg.style.cssText = `
            background: var(--gradient-primary);
            color: white;
            padding: 1rem 2rem;
            border-radius: var(--border-radius);
            text-align: center;
            margin-top: 1rem;
            animation: fadeInUp 0.5s ease;
        `;
        
        form.appendChild(successMsg);
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMsg.remove();
        }, 5000);
    }, 2000);
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-visual');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    // Handle scroll animations
    handleScrollAnimations();
});

// ===== INITIALIZE ANIMATIONS =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize animations on load
    handleScrollAnimations();
    
    // Add hover effects to all interactive elements
    document.querySelectorAll('.btn, .card, .portfolio-item').forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.transform = 'translateY(-5px)';
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translateY(0)';
        });
    });
});

// ===== RESPONSIVE IMAGES =====
// Placeholder function for responsive image handling
function loadResponsiveImages() {
    // In a real implementation, this would handle srcset and sizes attributes
    document.querySelectorAll('img').forEach(img => {
        if (!img.complete) {
            img.addEventListener('load', function() {
                this.style.opacity = '1';
                this.style.transition = 'opacity 0.3s ease';
            });
            
            img.style.opacity = '0';
        }
    });
}

// Initialize everything when DOM is loaded
window.addEventListener('load', loadResponsiveImages);

// ===== PERFORMANCE OPTIMIZATION =====
// Throttle scroll events for better performance
let scrollTimer;
window.addEventListener('scroll', () => {
    if (scrollTimer) return;
    
    scrollTimer = setTimeout(() => {
        scrollTimer = null;
        handleScrollAnimations();
    }, 100);
});

// ===== ADDITIONAL EFFECTS =====
// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.7);
            transform: scale(0);
            animation: ripple 0.6s linear;
            width: ${size}px;
            height: ${size}px;
            top: ${y}px;
            left: ${x}px;
            pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .btn {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(rippleStyle);

// Initialize with current theme
updateThemeIcon();

function updateThemeIcon() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const themeIcons = themeBtn.querySelectorAll('i');
    
    themeIcons.forEach(icon => {
        icon.style.opacity = '0';
        icon.style.transform = 'scale(0)';
    });
    
    if (currentTheme === 'dark') {
        themeBtn.querySelector('.fa-sun').style.opacity = '1';
        themeBtn.querySelector('.fa-sun').style.transform = 'scale(1)';
    } else {
        themeBtn.querySelector('.fa-moon').style.opacity = '1';
        themeBtn.querySelector('.fa-moon').style.transform = 'scale(1)';
    }
}

// Update theme icon when theme changes
themeBtn.addEventListener('click', updateThemeIcon);