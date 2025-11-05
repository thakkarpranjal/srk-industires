// Press Bolt Middle East - Exact Homepage Replica JavaScript

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Scroll to Top Function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Initialize all website functionality
function initializeWebsite() {
    setupCarousel();
    setupModalFunctionality();
    setupNavigation();
    setupFormHandling();
    setupContactForm();
    setupScrollEffects();
    setupMobileMenu();
    setupDropdownMenus();
    
    // Check if we need to scroll to a specific product section
    if (window.location.pathname.includes('products.html')) {
        scrollToProductSection();
    }
}

// Carousel Functionality - Exact replica of original
let currentSlide = 0;
let slideInterval;
const totalSlides = 6;

function setupCarousel() {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Auto-advance carousel every 5 seconds
    slideInterval = setInterval(nextSlide, 5000);
    
    // Add click handlers to indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            goToSlide(index);
        });
    });
    
    // Pause carousel on hover
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', pauseCarousel);
    carouselContainer.addEventListener('mouseleave', resumeCarousel);
    
    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;
    
    carouselContainer.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    carouselContainer.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateCarousel();
}

function updateCarousel() {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Update slides
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
    
    // Update indicators
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

function pauseCarousel() {
    clearInterval(slideInterval);
}

function resumeCarousel() {
    slideInterval = setInterval(nextSlide, 5000);
}

// Modal Functionality - Exact replica of original
function openQuoteModal() {
    const modal = document.getElementById('quoteModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Focus on first input
    setTimeout(() => {
        document.getElementById('fullName').focus();
    }, 100);
}

function closeQuoteModal() {
    const modal = document.getElementById('quoteModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('quoteForm').reset();
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('quoteModal');
    if (event.target === modal) {
        closeQuoteModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeQuoteModal();
    }
});

// Navigation Setup
function setupNavigation() {
    // Active navigation highlighting for current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-list a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Add active class to parent dropdown if submenu item is active
    const activeLink = document.querySelector('.nav-list a.active');
    if (activeLink) {
        const parentDropdown = activeLink.closest('.dropdown');
        if (parentDropdown) {
            parentDropdown.querySelector('> a').classList.add('active');
        }
    }
    
    // Setup product navigation with scroll to section
    setupProductNavigation();
}

// Setup Product Navigation with Scroll to Section
function setupProductNavigation() {
    const productLinks = document.querySelectorAll('.submenu a');
    
    productLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productName = this.getAttribute('data-product');
            
            if (productName) {
                // Navigate to products page
                window.location.href = 'products.html';
                
                // Store the product name to scroll to after page load
                sessionStorage.setItem('scrollToProduct', productName);
            }
        });
    });
}

// Scroll to specific product section on products page
function scrollToProductSection() {
    const productName = sessionStorage.getItem('scrollToProduct');
    if (productName) {
        // Clear the stored product name
        sessionStorage.removeItem('scrollToProduct');
        
        // Wait for page to load, then scroll to the product
        setTimeout(() => {
            const productElement = document.querySelector(`[data-product="${productName}"]`);
            if (productElement) {
                productElement.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Add highlight effect
                productElement.classList.add('highlight-product');
                setTimeout(() => {
                    productElement.classList.remove('highlight-product');
                }, 3000);
            }
        }, 500);
    }
}

