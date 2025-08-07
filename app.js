// Transurb Bauru - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Navigation elements
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav__link');
    const sections = document.querySelectorAll('.section');
    
    // Quick access cards
    const quickCards = document.querySelectorAll('.quick-card');
    
    // Search functionality
    const searchBox = document.querySelector('.search-box');
    const searchInput = document.querySelector('.search-box__input');
    const searchButton = document.querySelector('.search-box__button');
    const lineSearchInput = document.querySelector('.search-line .form-control');
    const lineSearchButton = document.querySelector('.search-line .btn');
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    
    // Mobile Navigation Toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Update ARIA attributes for accessibility
            const isOpen = navMenu.classList.contains('active');
            navToggle.setAttribute('aria-expanded', isOpen);
            navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
        });
    }
    
    // Section Navigation - Fixed mapping
    function showSection(targetId) {
        console.log('Showing section:', targetId);
        
        // Hide all sections
        sections.forEach(section => {
            section.classList.add('section--hidden');
        });
        
        // Show target section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.remove('section--hidden');
        } else {
            console.error('Section not found:', targetId);
            // Default to home if section not found
            const homeSection = document.getElementById('home');
            if (homeSection) {
                homeSection.classList.remove('section--hidden');
            }
        }
        
        // Update active nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${targetId}`) {
                link.classList.add('active');
            }
        });
        
        // Close mobile menu
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (navToggle) {
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.setAttribute('aria-label', 'Abrir menu');
            }
        }
        
        // Update URL hash
        if (targetId !== 'home') {
            window.history.pushState(null, null, `#${targetId}`);
        } else {
            window.history.pushState(null, null, window.location.pathname);
        }
        
        // Scroll to top of page
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Navigation Link Click Handlers - Fixed
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            let targetId = 'home';
            
            if (href && href.startsWith('#')) {
                targetId = href.substring(1);
            }
            
            console.log('Nav link clicked:', href, 'Target ID:', targetId);
            showSection(targetId);
        });
    });
    
    // Logo click handler
    const navBrand = document.querySelector('.nav__brand');
    if (navBrand) {
        navBrand.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('home');
        });
        
        // Make it look clickable
        navBrand.style.cursor = 'pointer';
    }
    
    // Quick Card Navigation - Fixed
    quickCards.forEach(card => {
        card.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            console.log('Quick card clicked:', targetSection);
            if (targetSection) {
                showSection(targetSection);
            }
        });
        
        // Add keyboard support
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const targetSection = this.getAttribute('data-section');
                if (targetSection) {
                    showSection(targetSection);
                }
            }
        });
        
        // Make focusable
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        const cardTitle = card.querySelector('.quick-card__title');
        if (cardTitle) {
            card.setAttribute('aria-label', `Navegar para ${cardTitle.textContent}`);
        }
    });
    
    // Search Functionality - Fixed
    function performSearch(query) {
        if (!query || !query.trim()) {
            showNotification('Por favor, digite um destino para buscar', 'warning');
            if (searchInput) {
                searchInput.focus();
            }
            return;
        }
        
        // Add loading state
        if (searchButton) {
            const originalText = searchButton.textContent;
            searchButton.textContent = 'Buscando...';
            searchButton.disabled = true;
            
            // Simulate search with real-looking results
            setTimeout(() => {
                const destinations = [
                    { name: 'Shopping Bauru', line: 'Linha 23', time: '15 min' },
                    { name: 'Hospital Beneficência', line: 'Linha 12', time: '8 min' },
                    { name: 'Unesp Campus', line: 'Linha 15', time: '12 min' },
                    { name: 'Centro', line: 'Múltiplas linhas', time: '5-20 min' }
                ];
                
                const randomResult = destinations[Math.floor(Math.random() * destinations.length)];
                showNotification(
                    `Rota encontrada para "${query}": ${randomResult.line} - Próximo ônibus em ${randomResult.time}. Sistema em tempo real em desenvolvimento.`, 
                    'success'
                );
                
                // Reset button
                searchButton.textContent = originalText;
                searchButton.disabled = false;
                
                // Clear search input
                if (searchInput) {
                    searchInput.value = '';
                }
            }, 2000);
        }
    }
    
    // Search input - Fixed focus and input handling
    if (searchInput) {
        // Fix input focus issues
        searchInput.addEventListener('focus', function() {
            this.select();
        });
        
        searchInput.addEventListener('click', function() {
            this.select();
        });
        
        // Ensure input is responsive
        searchInput.addEventListener('input', function() {
            console.log('Search input value:', this.value);
        });
        
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch(this.value);
            }
        });
    }
    
    // Search button click
    if (searchButton) {
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            const query = searchInput ? searchInput.value : '';
            console.log('Search button clicked with query:', query);
            performSearch(query);
        });
    }
    
    // Line Search Functionality - Fixed
    function searchLine(query) {
        if (!query || !query.trim()) {
            showNotification('Digite o nome ou número da linha', 'warning');
            if (lineSearchInput) {
                lineSearchInput.focus();
            }
            return;
        }
        
        // Add loading state
        if (lineSearchButton) {
            const originalText = lineSearchButton.textContent;
            lineSearchButton.textContent = 'Buscando...';
            lineSearchButton.disabled = true;
            
            // Simulate line search with realistic results
            setTimeout(() => {
                const lines = [
                    { number: '23', route: 'Centro - Shopping Bauru', company: 'Grande Bauru' },
                    { number: '15', route: 'Centro - Unesp', company: 'Grande Bauru' },
                    { number: '12', route: 'Centro - Jardim Estoril', company: 'Cidade Sem Limites' },
                    { number: '08', route: 'Centro - Vila Industrial', company: 'Grande Bauru' }
                ];
                
                const matchingLine = lines.find(line => 
                    line.number.includes(query) || 
                    line.route.toLowerCase().includes(query.toLowerCase())
                ) || lines[Math.floor(Math.random() * lines.length)];
                
                showNotification(
                    `Linha encontrada: ${matchingLine.number} - ${matchingLine.route} (${matchingLine.company}). Horários detalhados em desenvolvimento.`, 
                    'info'
                );
                
                // Reset button
                lineSearchButton.textContent = originalText;
                lineSearchButton.disabled = false;
                
                // Clear input
                lineSearchInput.value = '';
            }, 1500);
        }
    }
    
    // Line search button
    if (lineSearchButton) {
        lineSearchButton.addEventListener('click', function(e) {
            e.preventDefault();
            const query = lineSearchInput ? lineSearchInput.value : '';
            searchLine(query);
        });
    }
    
    // Line search input enter key
    if (lineSearchInput) {
        lineSearchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchLine(this.value);
            }
        });
    }
    
    // Contact Form Handler - Enhanced
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };
            
            // Validate required fields
            if (!data.name || !data.email || !data.subject || !data.message) {
                showNotification('Por favor, preencha todos os campos obrigatórios', 'error');
                // Focus on first empty required field
                const requiredFields = ['name', 'email', 'subject', 'message'];
                for (let field of requiredFields) {
                    if (!data[field]) {
                        const fieldElement = document.getElementById(field);
                        if (fieldElement) {
                            fieldElement.focus();
                            break;
                        }
                    }
                }
                return;
            }
            
            // Validate email
            if (!isValidEmail(data.email)) {
                showNotification('Por favor, digite um email válido', 'error');
                const emailField = document.getElementById('email');
                if (emailField) {
                    emailField.focus();
                }
                return;
            }
            
            // Submit form (simulate)
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Enviando...';
            submitButton.disabled = true;
            
            // Add loading class to form
            this.classList.add('loading');
            
            // Simulate form submission
            setTimeout(() => {
                showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                contactForm.reset();
                
                // Reset button and form
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                this.classList.remove('loading');
                
                // Clear validation classes
                const formControls = this.querySelectorAll('.form-control');
                formControls.forEach(control => {
                    control.classList.remove('is-valid', 'is-invalid');
                });
            }, 2000);
        });
    }
    
    // Utility Functions
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => {
            notification.remove();
        });
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.textContent = message;
        
        // Color mapping for notification types
        const colors = {
            success: 'var(--color-success)',
            error: 'var(--color-error)',
            warning: 'var(--color-warning)',
            info: 'var(--color-info)'
        };
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            left: 20px;
            max-width: 400px;
            margin-left: auto;
            background: var(--color-surface);
            color: var(--color-text);
            padding: var(--space-16) var(--space-20);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            border-left: 4px solid ${colors[type] || colors.info};
            transform: translateY(-100px);
            opacity: 0;
            transition: all 0.3s ease;
            cursor: pointer;
            font-size: var(--font-size-sm);
            line-height: 1.4;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateY(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Auto remove after 6 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateY(-100px)';
                notification.style.opacity = '0';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }
        }, 6000);
        
        // Add click to dismiss
        notification.addEventListener('click', function() {
            this.style.transform = 'translateY(-100px)';
            this.style.opacity = '0';
            setTimeout(() => {
                if (this.parentNode) {
                    this.parentNode.removeChild(this);
                }
            }, 300);
        });
    }
    
    // Phone Number Formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length >= 11) {
                value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            } else if (value.length >= 7) {
                value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
            } else if (value.length >= 3) {
                value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2');
            }
            
            e.target.value = value;
        });
    }
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function(e) {
        const hash = window.location.hash.substring(1) || 'home';
        showSection(hash);
    });
    
    // Set initial section based on URL hash
    const initialHash = window.location.hash.substring(1) || 'home';
    showSection(initialHash);
    
    // Accessibility improvements
    document.addEventListener('keydown', function(e) {
        // Escape key closes mobile menu
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (navToggle) {
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.focus();
            }
        }
    });
    
    // Focus management for mobile menu
    if (navMenu) {
        navMenu.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                const focusableElements = this.querySelectorAll('a[href]');
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey && document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        });
    }
    
    // Add loading states to external links
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.addEventListener('click', function() {
            showNotification('Abrindo link externo...', 'info');
        });
    });
    
    // Form validation feedback
    const formControls = document.querySelectorAll('.form-control');
    formControls.forEach(control => {
        control.addEventListener('blur', function() {
            validateField(this);
        });
        
        control.addEventListener('input', function() {
            // Clear validation state on input
            this.classList.remove('is-invalid', 'is-valid');
        });
    });
    
    function validateField(field) {
        const value = field.value.trim();
        const isRequired = field.hasAttribute('required');
        
        if (isRequired && !value) {
            field.classList.add('is-invalid');
            field.classList.remove('is-valid');
            return false;
        }
        
        if (field.type === 'email' && value && !isValidEmail(value)) {
            field.classList.add('is-invalid');
            field.classList.remove('is-valid');
            return false;
        }
        
        if (value || !isRequired) {
            field.classList.add('is-valid');
            field.classList.remove('is-invalid');
        }
        
        return true;
    }
    
    // Add interaction tracking (for analytics)
    function trackInteraction(action, category, label) {
        // This would typically send data to analytics service
        console.log(`Analytics: ${category} - ${action} - ${label}`);
    }
    
    // Track quick card clicks
    quickCards.forEach(card => {
        card.addEventListener('click', function() {
            const cardTitle = this.querySelector('.quick-card__title');
            if (cardTitle) {
                trackInteraction('click', 'quick-access', cardTitle.textContent);
            }
        });
    });
    
    // Track search usage
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            trackInteraction('click', 'search', 'destination-search');
        });
    }
    
    if (lineSearchButton) {
        lineSearchButton.addEventListener('click', function() {
            trackInteraction('click', 'search', 'line-search');
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu && navMenu.classList.contains('active')) {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });
    
    // Performance optimization: Lazy load images if any are added later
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
    
    // Add visual feedback for interactive elements
    const interactiveElements = document.querySelectorAll('.quick-card, .partner-card, .sales-point, .card-type');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    console.log('Transurb Bauru website initialized successfully');
    console.log('Available sections:', Array.from(sections).map(s => s.id));
});