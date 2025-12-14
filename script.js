// Feed de Estilo - AMERICANINO
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initThemeToggle();
    initHeroCarousel();
    initFeedInteractions();
    initAIRecommendations();
    initTrendingStyles();
    initCommunityActivity();
    initQuickActions();
    initNotifications();
    initScrollAnimations();
});

// Theme Toggle Functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    
    // Update button icon based on current theme
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Apply new theme
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update button icon
        updateThemeIcon(newTheme);
        
        // Add transition effect
        body.style.transition = 'all 0.3s ease';
        
        // Show notification
        showNotification(`Modo ${newTheme === 'dark' ? 'oscuro' : 'claro'} activado`, 'success');
        
        // Add cool animation to button
        this.style.transform = 'scale(1.2) rotate(180deg)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 300);
    });
}

// Update Theme Icon
function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Hero Carousel
function initHeroCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === index);
        });
        
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function prevSlide() {
        const prev = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prev);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopSlideShow() {
        clearInterval(slideInterval);
    }

    // Event listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        stopSlideShow();
        startSlideShow();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        stopSlideShow();
        startSlideShow();
    });

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            stopSlideShow();
            startSlideShow();
        });
    });

    // Pause on hover
    const carousel = document.querySelector('.hero-carousel');
    carousel.addEventListener('mouseenter', stopSlideShow);
    carousel.addEventListener('mouseleave', startSlideShow);

    // Start slideshow
    startSlideShow();
}

// Feed Interactions
function initFeedInteractions() {
    // Like functionality
    const likeButtons = document.querySelectorAll('.like-btn');
    likeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            toggleLike(this);
        });
    });

    // Follow functionality
    const followButtons = document.querySelectorAll('.follow-btn');
    followButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            toggleFollow(this);
        });
    });

    // Save functionality
    const saveButtons = document.querySelectorAll('.save-btn');
    saveButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            toggleSave(this);
        });
    });

    // Product tag interactions
    const productTags = document.querySelectorAll('.product-tag');
    productTags.forEach(tag => {
        tag.addEventListener('click', function() {
            showProductModal(this);
        });
    });
}

// Toggle Like
function toggleLike(button) {
    const icon = button.querySelector('i');
    const countSpan = button.querySelector('span');
    const isLiked = button.classList.contains('liked');
    
    if (isLiked) {
        button.classList.remove('liked');
        icon.className = 'far fa-heart';
        countSpan.textContent = parseInt(countSpan.textContent) - 1;
        showNotification('Removido de favoritos', 'info');
    } else {
        button.classList.add('liked');
        icon.className = 'fas fa-heart';
        countSpan.textContent = parseInt(countSpan.textContent) + 1;
        showNotification('Agregado a favoritos', 'success');
        
        // Create heart particles
        createHeartParticles(button);
    }
}

// Toggle Follow
function toggleFollow(button) {
    const isFollowing = button.textContent === 'Siguiendo';
    
    if (isFollowing) {
        button.textContent = 'Seguir';
        button.style.background = 'var(--primary-color)';
        showNotification('Dejaste de seguir', 'info');
    } else {
        button.textContent = 'Siguiendo';
        button.style.background = 'var(--text-secondary)';
        showNotification('Ahora sigues a este usuario', 'success');
    }
}

// Toggle Save
function toggleSave(button) {
    const icon = button.querySelector('i');
    const isSaved = button.classList.contains('saved');
    
    if (isSaved) {
        button.classList.remove('saved');
        icon.className = 'far fa-bookmark';
        showNotification('Removido de guardados', 'info');
    } else {
        button.classList.add('saved');
        icon.className = 'fas fa-bookmark';
        showNotification('Guardado en tu colección', 'success');
    }
}