// Form Handling - Exact replica functionality
function setupFormHandling() {
    const form = document.getElementById('quoteForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show loading state
        showFormLoading();
        
        // Get form data
        const formData = new FormData(this);
        const data = {
            fullName: formData.get('fullName'),
            phoneNumber: formData.get('phoneNumber'),
            email: formData.get('email'),
            location: formData.get('location'),
            quoteRequest: formData.get('quoteRequest'),
            attachment: formData.get('attachment')
        };
        
        // Validation
        if (!validateForm(data)) {
            hideFormLoading();
            return;
        }
        
        // Simulate form submission (like original site)
        setTimeout(() => {
            hideFormLoading();
            showSuccessMessage();
            form.reset();
            closeQuoteModal();
        }, 2500);
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

// Form Validation
function validateForm(data) {
    const requiredFields = ['fullName', 'phoneNumber', 'email', 'location', 'quoteRequest'];
    let isValid = true;
    
    // Check required fields
    requiredFields.forEach(field => {
        if (!data[field] || data[field].trim() === '') {
            showFieldError(field, 'This field is required');
            isValid = false;
        }
    });
    
    // Email validation
    if (data.email && !isValidEmail(data.email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Phone validation
    if (data.phoneNumber && !isValidPhone(data.phoneNumber)) {
        showFieldError('phoneNumber', 'Please enter a valid phone number');
        isValid = false;
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    if (!value) {
        showFieldError(fieldName, 'This field is required');
        return false;
    }
    
    if (fieldName === 'email' && !isValidEmail(value)) {
        showFieldError(fieldName, 'Please enter a valid email address');
        return false;
    }
    
    if (fieldName === 'phoneNumber' && !isValidPhone(value)) {
        showFieldError(fieldName, 'Please enter a valid phone number');
        return false;
    }
    
    clearFieldError(field);
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const formGroup = field.closest('.form-group');
    
    // Remove existing error
    const existingError = formGroup.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #dc3545; font-size: 14px; margin-top: 5px;';
    
    formGroup.appendChild(errorDiv);
    field.style.borderColor = '#dc3545';
}

function clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    const errorDiv = formGroup.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
    field.style.borderColor = '#e9ecef';
}

// Loading State
function showFormLoading() {
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    submitBtn.style.opacity = '0.7';
    
    // Add spinner
    const spinner = document.createElement('span');
    spinner.innerHTML = ' <i class="fas fa-spinner fa-spin"></i>';
    submitBtn.appendChild(spinner);
}

function hideFormLoading() {
    const submitBtn = document.querySelector('.submit-btn');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send';
    submitBtn.style.opacity = '1';
    
    // Remove spinner
    const spinner = submitBtn.querySelector('.fa-spinner');
    if (spinner) {
        spinner.remove();
    }
}

// Success Message
function showSuccessMessage() {
    // Create success notification
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>Thank you for your quote request! We will contact you within 24 hours.</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Scroll Effects
function setupScrollEffects() {
    // Header scroll effect
    let lastScrollTop = 0;
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#ffffff';
            header.style.backdropFilter = 'none';
        }
        
        // Hide/show header on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    .nav-list a.active {
        color: #007bff;
        font-weight: 600;
    }
    
    .main-header {
        transition: all 0.3s ease;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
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
        gap: 10px;
    }
    
    .notification-content i {
        font-size: 18px;
    }
    
    .slide {
        transition: opacity 1s ease-in-out;
    }
    
    .indicator {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);

// Utility Functions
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

// Performance optimization
const debouncedScrollHandler = debounce(function() {
    // Scroll-based animations and effects
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Error handling
window.addEventListener('error', function(e) {
    console.error('Website error:', e.error);
});

// Mobile Menu Functionality
function setupMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mainNavigation = document.querySelector('.main-navigation');
    const navList = document.querySelector('.nav-list');
    
    if (mobileToggle && mainNavigation) {
        mobileToggle.addEventListener('click', function() {
            mainNavigation.classList.toggle('active');
            this.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on links
        if (navList) {
            navList.addEventListener('click', function(e) {
                if (e.target.tagName === 'A') {
                    mainNavigation.classList.remove('active');
                    mobileToggle.classList.remove('active');
                }
            });
        }
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileToggle.contains(e.target) && !mainNavigation.contains(e.target)) {
                mainNavigation.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    }
}

// Dropdown Menu Functionality
function setupDropdownMenus() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    // Close dropdown when clicking outside (single event listener)
    document.addEventListener('click', function(e) {
        dropdowns.forEach(dropdown => {
            const dropdownMenu = dropdown.querySelector('.dropdown-menu');
            const dropdownToggle = dropdown.querySelector('a');
            const isClickableDropdown = dropdownToggle && dropdownToggle.classList.contains('dropdown-toggle');
            
            if (isClickableDropdown && !dropdown.contains(e.target)) {
                dropdownMenu.style.opacity = '0';
                dropdownMenu.style.visibility = 'hidden';
                dropdownMenu.style.transform = 'translateY(-10px)';
            }
        });
    });
    
    dropdowns.forEach(dropdown => {
        const dropdownMenu = dropdown.querySelector('.dropdown-menu');
        const submenus = dropdown.querySelectorAll('.dropdown-submenu');
        const dropdownToggle = dropdown.querySelector('a');
        const isClickableDropdown = dropdownToggle && dropdownToggle.classList.contains('dropdown-toggle');
        
        // Handle clickable dropdowns (like Technical Information)
        if (isClickableDropdown) {
            dropdownToggle.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Close all other dropdowns first
                dropdowns.forEach(otherDropdown => {
                    if (otherDropdown !== dropdown) {
                        const otherMenu = otherDropdown.querySelector('.dropdown-menu');
                        otherMenu.style.opacity = '0';
                        otherMenu.style.visibility = 'hidden';
                        otherMenu.style.transform = 'translateY(-10px)';
                    }
                });
                
                // Toggle current dropdown
                const isVisible = dropdownMenu.style.opacity === '1' && dropdownMenu.style.visibility === 'visible';
                dropdownMenu.style.opacity = isVisible ? '0' : '1';
                dropdownMenu.style.visibility = isVisible ? 'hidden' : 'visible';
                dropdownMenu.style.transform = isVisible ? 'translateY(-10px)' : 'translateY(0)';
            });
        } else {
            // Handle hover dropdowns (like Products)
            dropdown.addEventListener('mouseenter', function() {
                dropdownMenu.style.opacity = '1';
                dropdownMenu.style.visibility = 'visible';
                dropdownMenu.style.transform = 'translateY(0)';
            });
            
            dropdown.addEventListener('mouseleave', function() {
                dropdownMenu.style.opacity = '0';
                dropdownMenu.style.visibility = 'hidden';
                dropdownMenu.style.transform = 'translateY(-10px)';
            });
        }
        
        // Handle submenus
        submenus.forEach(submenu => {
            const submenuList = submenu.querySelector('.submenu');
            
            submenu.addEventListener('mouseenter', function() {
                submenuList.style.opacity = '1';
                submenuList.style.visibility = 'visible';
                submenuList.style.transform = 'translateX(0)';
            });
            
            submenu.addEventListener('mouseleave', function() {
                submenuList.style.opacity = '0';
                submenuList.style.visibility = 'hidden';
                submenuList.style.transform = 'translateX(-10px)';
            });
        });
    });
    
    // Handle mobile dropdowns
    const mobileDropdowns = document.querySelectorAll('.dropdown');
    
    mobileDropdowns.forEach(dropdown => {
        const dropdownToggle = dropdown.querySelector('a');
        const dropdownMenu = dropdown.querySelector('.dropdown-menu');
        
        dropdownToggle.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdownMenu.style.display = dropdownMenu.style.display === 'block' ? 'none' : 'block';
            }
        });
    });
}

// Global function for mobile menu toggle
function toggleMobileMenu() {
    const mainNavigation = document.querySelector('.main-navigation');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    
    if (mainNavigation && mobileToggle) {
        mainNavigation.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    }
}

// Contact Form Handling
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            showContactFormLoading();
            
            // Get form data
            const formData = new FormData(this);
            const data = {
                contactName: formData.get('contactName'),
                contactEmail: formData.get('contactEmail'),
                contactPhone: formData.get('contactPhone'),
                contactCompany: formData.get('contactCompany'),
                contactSubject: formData.get('contactSubject'),
                contactMessage: formData.get('contactMessage')
            };
            
            // Validation
            if (!validateContactForm(data)) {
                hideContactFormLoading();
                return;
            }
            
            // Simulate form submission
            setTimeout(() => {
                hideContactFormLoading();
                showContactSuccessMessage();
                contactForm.reset();
            }, 2500);
        });
    }
}

