// ========================================
// CONFIGURAÇÃO DA LANDING PAGE
// ========================================

// ========================================
// INICIALIZAÇÃO AVANÇADA
// ========================================

// Inicialização principal
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Função principal de inicialização
function initializeApp() {
    // Inicializar sistemas de tracking
    initializeTracking();
    
    // Inicializar navegação
    initializeNavigation();
    
    // Inicializar animações
    initializeAnimations();
    
    // Inicializar otimizações de performance
    initializePerformanceOptimizations();
    
    // Inicializar funcionalidades de UX
    initializeUXFeatures();
    
    // Inicializar sistema de notificações
    initializeNotifications();
    
    // Track página carregada
    trackEvent('page_loaded', {
        pageTitle: document.title,
        pageUrl: window.location.href,
        referrer: document.referrer
    });
}

// Inicializar sistema de tracking
function initializeTracking() {
    trackTimeOnPage();
    trackScroll();
    trackElementClicks();
    trackFormInteractions();
    trackErrors();
    trackPerformance();
}

// Inicializar navegação
function initializeNavigation() {
    // Smooth scroll para links de navegação
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                trackEvent('navigation_click', {
                    target: this.getAttribute('href'),
                    targetText: this.textContent.trim()
                });
                
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Header scroll effect
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.classList.add('scrolled');
        } else {
            // Scrolling up
            header.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    });
}

// Inicializar animações
function initializeAnimations() {
    animateOnScroll();
    initializeCounters();
}

// Inicializar otimizações de performance
function initializePerformanceOptimizations() {
    // Lazy loading de imagens
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        observer.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Debounce para eventos de scroll
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // Executar ações de scroll aqui
        }, 100);
    });
}

// Inicializar funcionalidades de UX
function initializeUXFeatures() {
    // Adicionar data-track aos elementos importantes
    document.querySelectorAll('.cta-button').forEach(button => {
        button.setAttribute('data-track', 'cta_button');
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.setAttribute('data-track', 'nav_link');
    });
    
    // Inicializar tooltips
    initializeTooltips();
    
    // Inicializar sistema de feedback
    initializeFeedbackSystem();
}

// Inicializar sistema de notificações
function initializeNotifications() {
    // Criar container de notificações
    const notificationContainer = document.createElement('div');
    notificationContainer.id = 'notification-container';
    notificationContainer.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 10px;
    `;
    document.body.appendChild(notificationContainer);
}

// Inicializar tooltips
function initializeTooltips() {
    document.querySelectorAll('[data-tooltip]').forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

// Inicializar sistema de feedback
function initializeFeedbackSystem() {
    // Adicionar botão de feedback flutuante
    const feedbackButton = document.createElement('button');
    feedbackButton.innerHTML = '<i class="fas fa-comment"></i>';
    feedbackButton.className = 'feedback-button';
    feedbackButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: var(--primary-color);
        color: white;
        border: none;
        cursor: pointer;
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    feedbackButton.addEventListener('click', () => {
        showFeedbackModal();
    });
    
    document.body.appendChild(feedbackButton);
}

// Mostrar modal de feedback
function showFeedbackModal() {
    const modal = document.createElement('div');
    modal.className = 'feedback-modal';
    modal.innerHTML = `
        <div class="feedback-modal-content">
            <div class="feedback-header">
                <h3>Como podemos melhorar?</h3>
                <button class="close-feedback">&times;</button>
            </div>
            <form class="feedback-form">
                <textarea placeholder="Conte-nos sua experiência..." rows="4"></textarea>
                <div class="feedback-rating">
                    <span>Avaliação:</span>
                    <div class="stars">
                        <i class="fas fa-star" data-rating="1"></i>
                        <i class="fas fa-star" data-rating="2"></i>
                        <i class="fas fa-star" data-rating="3"></i>
                        <i class="fas fa-star" data-rating="4"></i>
                        <i class="fas fa-star" data-rating="5"></i>
            </div>
            </div>
                <button type="submit">Enviar Feedback</button>
            </form>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    document.body.appendChild(modal);
    
    // Event listeners
    modal.querySelector('.close-feedback').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // Rating stars
    modal.querySelectorAll('.stars i').forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            modal.querySelectorAll('.stars i').forEach((s, index) => {
                s.style.color = index < rating ? '#ffc107' : '#ddd';
            });
        });
    });
    
    // Form submit
    modal.querySelector('.feedback-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const feedback = modal.querySelector('textarea').value;
        const rating = modal.querySelectorAll('.stars i[style*="ffc107"]').length;
        
        trackEvent('feedback_submitted', {
            feedback: feedback,
            rating: rating
        });
        
        showNotification('Obrigado pelo seu feedback!', 'success');
        document.body.removeChild(modal);
    });
}

// Função para scroll suave para seções
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Track evento de navegação
        trackEvent('section_navigation', {
            targetSection: sectionId
        });
    }
}



// Função para animações no scroll
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    document.querySelectorAll('.feature, .testimonial-card, .about-text, .about-image').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Função para contador animado
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// ========================================
// SISTEMA AVANÇADO DE TRACKING E ANALYTICS
// ========================================

