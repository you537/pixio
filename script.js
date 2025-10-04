// Main JavaScript file for Pixio website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbar();
    initProductFilters();
    initProductCards();
    initNewsletterForm();
    initScrollAnimations();
    initHeroAnimations();
    initLoginModal();
    initLanguageToggle();
    initDarkModeToggle();
    initCartModal();
    initCartFunctionality();
    initSearchFunctionality();
    initCountdownTimer();
    
    // Show login modal on page load
    showLoginModal();
});

// Navbar functionality
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    // Handle navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Handle mobile menu toggle
    if (navbarToggler) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
    }
    
    // Close mobile menu when clicking on links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth < 992) {
                navbarCollapse.classList.remove('show');
            }
        });
    });
}

// Product filter functionality
function initProductFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.textContent.toLowerCase();
            
            // Filter products (for demo purposes, we'll just show/hide randomly)
            productCards.forEach((card, index) => {
                if (filter === 'all') {
                    card.style.display = 'block';
                    card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s both`;
                } else {
                    // Simple demo filter logic
                    if (index % 2 === 0) {
                        card.style.display = 'block';
                        card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s both`;
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });
}

// Product card interactions
function initProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const wishlistBtn = card.querySelector('.btn-wishlist');
        const cartBtn = card.querySelector('.btn-cart');
        
        // Wishlist functionality
        if (wishlistBtn) {
            wishlistBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                this.classList.toggle('active');
                
                // Add animation
                this.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
                
                // Show notification
                showNotification('Added to wishlist!');
            });
        }
        
        // Add to cart functionality
        if (cartBtn) {
            cartBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                
                // Add animation
                this.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
                
                // Update cart count
                updateCartCount();
                
                // Show notification
                showNotification('Added to cart!');
            });
        }
        
        // Card hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Newsletter form functionality
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        const input = newsletterForm.querySelector('input[type="email"]');
        const button = newsletterForm.querySelector('button');
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = input.value.trim();
            
            if (email && isValidEmail(email)) {
                // Simulate subscription
                button.textContent = 'Subscribing...';
                button.disabled = true;
                
                setTimeout(() => {
                    button.textContent = 'Subscribed!';
                    input.value = '';
                    showNotification('Successfully subscribed to newsletter!');
                    
                    setTimeout(() => {
                        button.textContent = 'Subscribe';
                        button.disabled = false;
                    }, 2000);
                }, 1000);
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.category-item, .product-card, .banner-card');
    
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
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Hero section animations
function initHeroAnimations() {
    const heroTitle = document.querySelector('.hero-title');
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroTitle) {
        // Animate hero title
        setTimeout(() => {
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    if (heroImage) {
        // Animate hero image
        setTimeout(() => {
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'translateX(0)';
        }, 600);
    }
    
    // Explore circle animation
    const exploreCircle = document.querySelector('.explore-circle');
    if (exploreCircle) {
        exploreCircle.addEventListener('click', function() {
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
        
        // Continuous rotation animation
        let rotation = 0;
        setInterval(() => {
            rotation += 1;
            exploreCircle.style.transform = `rotate(${rotation}deg)`;
        }, 50);
    }
}

// Utility functions
function updateCartCount() {
    const cartBadge = document.querySelector('.cart-btn .badge');
    if (cartBadge) {
        let count = parseInt(cartBadge.textContent) || 0;
        count++;
        cartBadge.textContent = count;
        
        // Add animation
        cartBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartBadge.style.transform = 'scale(1)';
        }, 200);
    }
}

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: type === 'success' ? '#00b894' : '#e74c3c',
        color: 'white',
        padding: '15px 20px',
        borderRadius: '5px',
        zIndex: '9999',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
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

// Add CSS animations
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
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .hero-title {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .hero-image {
        opacity: 0;
        transform: translateX(50px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .btn-wishlist.active {
        background: #e74c3c !important;
        color: white !important;
    }
    
    .navbar.scrolled {
        background: rgba(255, 255, 255, 0.95) !important;
        backdrop-filter: blur(10px);
    }
    
    .explore-circle {
        animation: pulse 2s infinite;
    }
`;
document.head.appendChild(style);

// Login Modal functionality
function initLoginModal() {
    const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
    const registerModal = new bootstrap.Modal(document.getElementById('registerModal'));
    const showRegisterBtn = document.getElementById('showRegister');
    const showLoginBtn = document.getElementById('showLogin');
    
    // Show register modal
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.hide();
            registerModal.show();
        });
    }
    
    // Show login modal
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            registerModal.hide();
            loginModal.show();
        });
    }
    
    // Handle login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (email && password) {
                // Simulate login
                showNotification('Login successful!', 'success');
                loginModal.hide();
                // Store login state
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                // Update account link
                updateAccountLink();
            }
        });
    }
    
    // Handle Google login
    const googleLoginBtn = document.getElementById('googleLoginBtn');
    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', function() {
            handleGoogleLogin();
        });
    }
    
    // Handle register form submission
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;
            const password = document.getElementById('regPassword').value;
            const confirmPassword = document.getElementById('regConfirmPassword').value;
            
            if (password !== confirmPassword) {
                showNotification('Passwords do not match!', 'error');
                return;
            }
            
            if (name && email && password) {
                // Simulate registration
                showNotification('Account created successfully!', 'success');
                registerModal.hide();
                // Store login state
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                localStorage.setItem('userName', name);
                // Update account link
                updateAccountLink();
            }
        });
    }
    
    // Handle Google register
    const googleRegisterBtn = document.getElementById('googleRegisterBtn');
    if (googleRegisterBtn) {
        googleRegisterBtn.addEventListener('click', function() {
            handleGoogleRegister();
        });
    }
}

function showLoginModal() {
    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        // Show login modal after a short delay to ensure page is loaded
        setTimeout(() => {
            const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
            loginModal.show();
        }, 500);
    }
}

// Language Toggle functionality
function initLanguageToggle() {
    const languageToggle = document.getElementById('languageToggle');
    const currentLangSpan = document.getElementById('currentLang');
    const htmlElement = document.documentElement;
    
    // Get saved language or default to English
    let currentLang = localStorage.getItem('language') || 'en';
    
    // Set initial language
    setLanguage(currentLang);
    
    if (languageToggle) {
        languageToggle.addEventListener('click', function() {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            setLanguage(currentLang);
            localStorage.setItem('language', currentLang);
        });
    }
    
    function setLanguage(lang) {
        if (lang === 'en') {
            htmlElement.setAttribute('lang', 'en');
            htmlElement.setAttribute('dir', 'ltr');
            currentLangSpan.textContent = 'English';
            // Update text content to English
            updateTextToEnglish();
        } else {
            htmlElement.setAttribute('lang', 'ar');
            htmlElement.setAttribute('dir', 'rtl');
            currentLangSpan.textContent = 'العربية';
            // Update text content to Arabic
            updateTextToArabic();
        }
    }
}

function updateTextToEnglish() {
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const navTexts = ['Home', 'Shop', 'Blog', 'Post Layout', 'Portfolio', 'Pages', 'My Account'];
    navLinks.forEach((link, index) => {
        if (navTexts[index]) {
            link.textContent = navTexts[index];
        }
    });
    
    // Update hero section
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) heroTitle.textContent = 'Beautiful Woman Purple Sweater.';
    
    const priceLabel = document.querySelector('.price-label');
    if (priceLabel) priceLabel.textContent = 'Price';
    
    const addToCartBtn = document.querySelector('.btn-add-cart');
    if (addToCartBtn) addToCartBtn.textContent = 'ADD TO CART';
    
    const viewDetailBtn = document.querySelector('.btn-view-detail');
    if (viewDetailBtn) viewDetailBtn.textContent = 'VIEW DETAIL';
    
    const collectionLabel = document.querySelector('.collection-label');
    if (collectionLabel) collectionLabel.textContent = 'Summer Collection';
    
    const collectionText = document.querySelector('.collection-text h3');
    if (collectionText) collectionText.textContent = 'TRENDY AND CLASSIC FOR THE NEW SEASON';
    
    const exploreBtn = document.querySelector('.explore-btn');
    if (exploreBtn) exploreBtn.textContent = 'More Collection Explore';
    
    const exploreCircle = document.querySelector('.explore-circle span');
    if (exploreCircle) exploreCircle.textContent = 'EXPLORE MORE COLLECTION';
    
    const summerText = document.querySelector('.summer-text');
    if (summerText) summerText.textContent = 'SUMMER';
    
    // Update categories
    const categoriesInfo = document.querySelector('.categories-info h2');
    if (categoriesInfo) categoriesInfo.textContent = 'Featured Categories';
    
    const categoriesDesc = document.querySelector('.categories-info p');
    if (categoriesDesc) categoriesDesc.textContent = 'Discover the most trending products in Pixio.';
    
    // Update wardrobe section
    const wardrobeTitle = document.querySelector('.wardrobe-content h2');
    if (wardrobeTitle) wardrobeTitle.textContent = 'Set Your Wardrobe With Our Amazing Selection!';
    
    const wardrobeDesc = document.querySelector('.wardrobe-content p');
    if (wardrobeDesc) wardrobeDesc.textContent = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the';
    
    const womanCollection = document.querySelector('.collection-badge');
    if (womanCollection) womanCollection.textContent = 'Woman Collection';
    
    const childFashion = document.querySelectorAll('.collection-item span')[0];
    if (childFashion) childFashion.textContent = 'Child Fashion';
    
    const manCollection = document.querySelectorAll('.collection-item span')[1];
    if (manCollection) manCollection.textContent = 'Man Collection';
    
    const saleBadge = document.querySelector('.sale-badge');
    if (saleBadge) saleBadge.textContent = '50% Sale';
    
    // Update products section
    const popularProducts = document.querySelector('.section-header h2');
    if (popularProducts) popularProducts.textContent = 'Most Popular Products';
    
    const filterBtns = document.querySelectorAll('.filter-btn');
    const filterTexts = ['ALL', 'Dresses', 'Tops', 'Outerwear', 'Jacket'];
    filterBtns.forEach((btn, index) => {
        if (filterTexts[index]) {
            btn.textContent = filterTexts[index];
        }
    });
    
    // Update product names
    const productNames = document.querySelectorAll('.product-info h4');
    const productNameTexts = ['Cozy Knit Cardigan Sweater', 'Sophisticated Swagger Suit', 'Classic Denim Skinny Jeans', 'Athletic Mesh Sports Leggings'];
    productNames.forEach((name, index) => {
        if (productNameTexts[index]) {
            name.textContent = productNameTexts[index];
        }
    });
    
    // Update discount badges
    const discountBadges = document.querySelectorAll('.badge-discount');
    discountBadges.forEach(badge => {
        badge.textContent = 'GET 20% OFF';
    });
    
    // Update banners
    const bannerLabels = document.querySelectorAll('.banner-label');
    bannerLabels.forEach(label => {
        label.textContent = 'Sale Up to 50% Off';
    });
    
    const bannerTitles = document.querySelectorAll('.banner-content h3');
    const bannerTitleTexts = ['SUMMER 2024', 'COLLECTION'];
    bannerTitles.forEach((title, index) => {
        if (bannerTitleTexts[index]) {
            title.textContent = bannerTitleTexts[index];
        }
    });
    
    const shopBtns = document.querySelectorAll('.banner-content .btn');
    shopBtns.forEach(btn => {
        btn.textContent = 'Shop Now';
    });
    
    // Update great saving section
    const savingTitle = document.querySelector('.saving-content h2');
    if (savingTitle) savingTitle.textContent = 'Great Saving On Everyday Essentials';
    
    const savingDesc = document.querySelector('.saving-content p');
    if (savingDesc) savingDesc.textContent = 'Up To 60% Off + Up To $107 Cashback';
    
    const seeAllBtn = document.querySelector('.saving-content .btn');
    if (seeAllBtn) seeAllBtn.textContent = 'SEE ALL';
    
    const savingText = document.querySelector('.saving-text');
    if (savingText) savingText.textContent = 'GREAT SAVING';
    
    // Update footer
    const footerAddress = document.querySelector('.footer-contact p:first-child');
    if (footerAddress) footerAddress.innerHTML = '<strong>Address:</strong> 451 Wall Street, UK, London';
    
    const footerEmail = document.querySelector('.footer-contact p:nth-child(2)');
    if (footerEmail) footerEmail.innerHTML = '<strong>E-mail:</strong> example@info.com';
    
    const footerPhone = document.querySelector('.footer-contact p:nth-child(3)');
    if (footerPhone) footerPhone.innerHTML = '<strong>Phone:</strong> (064) 332-1233';
    
    const newsletterTitle = document.querySelector('.newsletter h5');
    if (newsletterTitle) newsletterTitle.textContent = 'Subscribe To Our Newsletter';
    
    const emailInput = document.querySelector('.newsletter-form input');
    if (emailInput) emailInput.placeholder = 'Your Email Address';
    
    const subscribeBtn = document.querySelector('.newsletter-form .btn');
    if (subscribeBtn) subscribeBtn.textContent = 'Subscribe';
    
    const recentPosts = document.querySelector('.footer-section h5');
    if (recentPosts) recentPosts.textContent = 'Recent Posts';
    
    const ourStores = document.querySelectorAll('.footer-section h5')[1];
    if (ourStores) ourStores.textContent = 'Our Stores';
    
    const usefulLinks = document.querySelectorAll('.footer-section h5')[2];
    if (usefulLinks) usefulLinks.textContent = 'Useful Links';
    
    const footerMenu = document.querySelectorAll('.footer-section h5')[3];
    if (footerMenu) footerMenu.textContent = 'Footer Menu';
    
    // Update store links
    const storeLinks = document.querySelectorAll('.footer-links a');
    const storeTexts = ['New York', 'London', 'Edinburgh', 'Los Angeles', 'Chicago', 'Las Vegas'];
    storeLinks.forEach((link, index) => {
        if (storeTexts[index]) {
            link.textContent = storeTexts[index];
        }
    });
    
    // Update useful links
    const usefulLinksList = document.querySelectorAll('.footer-links')[1];
    if (usefulLinksList) {
        const usefulLinkTexts = ['Privacy Policy', 'Returns', 'Terms & Conditions', 'Contact Us', 'Latest News', 'Our Sitemap'];
        const usefulLinkElements = usefulLinksList.querySelectorAll('a');
        usefulLinkElements.forEach((link, index) => {
            if (usefulLinkTexts[index]) {
                link.textContent = usefulLinkTexts[index];
            }
        });
    }
    
    // Update footer menu links
    const footerMenuList = document.querySelectorAll('.footer-links')[2];
    if (footerMenuList) {
        const footerMenuTexts = ['Instagram Profile', 'New Collection', 'Woman Dress', 'Contact Us', 'Latest News'];
        const footerMenuElements = footerMenuList.querySelectorAll('a');
        footerMenuElements.forEach((link, index) => {
            if (footerMenuTexts[index]) {
                link.textContent = footerMenuTexts[index];
            }
        });
    }
    
    // Update modal titles
    const loginModalTitle = document.getElementById('loginModalLabel');
    if (loginModalTitle) loginModalTitle.textContent = 'Login';
    
    const registerModalTitle = document.getElementById('registerModalLabel');
    if (registerModalTitle) registerModalTitle.textContent = 'Create Account';
    
    const cartModalTitle = document.getElementById('cartModalLabel');
    if (cartModalTitle) cartModalTitle.textContent = 'Shopping Cart';
    
    // Update cart modal
    const cartTotal = document.querySelector('#cartModal .cart-summary h6');
    if (cartTotal) cartTotal.textContent = 'Total:';
    
    const continueShopping = document.querySelector('#cartModal .modal-footer .btn-secondary');
    if (continueShopping) continueShopping.textContent = 'Continue Shopping';
    
    const checkoutBtn = document.querySelector('#cartModal .modal-footer .btn-primary');
    if (checkoutBtn) checkoutBtn.textContent = 'Checkout';
}

function updateTextToArabic() {
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const navTexts = ['الرئيسية', 'المتجر', 'المدونة', 'تخطيط المنشور', 'معرض الأعمال', 'الصفحات', 'حسابي'];
    navLinks.forEach((link, index) => {
        if (navTexts[index]) {
            link.textContent = navTexts[index];
        }
    });
    
    // Update hero section
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) heroTitle.textContent = 'سترة أرجوانية جميلة للمرأة.';
    
    const priceLabel = document.querySelector('.price-label');
    if (priceLabel) priceLabel.textContent = 'السعر';
    
    const addToCartBtn = document.querySelector('.btn-add-cart');
    if (addToCartBtn) addToCartBtn.textContent = 'أضف للسلة';
    
    const viewDetailBtn = document.querySelector('.btn-view-detail');
    if (viewDetailBtn) viewDetailBtn.textContent = 'عرض التفاصيل';
    
    const collectionLabel = document.querySelector('.collection-label');
    if (collectionLabel) collectionLabel.textContent = 'مجموعة الصيف';
    
    const collectionText = document.querySelector('.collection-text h3');
    if (collectionText) collectionText.textContent = 'أنيق وكلاسيكي للموسم الجديد';
    
    const exploreBtn = document.querySelector('.explore-btn');
    if (exploreBtn) exploreBtn.textContent = 'استكشاف المزيد من المجموعات';
    
    // Update categories
    const categoriesInfo = document.querySelector('.categories-info h2');
    if (categoriesInfo) categoriesInfo.textContent = 'الفئات المميزة';
    
    const categoriesDesc = document.querySelector('.categories-info p');
    if (categoriesDesc) categoriesDesc.textContent = 'اكتشف المنتجات الأكثر رواجاً في بيكسيو.';
    
    // Update modal titles
    const loginModalTitle = document.getElementById('loginModalLabel');
    if (loginModalTitle) loginModalTitle.textContent = 'تسجيل الدخول';
    
    const registerModalTitle = document.getElementById('registerModalLabel');
    if (registerModalTitle) registerModalTitle.textContent = 'إنشاء حساب جديد';
    
    const cartModalTitle = document.getElementById('cartModalLabel');
    if (cartModalTitle) cartModalTitle.textContent = 'سلة التسوق';
}

// Dark Mode Toggle functionality
function initDarkModeToggle() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const htmlElement = document.documentElement;
    
    // Get saved theme or default to light
    let currentTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme
    setTheme(currentTheme);
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            currentTheme = currentTheme === 'light' ? 'dark' : 'light';
            setTheme(currentTheme);
            localStorage.setItem('theme', currentTheme);
        });
    }
    
    function setTheme(theme) {
        if (theme === 'dark') {
            htmlElement.setAttribute('data-theme', 'dark');
            themeIcon.className = 'fas fa-sun';
        } else {
            htmlElement.setAttribute('data-theme', 'light');
            themeIcon.className = 'fas fa-moon';
        }
    }
}

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function initCartModal() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.addEventListener('show.bs.modal', function() {
            updateCartDisplay();
        });
    }
}

function initCartFunctionality() {
    // Update cart display on page load
    updateCartDisplay();
    updateCartBadge();
}

function addToCart(productName, productPrice, productImage) {
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: parseFloat(productPrice),
            image: productImage,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    updateCartBadge();
    showNotification('تم إضافة المنتج للسلة!', 'success');
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    updateCartBadge();
    showNotification('تم حذف المنتج من السلة!', 'success');
}

function updateQuantity(productName, newQuantity) {
    const item = cart.find(item => item.name === productName);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productName);
        } else {
            item.quantity = newQuantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();
            updateCartBadge();
        }
    }
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>السلة فارغة</p>
            </div>
        `;
        cartTotal.textContent = '$0.00';
    } else {
        let total = 0;
        cartItems.innerHTML = cart.map(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            return `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="updateQuantity('${item.name}', ${item.quantity - 1})">-</button>
                            <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updateQuantity('${item.name}', parseInt(this.value))">
                            <button class="quantity-btn" onclick="updateQuantity('${item.name}', ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <i class="fas fa-trash remove-item" onclick="removeFromCart('${item.name}')"></i>
                </div>
            `;
        }).join('');
        
        cartTotal.textContent = `$${total.toFixed(2)}`;
    }
}

function updateCartBadge() {
    const cartBadge = document.getElementById('cartBadge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
}

// Update existing add to cart functionality
function updateExistingCartFunctionality() {
    const cartBtns = document.querySelectorAll('.btn-cart');
    cartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h4').textContent;
            const productPrice = productCard.querySelector('.current-price').textContent.replace('$', '');
            const productImage = productCard.querySelector('img').src;
            
            addToCart(productName, productPrice, productImage);
        });
    });
}

