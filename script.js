// Mobile navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scrolling for anchor links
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

// Active navigation link highlight for single page
if (window.location.pathname === '/' || window.location.pathname.includes('index.html')) {
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.borderBottom = '1px solid rgba(233, 236, 239, 0.8)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.borderBottom = '1px solid var(--border-color)';
        }
    }
});

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const email = formData.get('email') || 'Не указан';
        const service = formData.get('service');
        const level = formData.get('level') || 'Не указан';
        const format = formData.get('format') || 'Не важно';
        const message = formData.get('message') || 'Не указано';
        
        // Create Telegram message
        const telegramMessage = `🎓 Новая заявка с сайта L2ling.ru

👤 Имя: ${name}
📱 Телефон: ${phone}
📧 Email: ${email}
🎯 Услуга: ${getServiceName(service)}
📊 Уровень: ${getLevelName(level)}
💻 Формат: ${getFormatName(format)}
💬 Сообщение: ${message}

Дата: ${new Date().toLocaleString('ru-RU')}`;

        // Show success message
        showNotification('Заявка отправлена! Мы свяжемся с вами в течение 15 минут.', 'success');
        
        // Reset form
        this.reset();
        
        // In a real implementation, you would send this to your Telegram bot or email service
        console.log('Telegram message:', telegramMessage);
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function getServiceName(service) {
    const services = {
        'individual': 'Индивидуальные занятия',
        'group': 'Групповые занятия',
        'children': 'Детские группы',
        'business': 'Деловой английский',
        'exam': 'Подготовка к экзаменам',
        'consultation': 'Консультация'
    };
    return services[service] || service;
}

function getLevelName(level) {
    const levels = {
        'beginner': 'Beginner (начальный)',
        'elementary': 'Elementary (элементарный)',
        'pre-intermediate': 'Pre-Intermediate',
        'intermediate': 'Intermediate (средний)',
        'upper-intermediate': 'Upper-Intermediate',
        'advanced': 'Advanced (продвинутый)'
    };
    return levels[level] || level;
}

function getFormatName(format) {
    const formats = {
        'online': 'Онлайн',
        'offline': 'Оффлайн',
        'mixed': 'Смешанный'
    };
    return formats[format] || format;
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">
                ${type === 'success' ? '✓' : 'ℹ'}
            </div>
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#5865f2'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 16px;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        animation: slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 400px;
        min-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add CSS for notification animations
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .notification-icon {
        font-size: 1.25rem;
        font-weight: bold;
        flex-shrink: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
    }
    
    .notification-message {
        flex: 1;
        line-height: 1.4;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background-color 0.2s;
        flex-shrink: 0;
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.2);
    }
`;
document.head.appendChild(notificationStyles);

// Button interactions
document.querySelectorAll('.choose-plan-btn, .trial-btn, .service-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#' || !this.getAttribute('href')) {
            e.preventDefault();
            const planName = this.closest('.pricing-card, .service-card')?.querySelector('h3')?.textContent || 'услугу';
            showNotification(`Отлично! Свяжитесь с нами в Telegram для записи на "${planName}"`);
            
            // Scroll to contact section if it exists
            const contactSection = document.querySelector('#contact, .contact-section');
            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Test button functionality
const testBtn = document.querySelector('.test-btn');
if (testBtn) {
    testBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Тест уровня английского будет доступен в ближайшее время! Пока что свяжитесь с нами для консультации.');
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards';
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.advantage-card, .method-card, .pricing-card, .contact-card, .service-card, .format-card, .team-member, .package-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Add CSS for fade in animation
const fadeInStyles = document.createElement('style');
fadeInStyles.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInStyles);

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.3s ease';
});

// Set initial body opacity
document.body.style.opacity = '0';

// Telegram button click tracking
document.querySelectorAll('.telegram-btn, .action-btn.telegram').forEach(btn => {
    btn.addEventListener('click', function() {
        // You can add analytics tracking here
        console.log('Telegram button clicked');
        showNotification('Переходим в Telegram...', 'info');
    });
});

// Email button click tracking
document.querySelectorAll('.action-btn.email').forEach(btn => {
    btn.addEventListener('click', function() {
        console.log('Email button clicked');
        showNotification('Открываем почтовый клиент...', 'info');
    });
});

// Handle floating animations timing
const floatingElements = document.querySelectorAll('.floating-badge, .speech-bubble');
floatingElements.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.5}s`;
});

// Add hover effects to cards
document.querySelectorAll('.advantage-card, .method-card, .contact-card, .service-card, .format-card, .team-member').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Parallax effect for hero section (subtle)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection && window.innerWidth > 768) {
        const speed = scrolled * 0.1;
        heroSection.style.transform = `translateY(${speed}px)`;
    }
});

// Form validation enhancements
const formInputs = document.querySelectorAll('input[required], select[required], textarea[required]');
formInputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (!this.value.trim()) {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = 'var(--border-color)';
        }
    });
    
    input.addEventListener('input', function() {
        if (this.value.trim()) {
            this.style.borderColor = 'var(--primary-blue)';
        }
    });
});

// Phone number formatting
const phoneInputs = document.querySelectorAll('input[type="tel"]');
phoneInputs.forEach(input => {
    input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 1) {
                value = '+7';
            } else if (value.length <= 4) {
                value = `+7 (${value.slice(1)}`;
            } else if (value.length <= 7) {
                value = `+7 (${value.slice(1, 4)}) ${value.slice(4)}`;
            } else if (value.length <= 9) {
                value = `+7 (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7)}`;
            } else {
                value = `+7 (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7, 9)}-${value.slice(9, 11)}`;
            }
        }
        e.target.value = value;
    });
});

// Preload images for better performance
const imagesToPreload = [
    'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/4050287/pexels-photo-4050287.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4050288/pexels-photo-4050288.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400'
];

imagesToPreload.forEach(src => {
    const img = new Image();
    img.src = src;
});

// Add smooth transitions to all interactive elements
const interactiveElements = document.querySelectorAll('button, a, input, select, textarea, .card, .btn');
interactiveElements.forEach(element => {
    element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
});

// Console welcome message
console.log(`
🎓 L2ling.ru - English Learning Website
📧 Contact: info@l2ling.ru
💬 Telegram: @yourusername
🌐 Location: Volgograd, Russia

Website loaded successfully! 
Built with modern web technologies for optimal performance.
`);

// Error handling for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.style.display = 'none';
        console.warn('Failed to load image:', this.src);
    });
});

// Accessibility improvements
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close mobile menu
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
        
        // Close notifications
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notification => notification.remove());
    }
});

// Focus management for mobile menu
if (navMenu) {
    navMenu.addEventListener('transitionend', function() {
        if (this.classList.contains('active')) {
            const firstLink = this.querySelector('.nav-link');
            if (firstLink) firstLink.focus();
        }
    });
}