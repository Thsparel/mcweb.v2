// logic.js - LOGIC DENGAN DYNAMIC RENDERING DARI CONFIG

// Inisialisasi ketika halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    // Render konten dinamis berdasarkan konfigurasi
    renderDynamicContent();
    
    // Update server status pertama kali
    updateServerStatus();
    
    // Setup auto-update untuk status server
    setInterval(updateServerStatus, CONFIG.API.UPDATE_INTERVAL);
    
    // Setup mobile navigation
    setupMobileNav();
    
    // Setup smooth scrolling
    setupSmoothScrolling();
    
    // Inisialisasi animasi angka counter
    initializeCounters();
    
    // Inisialisasi FAQ accordion
    initializeFAQ();
}

// ==================== RENDER DYNAMIC CONTENT ====================
function renderDynamicContent() {
    renderServerInfo();
    renderStorePackages();
    renderEvents();
    renderFeatures();
    renderStats();
    renderContactInfo();
    renderFooter();
}

// Render informasi server
function renderServerInfo() {
    // Update server name dan IP di berbagai elemen
    const serverNameElements = document.querySelectorAll('#serverName, .nav-logo');
    const serverIpElements = document.querySelectorAll('#serverIp, .server-ip p');
    
    serverNameElements.forEach(el => {
        if (el.id === 'serverName') {
            el.textContent = CONFIG.SERVER.NAME;
        } else {
            el.innerHTML = `<i class="fas fa-cube"></i> ${CONFIG.SERVER.NAME}`;
        }
    });
    
    serverIpElements.forEach(el => {
        el.innerHTML = `<i class="fas fa-server"></i> ${CONFIG.SERVER.IP}`;
    });
    
    // Render spesifikasi server
    const specsElement = document.querySelector('.specs-list');
    if (specsElement) {
        specsElement.innerHTML = `
            <li><strong>Version:</strong> Minecraft ${CONFIG.SERVER.VERSION}</li>
            <li><strong>RAM:</strong> ${CONFIG.SERVER.SPECS.RAM}</li>
            <li><strong>CPU:</strong> ${CONFIG.SERVER.SPECS.CPU}</li>
            <li><strong>Location:</strong> ${CONFIG.SERVER.SPECS.LOCATION}</li>
            <li><strong>Uptime:</strong> ${CONFIG.SERVER.SPECS.UPTIME}</li>
        `;
    }
    
    // Render fitur server
    const featuresElement = document.querySelector('.features-list');
    if (featuresElement) {
        featuresElement.innerHTML = CONFIG.SERVER.FEATURES.map(feature => 
            `<li><i class="fas fa-check"></i> ${feature}</li>`
        ).join('');
    }
    
    // Render aturan server
    const rulesGeneralElement = document.querySelector('.rule-category:first-child ul');
    const rulesGameplayElement = document.querySelector('.rule-category:last-child ul');
    
    if (rulesGeneralElement) {
        rulesGeneralElement.innerHTML = CONFIG.RULES.GENERAL.map(rule => 
            `<li>${rule}</li>`
        ).join('');
    }
    
    if (rulesGameplayElement) {
        rulesGameplayElement.innerHTML = CONFIG.RULES.GAMEPLAY.map(rule => 
            `<li>${rule}</li>`
        ).join('');
    }
}

// Render paket store
function renderStorePackages() {
    const storeGrid = document.querySelector('.store-grid');
    if (!storeGrid) return;
    
    storeGrid.innerHTML = CONFIG.STORE.RANK_PACKAGES.map(package => `
        <div class="package-card ${package.featured ? 'featured' : ''}">
            ${package.featured ? '<div class="package-featured-badge">MOST POPULAR</div>' : ''}
            <div class="package-header ${package.color}">
                <h3>${package.name}</h3>
                <div class="package-price">
                    $${package.price}
                    ${package.originalPrice ? `<span class="original-price">$${package.originalPrice}</span>` : ''}
                </div>
                ${package.originalPrice ? 
                    `<div class="discount-badge">
                        Save ${Math.round((1 - package.price/package.originalPrice) * 100)}%
                    </div>` 
                    : ''
                }
            </div>
            <div class="package-features">
                <ul>
                    ${package.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                </ul>
            </div>
            <button class="buy-button ${package.color}" onclick="selectPackage('${package.id}')">
                <i class="fas fa-shopping-cart"></i> Purchase Now
            </button>
        </div>
    `).join('');
    
    // Render currency packages
    const currencyGrid = document.querySelector('.currency-grid');
    if (currencyGrid) {
        currencyGrid.innerHTML = CONFIG.STORE.CURRENCY_PACKAGES.map(currency => `
            <div class="currency-card">
                <div class="currency-amount">${currency.amount.toLocaleString()} Coins</div>
                ${currency.bonus ? `<div class="currency-bonus">+${currency.bonus} Bonus!</div>` : ''}
                <div class="currency-price">$${currency.price}</div>
                <button class="buy-button small" onclick="selectCurrency(${currency.amount})">
                    Buy Now
                </button>
            </div>
        `).join('');
    }
}