// Initialize cart functionality for existing buttons
updateExistingCartFunctionality();

// Google Login/Register functionality
function handleGoogleLogin() {
    // Simulate Google login
    showNotification('Redirecting to Google...', 'success');
    
    // Simulate successful Google login after 2 seconds
    setTimeout(() => {
        const userEmail = 'user@gmail.com';
        const userName = 'Google User';
        
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', userEmail);
        localStorage.setItem('userName', userName);
        localStorage.setItem('loginMethod', 'google');
        
        showNotification('Google login successful!', 'success');
        
        // Close login modal
        const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        if (loginModal) {
            loginModal.hide();
        }
        
        // Update account link
        updateAccountLink();
    }, 2000);
}

function handleGoogleRegister() {
    // Simulate Google register
    showNotification('Redirecting to Google...', 'success');
    
    // Simulate successful Google register after 2 seconds
    setTimeout(() => {
        const userEmail = 'newuser@gmail.com';
        const userName = 'New Google User';
        
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', userEmail);
        localStorage.setItem('userName', userName);
        localStorage.setItem('loginMethod', 'google');
        
        showNotification('Google registration successful!', 'success');
        
        // Close register modal
        const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
        if (registerModal) {
            registerModal.hide();
        }
        
        // Update account link
        updateAccountLink();
    }, 2000);
}

