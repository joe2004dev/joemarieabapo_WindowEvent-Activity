
// UTILITY FUNCTIONS (Throttle & Debounce)
/**
 * Throttle function - limits function execution rate
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time in milliseconds
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Debounce function - delays function execution
 * @param {Function} func 
 * @param {number} wait 
 */
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// DOM ELEMENTS


const loadingOverlay = document.getElementById('loading-overlay');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const hudWidth = document.getElementById('hud-width');
const hudHeight = document.getElementById('hud-height');
const hudDevice = document.getElementById('hud-device');
const bossWarning = document.querySelector('.boss-warning');
const levels = document.querySelectorAll('.level');


// LOAD EVENT


window.addEventListener('load', () => {
    // Fade out loading overlay
    loadingOverlay.classList.add('hidden');
    
    // Remove overlay from DOM after transition
    setTimeout(() => {
        loadingOverlay.style.display = 'none';
    }, 800);
    
    // Initialize HUD on load
    updateHUD();
    
    // Initial scroll check
    handleScroll();
});


// RESIZE EVENT (Throttled)
// ============================================

const handleResize = throttle(() => {
    updateHUD();
    updateLayout();
}, 250); // 250ms throttle

window.addEventListener('resize', handleResize);

/**
 * Update HUD with current window dimensions and device type
 */
function updateHUD() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    hudWidth.textContent = `${width}px`;
    hudHeight.textContent = `${height}px`;
    
    // Determine device type
    let device;
    if (width < 768) {
        device = 'Mobile';
    } else if (width < 1025) {
        device = 'Tablet';
    } else {
        device = 'Desktop';
    }
    hudDevice.textContent = device;
}

/**
 * Update layout based on window width
 */
function updateLayout() {
    const width = window.innerWidth;
    
    // Pac-Man themed console message
    console.log(`🎮 Game area: ${width}px`);
}

// ============================================
// SCROLL EVENT (Debounced)
// ============================================

const handleScroll = debounce(() => {
    updateProgressBar();
    unlockSections();
    checkBossWarning();
}, 100); // 100ms debounce

window.addEventListener('scroll', handleScroll);

/**
 * Update progress bar based on scroll position
 */
function updateProgressBar() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = Math.min((scrollTop / docHeight) * 100, 100);
    
    progressBar.style.width = `${scrollPercent}%`;
    progressText.textContent = `${Math.round(scrollPercent)}%`;
}

/**
 * Unlock sections as user scrolls
 */
function unlockSections() {
    const triggerPoint = window.innerHeight * 0.75;
    
    levels.forEach((level, index) => {
        const rect = level.getBoundingClientRect();
        const levelTop = rect.top;
        
        // Check if section is in viewport
        if (levelTop < triggerPoint) {
            // Remove locked class, add unlocked
            level.classList.remove('locked');
            level.classList.add('unlocked');
        }
    });
}

/**
 * Show boss warning at 70% scroll
 */
function checkBossWarning() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    if (scrollPercent >= 70) {
        bossWarning.classList.add('visible');
    } else {
        bossWarning.classList.remove('visible');
    }
}

// ============================================
// INITIALIZATION
// ============================================

// Set initial state
updateHUD();

