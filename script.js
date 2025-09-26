// Animated Background Creation
function createAnimatedBackground() {
    const bg = document.getElementById('animatedBg');
    
    const elements = [
        // Floating crowns - Clash Royale inspired
        { 
            type: 'bounce', 
            style: 'width: 32px; height: 32px; background: linear-gradient(45deg, #fbbf24, #f59e0b); border-radius: 50%; box-shadow: 0 4px 8px rgba(251,191,36,0.4);', 
            position: { top: '20%', left: '10%' }
        },
        { 
            type: 'bounce', 
            style: 'width: 24px; height: 24px; background: linear-gradient(45deg, #a855f7, #ec4899); border-radius: 50%; box-shadow: 0 4px 8px rgba(168,85,247,0.4); animation-delay: 1s;', 
            position: { top: '15%', right: '15%' }
        },
        
        // Magical particles
        { 
            type: 'floating', 
            style: 'width: 16px; height: 16px; background: linear-gradient(45deg, #22d3ee, #3b82f6); transform: rotate(45deg); box-shadow: 0 4px 8px rgba(34,211,238,0.4);', 
            position: { top: '25%', left: '25%' }
        },
        { 
            type: 'floating', 
            style: 'width: 20px; height: 20px; background: linear-gradient(45deg, #10b981, #059669); transform: rotate(45deg); box-shadow: 0 4px 8px rgba(16,185,129,0.4); animation-delay: 2s;', 
            position: { top: '75%', right: '25%' }
        },
        
        // Sword/Shield elements - Battle themed
        { 
            type: 'sparkle', 
            style: 'width: 48px; height: 8px; background: linear-gradient(45deg, #2563eb, #7c3aed); border-radius: 4px; box-shadow: 0 2px 4px rgba(37,99,235,0.4);', 
            position: { top: '50%', left: '8%' }
        },
        { 
            type: 'sparkle', 
            style: 'width: 40px; height: 40px; background: linear-gradient(135deg, #ea580c, #dc2626); border-radius: 8px; box-shadow: 0 4px 8px rgba(234,88,12,0.4); transform: rotate(12deg); animation-delay: 1.5s;', 
            position: { bottom: '25%', right: '12%' }
        },
        
        // Lightning effects
        { 
            type: 'sparkle', 
            style: 'width: 4px; height: 64px; background: linear-gradient(to bottom, #fbbf24, #f59e0b, transparent); box-shadow: 0 0 8px rgba(251,191,36,0.5); transform: rotate(12deg); animation-delay: 3s;', 
            position: { top: '16%', left: '33%' }
        },
        { 
            type: 'sparkle', 
            style: 'width: 4px; height: 48px; background: linear-gradient(to bottom, #a855f7, #7c3aed, transparent); box-shadow: 0 0 8px rgba(168,85,247,0.5); transform: rotate(-12deg); animation-delay: 4s;', 
            position: { bottom: '20%', left: '50%' }
        },
        
        // Gem-like elements  
        { 
            type: 'sparkle', 
            style: 'width: 24px; height: 24px; background: linear-gradient(135deg, #f472b6, #7c3aed); transform: rotate(45deg); box-shadow: 0 4px 8px rgba(244,114,182,0.4); animation-delay: 2.5s;', 
            position: { top: '66%', left: '16%' }
        },
        { 
            type: 'sparkle', 
            style: 'width: 16px; height: 16px; background: linear-gradient(135deg, #10b981, #0d9488); transform: rotate(45deg); box-shadow: 0 4px 8px rgba(16,185,129,0.4);', 
            position: { top: '33%', right: '20%' }
        },
        
        // Floating orbs - Energy effects
        { 
            type: 'floating', 
            style: 'width: 32px; height: 32px; background: radial-gradient(circle, rgba(96,165,250,0.6) 0%, rgba(30,58,138,0.2) 100%); border-radius: 50%; filter: blur(2px);', 
            position: { bottom: '25%', right: '25%' }
        },
        { 
            type: 'floating', 
            style: 'width: 24px; height: 24px; background: radial-gradient(circle, rgba(147,51,234,0.6) 0%, rgba(88,28,135,0.2) 100%); border-radius: 50%; filter: blur(2px); animation-delay: 1.5s;', 
            position: { top: '50%', right: '16%' }
        },
    ];
    
    // Create and append elements
    elements.forEach(el => {
        const div = document.createElement('div');
        div.className = el.type + '-element';
        div.style.cssText = el.style;
        
        // Set position
        Object.keys(el.position).forEach(key => {
            div.style[key] = el.position[key];
        });
        
        bg.appendChild(div);
    });

    // Add spinning rings - Arena effects
    const rings = [
        { 
            style: 'bottom: 33%; left: 33%; width: 80px; height: 80px; border: 2px solid rgba(59,130,246,0.3); border-radius: 50%;',
            delay: 0
        },
        { 
            style: 'top: 20%; right: 33%; width: 64px; height: 64px; border: 2px solid rgba(34,211,238,0.3); border-radius: 50%;',
            delay: 4000
        }
    ];

    rings.forEach(ring => {
        const ringEl = document.createElement('div');
        ringEl.className = 'spin-element';
        ringEl.style.cssText = ring.style;
        if (ring.delay) {
            ringEl.style.animationDelay = `${ring.delay}ms`;
        }
        bg.appendChild(ringEl);
    });
}