// Update account link based on login status
function updateAccountLink() {
    const accountLink = document.getElementById('accountLink');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (isLoggedIn === 'true') {
        const userName = localStorage.getItem('userName') || 'User';
        accountLink.textContent = `Welcome, ${userName}`;
        accountLink.style.color = '#6c5ce7';
        accountLink.style.fontWeight = '600';
        
        // Add logout functionality
        accountLink.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogout();
        });
    } else {
        accountLink.textContent = 'My Account';
        accountLink.style.color = '';
        accountLink.style.fontWeight = '';
    }
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('loginMethod');
    
    showNotification('Logged out successfully!', 'success');
    
    // Reset account link
    const accountLink = document.getElementById('accountLink');
    accountLink.textContent = 'My Account';
    accountLink.style.color = '';
    accountLink.style.fontWeight = '';
    
    // Show login modal again
    setTimeout(() => {
        showLoginModal();
    }, 1000);
}

// Initialize account link on page load
document.addEventListener('DOMContentLoaded', function() {
    updateAccountLink();
});

// Search functionality
function initSearchFunctionality() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    const products = [
        'Cozy Knit Cardigan Sweater',
        'Sophisticated Swagger Suit',
        'Classic Denim Skinny Jeans',
        'Athletic Mesh Sports Leggings',
        'Elegant Evening Dress',
        'Casual Summer Shirt',
        'Winter Wool Coat',
        'Designer Handbag',
        'Jacket',
        'Shirt',
        'Shorts',
        'T-shirt',
        'Blazer'
    ];
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            
            if (query.length > 0) {
                const filteredProducts = products.filter(product => 
                    product.toLowerCase().includes(query)
                );
                
                displaySearchSuggestions(filteredProducts);
            } else {
                hideSearchSuggestions();
            }
        });
        
        searchInput.addEventListener('focus', function() {
            if (this.value.length > 0) {
                searchSuggestions.style.display = 'block';
            }
        });
        
        // Hide suggestions when clicking outside
        document.addEventListener('click', function(e) {
            if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
                hideSearchSuggestions();
            }
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            performSearch();
        });
    }
    
    function displaySearchSuggestions(suggestions) {
        if (suggestions.length > 0) {
            searchSuggestions.innerHTML = suggestions.map(suggestion => 
                `<div class="search-suggestion-item" onclick="selectSuggestion('${suggestion}')">${suggestion}</div>`
            ).join('');
            searchSuggestions.style.display = 'block';
        } else {
            searchSuggestions.innerHTML = '<div class="search-suggestion-item">No products found</div>';
            searchSuggestions.style.display = 'block';
        }
    }
    
    function hideSearchSuggestions() {
        searchSuggestions.style.display = 'none';
    }
    
    function selectSuggestion(suggestion) {
        searchInput.value = suggestion;
        hideSearchSuggestions();
        performSearch();
    }
    
    function performSearch() {
        const query = searchInput.value;
        if (query.trim()) {
            showNotification(`Searching for: ${query}`, 'success');
            // Here you would implement actual search functionality
            hideSearchSuggestions();
        }
    }
}