// Create Heart Particles
function createHeartParticles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = '♥';
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.color = '#ff4444';
        particle.style.fontSize = '16px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.transition = 'all 1s ease-out';
        
        document.body.appendChild(particle);
        
        // Animate particle
        setTimeout(() => {
            const angle = (i * 45) * (Math.PI / 180);
            const distance = 60 + Math.random() * 40;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance - 30;
            
            particle.style.left = endX + 'px';
            particle.style.top = endY + 'px';
            particle.style.opacity = '0';
            particle.style.transform = 'scale(0.3)';
        }, 10);
        
        // Remove particle
        setTimeout(() => {
            if (document.body.contains(particle)) {
                document.body.removeChild(particle);
            }
        }, 1000);
    }
}

// AI Recommendations
function initAIRecommendations() {
    const recommendationItems = document.querySelectorAll('.recommendation-item');
    
    recommendationItems.forEach(item => {
        item.addEventListener('click', function() {
            const productName = this.querySelector('h4').textContent;
            const productPrice = this.querySelector('.price').textContent;
            
            showProductModal(this, productName, productPrice);
        });
    });
    
    // Simulate AI learning
    simulateAILearning();
}

// Simulate AI Learning
function simulateAILearning() {
    const recommendations = [
        {
            name: 'Camiseta Básica',
            reason: 'Basado en tu estilo',
            price: '$29.99',
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop'
        },
        {
            name: 'Jeans Clásicos',
            reason: 'Perfecto para ti',
            price: '$49.99',
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=80&h=80&fit=crop'
        },
        {
            name: 'Chaqueta Deportiva',
            reason: 'Recomendado por IA',
            price: '$79.99',
            image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=80&h=80&fit=crop'
        }
    ];
    
    // Update recommendations every 30 seconds
    setInterval(() => {
        updateRecommendations(recommendations);
    }, 30000);
}

// Update Recommendations
function updateRecommendations(recommendations) {
    const widget = document.querySelector('.ai-recommendations .widget-content');
    const items = widget.querySelectorAll('.recommendation-item');
    
    items.forEach((item, index) => {
        const rec = recommendations[index];
        item.querySelector('h4').textContent = rec.name;
        item.querySelector('p').textContent = rec.reason;
        item.querySelector('.price').textContent = rec.price;
        item.querySelector('img').src = rec.image;
        
        // Add animation
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
            item.style.transform = 'scale(1)';
        }, 200);
    });
}

// Trending Styles
function initTrendingStyles() {
    const trendingItems = document.querySelectorAll('.trending-item');
    
    trendingItems.forEach(item => {
        item.addEventListener('click', function() {
            const trendName = this.querySelector('h4').textContent;
            showTrendingModal(trendName);
        });
    });
    
    // Update trending data
    updateTrendingData();
}

// Update Trending Data
function updateTrendingData() {
    const trends = [
        { name: 'Street Style', count: '2.3k', change: '+15%' },
        { name: 'Minimalist', count: '1.8k', change: '+8%' },
        { name: 'Vintage', count: '1.5k', change: '+12%' },
        { name: 'Sporty', count: '2.1k', change: '+6%' }
    ];
    
    setInterval(() => {
        const items = document.querySelectorAll('.trending-item');
        items.forEach((item, index) => {
            const trend = trends[index];
            item.querySelector('h4').textContent = trend.name;
            item.querySelector('p').textContent = trend.change + ' esta semana';
            item.querySelector('.trending-count').textContent = trend.count;
        });
    }, 45000);
}

// Community Activity
function initCommunityActivity() {
    const activityItems = document.querySelectorAll('.activity-item');
    
    activityItems.forEach(item => {
        item.addEventListener('click', function() {
            const userName = this.querySelector('strong').textContent;
            showUserProfile(userName);
        });
    });
    
    // Simulate real-time activity
    simulateCommunityActivity();
}