// Função para tracking de eventos
function trackEvent(eventName, data = {}) {
    const eventData = {
        ...data,
        timestamp: new Date().toISOString(),
        sessionId: getSessionId(),
        userId: getUserId(),
        pageUrl: window.location.href,
        userAgent: navigator.userAgent
    };
    
    console.log('Event tracked:', eventName, eventData);
    
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, eventData);
    }
    
    // Google Tag Manager
    if (typeof dataLayer !== 'undefined') {
        dataLayer.push({
            event: eventName,
            ...eventData
        });
    }
    
    // Salvar no localStorage para análise posterior
    saveEventToLocalStorage(eventName, eventData);
}

// Função para obter ID da sessão
function getSessionId() {
    let sessionId = sessionStorage.getItem('quiz_session_id');
    if (!sessionId) {
        sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        sessionStorage.setItem('quiz_session_id', sessionId);
    }
    return sessionId;
}

// Função para obter ID do usuário
function getUserId() {
    let userId = localStorage.getItem('quiz_user_id');
    if (!userId) {
        userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('quiz_user_id', userId);
    }
    return userId;
}

// Função para salvar eventos no localStorage
function saveEventToLocalStorage(eventName, eventData) {
    const events = JSON.parse(localStorage.getItem('quiz_events') || '[]');
    events.push({ eventName, eventData });
    
    // Manter apenas os últimos 100 eventos
    if (events.length > 100) {
        events.splice(0, events.length - 100);
    }
    
    localStorage.setItem('quiz_events', JSON.stringify(events));
}

// Função para tracking de tempo na página
function trackTimeOnPage() {
    const startTime = Date.now();
    
    window.addEventListener('beforeunload', () => {
        const timeSpent = Date.now() - startTime;
        trackEvent('time_on_page', {
            timeSpent: timeSpent,
            timeSpentSeconds: Math.round(timeSpent / 1000)
        });
    });
}

// Função para tracking de scroll
function trackScroll() {
    let maxScroll = 0;
    const scrollThresholds = [25, 50, 75, 100];
    const trackedThresholds = new Set();
    
    window.addEventListener('scroll', () => {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
        }
        
        scrollThresholds.forEach(threshold => {
            if (scrollPercent >= threshold && !trackedThresholds.has(threshold)) {
                trackedThresholds.add(threshold);
                trackEvent('scroll_depth', {
                    scrollPercent: threshold,
                    maxScroll: maxScroll
                });
            }
        });
    });
}

// Função para tracking de cliques em elementos
function trackElementClicks() {
    document.addEventListener('click', (e) => {
        const element = e.target.closest('[data-track]');
        if (element) {
            const trackData = element.dataset.track;
            trackEvent('element_click', {
                element: trackData,
                elementText: element.textContent.trim(),
                elementHref: element.href || null
            });
        }
    });
}

// Função para tracking de formulários
function trackFormInteractions() {
    document.addEventListener('submit', (e) => {
        const form = e.target;
        if (form.tagName === 'FORM') {
            trackEvent('form_submit', {
                formId: form.id || 'unnamed_form',
                formAction: form.action || null
            });
        }
    });
}

// Função para tracking de erros
function trackErrors() {
    window.addEventListener('error', (e) => {
        trackEvent('javascript_error', {
            message: e.message,
            filename: e.filename,
            lineno: e.lineno,
            colno: e.colno
        });
    });
}

// Função para tracking de performance
function trackPerformance() {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            if (perfData) {
                trackEvent('page_performance', {
                    loadTime: perfData.loadEventEnd - perfData.loadEventStart,
                    domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                    firstPaint: performance.getEntriesByType('paint').find(entry => entry.name === 'first-paint')?.startTime || 0,
                    firstContentfulPaint: performance.getEntriesByType('paint').find(entry => entry.name === 'first-contentful-paint')?.startTime || 0
                });
            }
        }, 0);
    });
}

// Event listeners para tracking
document.addEventListener('DOMContentLoaded', function() {
    // Track quiz start
    document.querySelectorAll('.cta-button').forEach(button => {
        button.addEventListener('click', () => {
            trackEvent('quiz_started');
        });
    });
    
    // Track quiz completion
    const originalShowResult = showResult;
    showResult = function() {
        trackEvent('quiz_completed', {
            answers: quizState.answers
        });
        originalShowResult();
    };
});

// Função para validação de formulário
function validateForm(formData) {
    const errors = [];
    
    if (!formData.name || formData.name.trim().length < 2) {
        errors.push('Nome deve ter pelo menos 2 caracteres');
    }
    
    if (!formData.email || !isValidEmail(formData.email)) {
        errors.push('Email inválido');
    }
    
    if (!formData.phone || formData.phone.trim().length < 10) {
        errors.push('Telefone deve ter pelo menos 10 dígitos');
    }
    
    return errors;
}

// Função para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Função para mostrar notificação
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${type === 'success' ? 'background: #10b981;' : 'background: #ef4444;'}
    `;
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 5 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Função para lazy loading de imagens
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Função para otimização de performance
function optimizePerformance() {
    // Lazy loading
    lazyLoadImages();
    
    // Debounce para scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // Executar ações de scroll aqui
        }, 100);
    });
}

// Inicializar otimizações
document.addEventListener('DOMContentLoaded', optimizePerformance);

// Função para modo escuro (opcional)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Carregar preferência de modo escuro
document.addEventListener('DOMContentLoaded', () => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
    }
});

// Exportar funções para uso global
window.scrollToSection = scrollToSection;
window.toggleDarkMode = toggleDarkMode;
window.toggleMobileMenu = toggleMobileMenu;
