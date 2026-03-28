// Enhanced JavaScript with Language and Theme Support
document.addEventListener('DOMContentLoaded', function() {
    // Language System
    let currentLang = localStorage.getItem('language') || 'es';
    
    // Theme System
    let currentTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Language Toggle
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        const langSpan = langToggle.querySelector('span');
        
        langToggle.addEventListener('click', function() {
            currentLang = currentLang === 'es' ? 'en' : 'es';
            localStorage.setItem('language', currentLang);
            langSpan.textContent = currentLang.toUpperCase();
            updateLanguage(currentLang);
        });
        
        // Initialize language
        langSpan.textContent = currentLang.toUpperCase();
    }
    
    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('i');
        
        themeToggle.addEventListener('click', function() {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('theme', currentTheme);
            document.documentElement.setAttribute('data-theme', currentTheme);
            
            // Update icon
            themeIcon.className = currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
            
            // Add transition effect
            document.body.style.transition = 'background 0.3s ease, color 0.3s ease';
            
            // Recreate network world for new theme
            createNetworkWorld();
        });
    }
    
    // Update Language Function
    function updateLanguage(lang) {
        document.querySelectorAll('[data-es][data-en]').forEach(element => {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = element.getAttribute(`data-${lang}`);
            } else {
                element.textContent = element.getAttribute(`data-${lang}`);
            }
        });
    }
    
    // Initialize language
    langSpan.textContent = currentLang.toUpperCase();
    updateLanguage(currentLang);
    
    // Mobile menu toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Smooth scrolling for anchor links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = currentTheme === 'dark' 
                ? 'rgba(10, 10, 15, 0.98)' 
                : 'rgba(255, 255, 255, 0.98)';
            navbar.style.backdropFilter = 'blur(25px)';
        } else {
            navbar.style.background = currentTheme === 'dark' 
                ? 'rgba(10, 10, 15, 0.95)' 
                : 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(20px)';
        }
    });
    
    // Interactive Chat Simulation
    function simulateUserMessage(message) {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;
        
        // Remove typing indicator if exists
        const existingTyping = chatMessages.querySelector('.typing-indicator');
        if (existingTyping) {
            existingTyping.remove();
        }
        
        // Add user message
        const userMessage = document.createElement('div');
        userMessage.className = 'message user';
        userMessage.style.opacity = '0';
        userMessage.innerHTML = `<span>${message}</span>`;
        chatMessages.appendChild(userMessage);
        
        // Animate user message
        setTimeout(() => {
            userMessage.style.opacity = '1';
            userMessage.style.animation = 'message-slide 0.5s ease forwards';
        }, 100);
        
        // Show typing indicator
        setTimeout(() => {
            const typingIndicator = document.createElement('div');
            typingIndicator.className = 'message bot typing-indicator';
            typingIndicator.innerHTML = `
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            `;
            typingIndicator.style.opacity = '0';
            chatMessages.appendChild(typingIndicator);
            
            setTimeout(() => {
                typingIndicator.style.opacity = '1';
                typingIndicator.style.animation = 'message-slide 0.5s ease forwards';
            }, 100);
        }, 800);
        
        // Generate AI response
        setTimeout(() => {
            const typingIndicator = chatMessages.querySelector('.typing-indicator');
            if (typingIndicator) {
                typingIndicator.remove();
            }
            
            const aiResponse = generateAIResponse(message);
            const botMessage = document.createElement('div');
            botMessage.className = 'message bot';
            botMessage.style.opacity = '0';
            botMessage.innerHTML = `<span>${aiResponse}</span>`;
            chatMessages.appendChild(botMessage);
            const totalMessages = chatMessages.querySelectorAll('.message').length;

if (totalMessages > 10) {
    setTimeout(() => {
        chatMessages.innerHTML = `
            <div class="message bot">
                <span>✨ ¡Hola! Soy tu asistente premium de Ketia. ¿En qué puedo ayudarte hoy?</span>
            </div>

            <div class="message user">
                <span>Quiero saber los precios</span>
            </div>

            <div class="message bot">
                <span>Claro. Te ayudo con eso 🙌 Tenemos planes adaptados a cada negocio. ¿Quieres que te muestre opciones rápidas o una propuesta personalizada?</span>
            </div>

            <div class="message user">
                <span>También quiero agendar una demo</span>
            </div>

            <div class="message bot">
                <span>Perfecto 🚀 Podemos agendar una demo para mostrarte cómo Ketia responde clientes, agenda citas y ayuda a vender más.</span>
            </div>
        `;
    }, 1800);
}
            setTimeout(() => {
                botMessage.style.opacity = '1';
                botMessage.style.animation = 'message-slide 0.5s ease forwards';
            }, 100);
            
            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 2500);
    }
    
    function generateAIResponse(userMessage) {
        const responses = {
            'Necesito información sobre precios': {
                es: '💰 ¡Perfecto! Te ofrezco planes desde $99/mes. ¿Te gustaría ver nuestros paquetes Premium, Business o Enterprise?',
                en: '💰 Perfect! I offer plans from $99/month. Would you like to see our Premium, Business, or Enterprise packages?'
            },
            'Quiero agendar una demo': {
                es: '📅 ¡Excelente elección! Tengo disponible hoy a las 3PM o mañana a las 10AM. ¿Cuál prefieres?',
                en: '📅 Excellent choice! I have availability today at 3PM or tomorrow at 10AM. Which do you prefer?'
            },
            '¿Cómo funciona?': {
                es: '⚙️ Es simple: 1) Configuro tu agente IA, 2) Se integra con tus canales, 3) Empieza a vender y atender 24/7. ¿Quieres que te muestre una demo?',
                en: '⚙️ It\'s simple: 1) I configure your AI agent, 2) It integrates with your channels, 3) Start selling and serving 24/7. Want me to show you a demo?'
            }
        };
        
        const response = responses[userMessage];
        if (response) {
            return currentLang === 'es' ? response.es : response.en;
        }
        
        // Default response
        const defaultResponses = {
            es: '🤖 Entendido. Soy un agente IA premium de Ketia. Puedo ayudarte con ventas, soporte y automatización. ¿Qué necesitas?',
            en: '🤖 Understood. I\'m a premium AI agent from Ketia. I can help you with sales, support, and automation. What do you need?'
        };
        
        return currentLang === 'es' ? defaultResponses.es : defaultResponses.en;
    }
    
    // Make function global
    window.simulateUserMessage = simulateUserMessage;
    
    // Enhanced Chat Animation for Premium Showcase
    function initPremiumChatAnimation() {
        // Initial animation is now handled by user interactions
        console.log('Interactive chat simulation ready');
    }
    
    // Start premium chat animation
    initPremiumChatAnimation();
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .benefit-card, .use-case-card, .channel-feature');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Typing animation for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const spans = heroTitle.querySelectorAll('span');
        spans.forEach((span, index) => {
            span.style.opacity = '0';
            span.style.animation = `fadeInUp 0.8s ease ${index * 0.3}s forwards`;
        });
    }
    
    // Add fadeInUp animation
    const style = document.createElement('style');
    style.textContent = `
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
        
        .nav-menu.active {
            display: flex !important;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: ${currentTheme === 'dark' ? 'rgba(10, 10, 15, 0.98)' : 'rgba(255, 255, 255, 0.98)'};
            backdrop-filter: blur(25px);
            flex-direction: column;
            padding: 2rem;
            border-top: 1px solid ${currentTheme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
        }
        
        .nav-toggle.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .nav-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
        
        @keyframes particle-float {
            0% {
                opacity: 0;
                transform: translateY(0) scale(0);
            }
            20% {
                opacity: 1;
                transform: translateY(-20px) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-100px) scale(0.5);
            }
        }
        
        @keyframes ripple {
            to {
                width: 200px;
                height: 200px;
                opacity: 0;
            }
        }
        
        @keyframes node-pulse {
            0%, 100% {
                transform: scale(1);
                box-shadow: 0 0 20px rgba(0, 102, 255, 0.5);
            }
            50% {
                transform: scale(1.1);
                box-shadow: 0 0 40px rgba(0, 102, 255, 0.8);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Counter animation for stats
    function animateCounter(element, target, suffix = '') {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 30);
    }
    
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const text = entry.target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                const suffix = text.replace(/[0-9]/g, '');
                
                if (text.includes('x')) {
                    animateCounter(entry.target, number * 10, 'x');
                    setTimeout(() => {
                        entry.target.textContent = text;
                    }, 1500);
                } else if (text.includes('%')) {
                    animateCounter(entry.target, number, '%');
                } else {
                    entry.target.textContent = text;
                }
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => statsObserver.observe(stat));
    
    // Enhanced particle effect with network nodes
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background: linear-gradient(135deg, ${currentTheme === 'dark' ? '#0066ff, #00d4ff' : '#2563eb, #0ea5e9'});
            border-radius: 50%;
            pointer-events: none;
            opacity: 0;
            animation: particle-float ${Math.random() * 3 + 2}s ease-out forwards;
        `;
        
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight;
        
        particle.style.left = startX + 'px';
        particle.style.top = startY + 'px';
        
        const heroParticles = document.querySelector('.hero-particles');
        if (heroParticles) {
            heroParticles.appendChild(particle);
        }
        
        setTimeout(() => {
            particle.remove();
        }, 5000);
    }
    
    // Network World Animation
    function createNetworkWorld() {
        const networkWorld = document.getElementById('networkWorld');
        if (!networkWorld) return;
        
        // Clear existing network
        networkWorld.innerHTML = '';
        
        // Create network nodes
        const nodeCount = 15;
        const nodes = [];
        
        for (let i = 0; i < nodeCount; i++) {
            const node = document.createElement('div');
            node.className = 'network-node';
            
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            
            node.style.left = x + '%';
            node.style.top = y + '%';
            node.style.animationDelay = Math.random() * 6 + 's';
            
            networkWorld.appendChild(node);
            nodes.push({ element: node, x, y });
        }
        
        // Create connections between nearby nodes
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const distance = Math.sqrt(
                    Math.pow(nodes[i].x - nodes[j].x, 2) + 
                    Math.pow(nodes[i].y - nodes[j].y, 2)
                );
                
                if (distance < 30) { // Connect nodes that are close
                    const line = document.createElement('div');
                    line.className = 'network-line';
                    
                    const x1 = nodes[i].x;
                    const y1 = nodes[i].y;
                    const x2 = nodes[j].x;
                    const y2 = nodes[j].y;
                    
                    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
                    const length = distance;
                    
                    line.style.left = x1 + '%';
                    line.style.top = y1 + '%';
                    line.style.width = length + '%';
                    line.style.transform = `rotate(${angle}deg)`;
                    line.style.animationDelay = Math.random() * 3 + 's';
                    
                    networkWorld.appendChild(line);
                }
            }
        }
    }
    
    // Initialize network world
    createNetworkWorld();
    
    // Recreate network on window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(createNetworkWorld, 250);
    });
    
    // Create particles periodically
    setInterval(createParticle, 200);
    
    // Enhanced button interactions
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                width: 0;
                height: 0;
                left: ${x}px;
                top: ${y}px;
                transform: translate(-50%, -50%);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Enhanced scroll-based parallax
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-particles, .hero-grid');
        
        parallaxElements.forEach(element => {
            const speed = element.classList.contains('hero-particles') ? 0.5 : 0.3;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Enhanced channel animations
    const channelItems = document.querySelectorAll('.channel-item');
    channelItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.5}s`;
        item.style.animation = `pulse 2s ease-in-out ${index * 0.5}s infinite`;
    });
    
    // Enhanced AI visualization
    const aiNodes = document.querySelectorAll('.node');
    aiNodes.forEach((node, index) => {
        node.style.animationDelay = `${index * 0.3}s`;
        node.style.animation = `node-pulse 3s ease-in-out ${index * 0.3}s infinite`;
    });
    
    // Performance optimization
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(() => {
            // Scroll-based animations here
        });
    });
    
    // Console Easter egg
    console.log('%c🤖 Agentes IA - Enhanced Version', 'font-size: 20px; font-weight: bold; background: linear-gradient(135deg, #0066ff, #00d4ff); color: white; padding: 10px; border-radius: 5px;');
    console.log('%c🌍 Language: %s | 🎨 Theme: %s', 'font-size: 14px; color: #00d4ff;', currentLang.toUpperCase(), currentTheme);
});