// Simulate Community Activity
function simulateCommunityActivity() {
    const activities = [
        { user: 'María', action: 'compartió un look', time: 'hace 2 horas' },
        { user: 'Carlos', action: 'compró una chaqueta', time: 'hace 4 horas' },
        { user: 'Ana', action: 'siguió una tendencia', time: 'hace 6 horas' },
        { user: 'Luis', action: 'comentó en un post', time: 'hace 8 horas' },
        { user: 'Sofia', action: 'guardó un producto', time: 'hace 10 horas' }
    ];
    
    setInterval(() => {
        const widget = document.querySelector('.community-activity .widget-content');
        const items = widget.querySelectorAll('.activity-item');
        
        // Update with new random activity
        const randomActivity = activities[Math.floor(Math.random() * activities.length)];
        const firstItem = items[0];
        
        firstItem.querySelector('strong').textContent = randomActivity.user;
        firstItem.querySelector('p').innerHTML = `<strong>${randomActivity.user}</strong> ${randomActivity.action}`;
        firstItem.querySelector('.activity-time').textContent = randomActivity.time;
        
        // Add animation
        firstItem.style.transform = 'translateX(-100%)';
        setTimeout(() => {
            firstItem.style.transform = 'translateX(0)';
        }, 300);
    }, 60000);
}

// Quick Actions
function initQuickActions() {
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');
    
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.querySelector('span').textContent;
            handleQuickAction(action);
        });
    });
}

// Handle Quick Action
function handleQuickAction(action) {
    switch(action) {
        case 'Crear':
            showCreateModal();
            break;
        case 'Foto':
            showCameraModal();
            break;
        case 'Buscar':
            showSearchModal();
            break;
    }
}

// Show Product Modal
function showProductModal(element, productName, productPrice) {
    const img = element.querySelector('img');
    const imageSrc = img ? img.src : 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop';
    
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="modal-body">
                    <div class="modal-image">
                        <img src="${imageSrc}" alt="${productName}">
                    </div>
                    <div class="modal-info">
                        <h3>${productName}</h3>
                        <p class="modal-price">${productPrice}</p>
                        <p class="modal-description">Descripción del producto y detalles importantes.</p>
                        <div class="modal-actions">
                            <button class="btn btn-primary">Agregar al carrito</button>
                            <button class="btn btn-secondary">Ver detalles</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Close modal functionality
    const closeModal = () => {
        document.body.removeChild(modal);
        document.body.style.overflow = '';
    };
    
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    
    // Add to cart from modal
    modal.querySelector('.btn-primary').addEventListener('click', () => {
        addToCart(productName, productPrice);
        closeModal();
    });
}

// Add to Cart
function addToCart(productName, productPrice) {
    // Update cart count
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        let currentCount = parseInt(cartCount.textContent);
        cartCount.textContent = currentCount + 1;
    }
    
    // Show success notification
    showNotification(`${productName} agregado al carrito`, 'success');
    
    // Add animation to cart button
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.classList.add('cart-animate');
        setTimeout(() => {
            cartBtn.classList.remove('cart-animate');
        }, 600);
    }
}

// Notifications
function initNotifications() {
    const notificationBtn = document.querySelector('.notification-btn');
    
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            showNotificationsPanel();
        });
    }
}