// Render events
function renderEvents() {
    const upcomingEventsGrid = document.querySelector('.events-grid');
    if (!upcomingEventsGrid) return;
    
    // Render upcoming events
    upcomingEventsGrid.innerHTML = CONFIG.EVENTS.UPCOMING.map(event => `
        <div class="event-card ${event.featured ? 'featured' : ''}">
            ${event.featured ? '<div class="event-badge">FEATURED</div>' : ''}
            <div class="event-header">
                <h3>${event.name}</h3>
                <div class="event-date">
                    <i class="far fa-calendar"></i>
                    ${event.date} at ${event.time}
                </div>
            </div>
            <div class="event-details">
                <p>${event.description}</p>
                <div class="event-prizes">
                    <h4>Prizes:</h4>
                    <ul>
                        ${event.prizes.map(prize => `<li>${prize}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <div class="event-actions">
                <button class="event-button ${event.featured ? 'primary' : ''}" onclick="registerForEvent('${event.id}')">
                    <i class="fas fa-user-plus"></i> ${event.featured ? 'Register Now' : 'Register'}
                </button>
                <span class="participants-count">
                    <i class="fas fa-users"></i> ${event.participants}/${event.maxParticipants} Registered
                </span>
            </div>
        </div>
    `).join('');
    
    // Render ongoing events
    const ongoingEventsGrid = document.querySelector('.events-grid:last-child');
    if (ongoingEventsGrid) {
        ongoingEventsGrid.innerHTML = CONFIG.EVENTS.ONGOING.map(event => `
            <div class="event-card ongoing">
                <div class="event-badge">ONGOING</div>
                <div class="event-header">
                    <h3>${event.name}</h3>
                    <div class="event-date">
                        <i class="far fa-clock"></i>
                        Ends: ${event.endDate}
                    </div>
                </div>
                <div class="event-details">
                    <p>${event.description}</p>
                    <div class="progress-container">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${event.progress}%"></div>
                        </div>
                        <span class="progress-text">${event.progress}% of event completed</span>
                    </div>
                </div>
                <div class="event-actions">
                    <button class="event-button" onclick="joinEvent('${event.id}')">
                        <i class="fas fa-play"></i> Join Event
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// Render features di home page
function renderFeatures() {
    const featuresGrid = document.querySelector('.features-grid');
    if (!featuresGrid) return;
    
    featuresGrid.innerHTML = CONFIG.TEXT.ABOUT.FEATURES.map(feature => `
        <div class="feature-card">
            <div class="feature-icon">
                <i class="${feature.icon}"></i>
            </div>
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
        </div>
    `).join('');
}

// Render stats
function renderStats() {
    const statsElements = document.querySelectorAll('.stat-number');
    if (statsElements.length === 4) {
        statsElements[0].setAttribute('data-count', CONFIG.TEXT.STATS.PLAYERS);
        statsElements[1].setAttribute('data-count', CONFIG.TEXT.STATS.UPTIME);
        statsElements[2].setAttribute('data-count', CONFIG.TEXT.STATS.PLUGINS);
        statsElements[3].setAttribute('data-count', CONFIG.TEXT.STATS.HOURS);
    }
}

// Render contact info
function renderContactInfo() {
    const contactMethods = document.querySelector('.contact-methods');
    if (contactMethods) {
        contactMethods.innerHTML = `
            <div class="contact-method">
                <div class="method-icon">
                    <i class="fab fa-discord"></i>
                </div>
                <div class="method-info">
                    <h3>Discord</h3>
                    <p>Join our community for quick support</p>
                    <a href="${CONFIG.CONTACT.DISCORD}" class="method-link" target="_blank">Join Server</a>
                </div>
            </div>
            
            <div class="contact-method">
                <div class="method-icon">
                    <i class="fas fa-envelope"></i>
                </div>
                <div class="method-info">
                    <h3>Email</h3>
                    <p>Send us an email for detailed inquiries</p>
                    <a href="mailto:${CONFIG.CONTACT.EMAIL}" class="method-link">${CONFIG.CONTACT.EMAIL}</a>
                </div>
            </div>
            
            <div class="contact-method">
                <div class="method-icon">
                    <i class="fas fa-gamepad"></i>
                </div>
                <div class="method-info">
                    <h3>In-Game</h3>
                    <p>Contact staff members directly in-game</p>
                    <span class="method-link">Use /helpop command</span>
                </div>
            </div>
        `;
    }
}

// Render footer
function renderFooter() {
    const footerSections = document.querySelectorAll('.footer-section');
    footerSections.forEach(section => {
        const heading = section.querySelector('h3');
        if (heading && heading.textContent.includes('ZezzyCraft')) {
            const p = section.querySelector('p');
            if (p) p.textContent = CONFIG.TEXT.FOOTER.DESCRIPTION;
        }
    });
    
    const footerBottom = document.querySelector('.footer-bottom p');
    if (footerBottom) {
        footerBottom.innerHTML = `&copy; 2024 ${CONFIG.SERVER.NAME}. ${CONFIG.TEXT.FOOTER.COPYRIGHT}`;
    }
}

// ==================== FUNGSI UTAMA ====================

// Fungsi untuk update status server real-time
async function updateServerStatus() {
    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');
    
    if (!statusDot || !statusText) return;
    
    try {
        const response = await fetch(`${CONFIG.API.SERVER_STATUS_URL}${CONFIG.SERVER.IP}:${CONFIG.SERVER.PORT}`);
        const data = await response.json();
        
        if (data.online) {
            statusDot.classList.add('status-online');
            statusText.textContent = `Online - ${data.players.online}/${data.players.max} Players`;
            statusDot.style.animation = "pulse 2s infinite";
            
            // Update untuk halaman info juga
            const statusDotLarge = document.getElementById('statusDotLarge');
            const playersOnline = document.getElementById('playersOnline');
            const playersMax = document.getElementById('playersMax');
            
            if (statusDotLarge) {
                statusDotLarge.classList.add('status-online');
                if (playersOnline) playersOnline.textContent = data.players.online;
                if (playersMax) playersMax.textContent = data.players.max;
            }
        } else {
            statusDot.classList.remove('status-online');
            statusText.textContent = 'Offline';
            statusDot.style.animation = "none";
        }
    } catch (error) {
        console.error('Error checking server status:', error);
        statusText.textContent = 'Error checking status';
        statusDot.style.animation = "none";
    }
}

// Fungsi untuk copy IP server ke clipboard
function copyServerIP() {
    navigator.clipboard.writeText(CONFIG.SERVER.IP).then(function() {
        const buttons = document.querySelectorAll('.copy-ip-btn');
        buttons.forEach(button => {
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i> Copied!';
            button.style.background = 'var(--accent-color)';
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.background = '';
            }, 2000);
        });
    }).catch(function(err) {
        console.error('Could not copy text: ', err);
        alert('Failed to copy IP address. Please copy manually: ' + CONFIG.SERVER.IP);
    });
}