// Contact Form Validation
function validateContactForm(data) {
    const requiredFields = ['contactName', 'contactEmail', 'contactSubject', 'contactMessage'];
    let isValid = true;
    
    // Check required fields
    requiredFields.forEach(field => {
        if (!data[field] || data[field].trim() === '') {
            showContactFieldError(field, 'This field is required');
            isValid = false;
        }
    });
    
    // Email validation
    if (data.contactEmail && !isValidEmail(data.contactEmail)) {
        showContactFieldError('contactEmail', 'Please enter a valid email address');
        isValid = false;
    }
    
    return isValid;
}

function showContactFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const formGroup = field.closest('.form-group');
    
    // Remove existing error
    const existingError = formGroup.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #dc3545; font-size: 14px; margin-top: 5px;';
    
    formGroup.appendChild(errorDiv);
    field.style.borderColor = '#dc3545';
}

function clearContactFieldError(field) {
    const formGroup = field.closest('.form-group');
    const errorDiv = formGroup.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
    field.style.borderColor = '#e9ecef';
}

// Contact Form Loading State
function showContactFormLoading() {
    const submitBtn = document.querySelector('.contact-submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    submitBtn.style.opacity = '0.7';
    
    // Add spinner
    const spinner = document.createElement('span');
    spinner.innerHTML = ' <i class="fas fa-spinner fa-spin"></i>';
    submitBtn.appendChild(spinner);
}

function hideContactFormLoading() {
    const submitBtn = document.querySelector('.contact-submit-btn');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
    submitBtn.style.opacity = '1';
    
    // Remove spinner
    const spinner = submitBtn.querySelector('.fa-spinner');
    if (spinner) {
        spinner.remove();
    }
}

// Contact Success Message
function showContactSuccessMessage() {
    // Create success notification
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>Thank you for your message! We will get back to you within 24 hours.</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Keyboard navigation for carousel
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
        prevSlide();
    } else if (event.key === 'ArrowRight') {
        nextSlide();
    }
});