// Show Notifications Panel
function showNotificationsPanel() {
    const panel = document.createElement('div');
    panel.className = 'notifications-panel';
    panel.innerHTML = `
        <div class="panel-overlay">
            <div class="panel-content">
                <div class="panel-header">
                    <h3>Notificaciones</h3>
                    <button class="panel-close">&times;</button>
                </div>
                <div class="panel-body">
                    <div class="notification-item">
                        <i class="fas fa-heart"></i>
                        <div class="notification-info">
                            <p>María le dio like a tu look</p>
                            <span>hace 5 minutos</span>
                        </div>
                    </div>
                    <div class="notification-item">
                        <i class="fas fa-shopping-bag"></i>
                        <div class="notification-info">
                            <p>Nueva colección disponible</p>
                            <span>hace 1 hora</span>
                        </div>
                    </div>
                    <div class="notification-item">
                        <i class="fas fa-fire"></i>
                        <div class="notification-info">
                            <p>Street Style está trending</p>
                            <span>hace 2 horas</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(panel);
    document.body.style.overflow = 'hidden';
    
    // Close panel functionality
    const closePanel = () => {
        document.body.removeChild(panel);
        document.body.style.overflow = '';
    };
    
    panel.querySelector('.panel-close').addEventListener('click', closePanel);
    panel.querySelector('.panel-overlay').addEventListener('click', closePanel);
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.style-post, .widget, .trending-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Show Trending Modal
function showTrendingModal(trendName) {
    showNotification(`Explorando tendencia: ${trendName}`, 'info');
}

// Show User Profile
function showUserProfile(userName) {
    showNotification(`Viendo perfil de ${userName}`, 'info');
}

// Show Create Modal
function showCreateModal() {
    showNotification('Funcionalidad de creación de contenido', 'info');
}

// Show Camera Modal
function showCameraModal() {
    showNotification('Funcionalidad de cámara', 'info');
}

// Show Search Modal
function showSearchModal() {
    showNotification('Funcionalidad de búsqueda', 'info');
}

// Add CSS for animations and modals
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .notification {
        position: fixed;
        top: 100px;
        right: 1rem;
        background: white;
        color: var(--text-primary);
        padding: 1rem 1.5rem;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        border-left: 4px solid var(--primary-color);
    }
    
    .notification-success {
        border-left-color: #10b981;
    }
    
    .notification-error {
        border-left-color: #ef4444;
    }
    
    .notification-info {
        border-left-color: var(--primary-color);
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .product-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
    }
    
    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(5px);
    }
    
    .modal-content {
        position: relative;
        background: white;
        border-radius: var(--radius-xl);
        max-width: 600px;
        width: 100%;
        max-height: 90vh;
        overflow: hidden;
        box-shadow: var(--shadow-xl);
    }
    
    .modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: rgba(0, 0, 0, 0.5);
        color: white;
        border: none;
        border-radius: 50%;
        width: 2rem;
        height: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-size: 1.25rem;
        z-index: 1;
    }
    
    .modal-body {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        padding: 2rem;
    }
    
    .modal-image img {
        width: 100%;
        height: 300px;
        object-fit: cover;
        border-radius: var(--radius-md);
    }
    
    .modal-info h3 {
        font-size: 1.5rem;
        font-weight: 700;
        margin-bottom: 0.5rem;
    }
    
    .modal-price {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--primary-color);
        margin-bottom: 1rem;
    }
    
    .modal-description {
        color: var(--text-secondary);
        margin-bottom: 2rem;
        line-height: 1.6;
    }
    
    .modal-actions {
        display: flex;
        gap: 1rem;
    }
    
    .notifications-panel {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
    }
    
    .panel-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(5px);
    }
    
    .panel-content {
        position: relative;
        background: white;
        border-radius: var(--radius-xl);
        max-width: 400px;
        width: 100%;
        max-height: 80vh;
        overflow: hidden;
        box-shadow: var(--shadow-xl);
    }
    
    .panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1.5rem;
        border-bottom: 1px solid var(--border-color);
    }
    
    .panel-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--text-secondary);
    }
    
    .panel-body {
        padding: 1rem;
    }
    
    .notification-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        border-radius: var(--radius-md);
        transition: background 0.3s ease;
    }
    
    .notification-item:hover {
        background: var(--bg-tertiary);
    }
    
    .notification-item i {
        color: var(--primary-color);
        font-size: 1.25rem;
    }
    
    .notification-info p {
        font-weight: 500;
        margin-bottom: 0.25rem;
    }
    
    .notification-info span {
        font-size: 0.875rem;
        color: var(--text-light);
    }
    
    .cart-animate {
        animation: cart-bounce 0.6s ease;
    }
    
    @keyframes cart-bounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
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
    
    @media (max-width: 768px) {
        .modal-body {
            grid-template-columns: 1fr;
            gap: 1rem;
            padding: 1rem;
        }
        
        .modal-actions {
            flex-direction: column;
        }
    }
`;
document.head.appendChild(additionalStyles);