// Navigation Functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Update active nav link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Update active nav link
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    const linkText = link.textContent.toLowerCase().replace(/\s+/g, '');
                    const sectionName = getSectionName(id);
                    
                    if (linkText === sectionName) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { 
        threshold: 0.6,
        rootMargin: '-20% 0px -20% 0px'
    });

    sections.forEach(section => {
        observer.observe(section);
    });
}

function getSectionName(id) {
    const mapping = {
        'home': 'anasayfa',
        'about': 'hakkımda', 
        'games': 'oyunlar',
        'contact': 'iletişim'
    };
    return mapping[id] || id;
}

// Skill Badge Functions
function handleSkillClick(skill) {
    switch(skill) {
        case 'Gaming':
            openGoogleDrive();
            break;
        case 'Teknoloji':
            openModal();
            break;
        case 'Eğlence':
            // No action for now
            showTooltip('Eğlence bağlantıları yakında eklenecek!');
            break;
        default:
            console.log(`${skill} clicked`);
    }
}

function openGoogleDrive() {
    window.open('https://drive.google.com/drive/my-drive?hl=tr', '_blank');
}

// Modal Functions
function openModal() {
    const modal = document.getElementById('technologyModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
    const modal = document.getElementById('technologyModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

function openDiscord() {
    window.open('https://discord.gg/pxygVF7R', '_blank');
    closeModal();
}

function openInstagram() {
    window.open('https://www.instagram.com/yavuz.krt06?igsh=MW5vdXQyaW5laDE0eQ%3D%3D', '_blank');
    closeModal();
}

// Contact Functions
function openEmail() {
    window.open('mailto:Yavuzkurtt06@gmail.com', '_blank');
}

function openInstagramProfile() {
    window.open('https://www.instagram.com/yavuz.krt06?igsh=MW5vdXQyaW5laDE0eQ%3D%3D', '_blank');
}

// Tooltip Function
function showTooltip(message) {
    // Create a simple tooltip
    const tooltip = document.createElement('div');
    tooltip.textContent = message;
    tooltip.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(30, 41, 59, 0.95);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        border: 1px solid rgba(59, 130, 246, 0.3);
        z-index: 1000;
        font-size: 0.875rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(tooltip);
    
    // Fade in
    tooltip.style.opacity = '0';
    setTimeout(() => {
        tooltip.style.transition = 'opacity 0.3s ease';
        tooltip.style.opacity = '1';
    }, 10);
    
    // Remove after 2 seconds
    setTimeout(() => {
        tooltip.style.opacity = '0';
        setTimeout(() => {
            if (tooltip.parentNode) {
                tooltip.parentNode.removeChild(tooltip);
            }
        }, 300);
    }, 2000);
}

// Event Listeners
function setupEventListeners() {
    // Close modal when clicking outside
    const modal = document.getElementById('technologyModal');
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    // Prevent modal content click from closing modal
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) {
        modalContent.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
}

// Smooth scroll enhancement for navigation
function enhanceNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });
}

// Performance optimizations
function optimizeAnimations() {
    // Reduce animations on slower devices
    if (navigator.hardwareConcurrency < 4) {
        const style = document.createElement('style');
        style.textContent = `
            .floating-element, .bounce-element, .sparkle-element {
                animation-duration: 8s !important;
            }
            .spin-element {
                animation-duration: 30s !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 Yavuz Kurt Website Loaded');
    
    // Initialize components
    createAnimatedBackground();
    setupEventListeners();
    updateActiveNavLink();
    enhanceNavigation();
    optimizeAnimations();
    
    // Add some loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Handle page visibility changes (pause animations when not visible)
document.addEventListener('visibilitychange', function() {
    const animatedBg = document.getElementById('animatedBg');
    if (document.hidden) {
        animatedBg.style.animationPlayState = 'paused';
        animatedBg.querySelectorAll('*').forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    } else {
        animatedBg.style.animationPlayState = 'running';
        animatedBg.querySelectorAll('*').forEach(el => {
            el.style.animationPlayState = 'running';
        });
    }
});