// Countdown timer functionality
function initCountdownTimer() {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    if (hoursElement && minutesElement && secondsElement) {
        // Set countdown to 24 hours from now
        let totalSeconds = 24 * 60 * 60; // 24 hours in seconds
        
        function updateCountdown() {
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;
            
            hoursElement.textContent = hours.toString().padStart(2, '0');
            minutesElement.textContent = minutes.toString().padStart(2, '0');
            secondsElement.textContent = seconds.toString().padStart(2, '0');
            
            if (totalSeconds > 0) {
                totalSeconds--;
            } else {
                // Reset to 24 hours when countdown reaches 0
                totalSeconds = 24 * 60 * 60;
            }
        }
        
        // Update immediately
        updateCountdown();
        
        // Update every second
        setInterval(updateCountdown, 1000);
    }
}

// Enhanced product interactions
function initEnhancedProductInteractions() {
    // Quick view functionality
    const quickViewBtns = document.querySelectorAll('.btn-quick-view');
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h4').textContent;
            showQuickViewModal(productName);
        });
    });
    
    // Enhanced wishlist functionality
    const wishlistBtns = document.querySelectorAll('.btn-wishlist');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                this.style.color = '#e74c3c';
                showNotification('Added to wishlist!', 'success');
            } else {
                this.style.color = '';
                showNotification('Removed from wishlist!', 'success');
            }
        });
    });
}

// Quick view modal
function showQuickViewModal(productName) {
    // Create quick view modal
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'quickViewModal';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">${productName}</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-md-6">
                            <img src="images/product-1.jpg" alt="${productName}" class="img-fluid">
                        </div>
                        <div class="col-md-6">
                            <div class="product-details">
                                <div class="product-rating mb-3">
                                    <div class="stars">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                    <span class="rating-count">(128 reviews)</span>
                                </div>
                                <div class="product-price mb-3">
                                    <span class="current-price">$80</span>
                                    <span class="original-price">$95</span>
                                </div>
                                <p class="product-description">
                                    This is a detailed description of the ${productName}. 
                                    It features high-quality materials and excellent craftsmanship.
                                </p>
                                <div class="product-actions mt-4">
                                    <button class="btn btn-primary me-2">Add to Cart</button>
                                    <button class="btn btn-outline-primary">Add to Wishlist</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    const quickViewModal = new bootstrap.Modal(modal);
    quickViewModal.show();
    
    // Remove modal when closed
    modal.addEventListener('hidden.bs.modal', function() {
        document.body.removeChild(modal);
    });
}

// Initialize enhanced interactions
document.addEventListener('DOMContentLoaded', function() {
    initEnhancedProductInteractions();
});