// Fungsi untuk store
function selectPackage(packageId) {
    const package = CONFIG.STORE.RANK_PACKAGES.find(p => p.id === packageId);
    if (!package) return;
    
    const modal = document.getElementById('checkoutModal');
    const selectedPackage = document.getElementById('selectedPackage');
    
    selectedPackage.innerHTML = `
        <div class="selected-package">
            <h3>${package.name} Package</h3>
            <p><strong>Price: $${package.price}</strong></p>
            <p>${package.description}</p>
            <ul>
                ${package.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        </div>
    `;
    
    modal.style.display = 'block';
}

function selectCurrency(amount) {
    const currency = CONFIG.STORE.CURRENCY_PACKAGES.find(c => c.amount === amount);
    if (!currency) return;
    
    const modal = document.getElementById('checkoutModal');
    const selectedPackage = document.getElementById('selectedPackage');
    
    selectedPackage.innerHTML = `
        <div class="selected-package">
            <h3>${currency.amount.toLocaleString()} Coins</h3>
            <p><strong>Price: $${currency.price}</strong></p>
            ${currency.bonus ? `<p>+ ${currency.bonus} Bonus Coins!</p>` : ''}
        </div>
    `;
    
    modal.style.display = 'block';
}

// Fungsi untuk events
function registerForEvent(eventId) {
    const event = CONFIG.EVENTS.UPCOMING.find(e => e.id === eventId);
    if (event) {
        alert(`Successfully registered for "${event.name}"! Check your in-game mail for confirmation.`);
    }
}

function joinEvent(eventId) {
    const event = CONFIG.EVENTS.ONGOING.find(e => e.id === eventId);
    if (event) {
        alert(`Joining "${event.name}" event! Good luck!`);
    }
}

// ... (fungsi lainnya tetap sama seperti sebelumnya: setupMobileNav, setupSmoothScrolling, dll.)

// Setup mobile navigation toggle
function setupMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (hamburger) hamburger.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
        });
    });
}

// Smooth scrolling untuk anchor links
function setupSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Fungsi untuk scroll ke section tertentu
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Inisialisasi animasi counter untuk stats
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        counter.textContent = target + (counter.textContent.includes('%') ? '%' : '');
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current) + (counter.textContent.includes('%') ? '%' : '');
                    }
                }, 16);
                
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Inisialisasi FAQ accordion
function initializeFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const icon = question.querySelector('i');
            
            faqItem.classList.toggle('active');
            
            if (faqItem.classList.contains('active')) {
                icon.className = 'fas fa-chevron-up';
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                icon.className = 'fas fa-chevron-down';
                answer.style.maxHeight = '0';
            }
        });
    });
}

// Join Discord function
function joinDiscord() {
    window.open(CONFIG.CONTACT.DISCORD, '_blank');
}

// Handle contact form submission
function handleContactForm(event) {
    event.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        minecraftUsername: document.getElementById('minecraftUsername').value
    };
    
    alert('Thank you for your message! We will get back to you within 24 hours.');
    event.target.reset();
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Modal functionality
    const closeModal = document.querySelector('.close-modal');
    const modal = document.getElementById('checkoutModal');
    
    if (closeModal && modal) {
        closeModal.onclick = function() {
            modal.style.display = 'none';
        }
        
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        }
    }
});