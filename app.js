/**
 * Social Links Page - Application Logic
 * Handles dynamic rendering of social links and interactions
 */

// ==========================================================================
// Configuration - Update these with your actual profiles
// ==========================================================================
const SOCIAL_LINKS = [
    {
        id: 'github',
        name: 'GitHub',
        handle: '@yourusername',
        url: 'https://github.com/yourusername',
        icon: 'github',
        color: '#24292e'
    },
    {
        id: 'linkedin',
        name: 'LinkedIn',
        handle: '@yourusername',
        url: 'https://linkedin.com/in/yourusername',
        icon: 'linkedin',
        color: '#0077b5'
    },
    {
        id: 'x',
        name: 'X (Twitter)',
        handle: '@yourusername',
        url: 'https://x.com/yourusername',
        icon: 'x',
        color: '#000000'
    },
    {
        id: 'instagram',
        name: 'Instagram',
        handle: '@yourusername',
        url: 'https://instagram.com/yourusername',
        icon: 'instagram',
        color: '#E4405F'
    },
    {
        id: 'youtube',
        name: 'YouTube',
        handle: '@yourusername',
        url: 'https://youtube.com/@yourusername',
        icon: 'youtube',
        color: '#FF0000'
    },
    {
        id: 'devto',
        name: 'Dev.to',
        handle: '@yourusername',
        url: 'https://dev.to/yourusername',
        icon: 'devto',
        color: '#0A0A0A'
    },
    {
        id: 'email',
        name: 'Email',
        handle: 'your.email@example.com',
        url: 'mailto:your.email@example.com',
        icon: 'email',
        color: '#D44638'
    }
];

// ==========================================================================
// SVG Icons Library
// ==========================================================================
const ICONS = {
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><polygon points="10 15 15 12 10 9"></polygon></svg>`,
    devto: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    arrow: `<svg class="link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`
};

// ==========================================================================
// Utility Functions
// ==========================================================================

/**
 * Creates a DOM element from an HTML string
 * @param {string} html - HTML string
 * @returns {HTMLElement}
 */
function createElement(html) {
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    return template.content.firstElementChild;
}

/**
 * Sanitizes a string for safe attribute usage
 * @param {string} str - Input string
 * @returns {string}
 */
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/**
 * Validates URL format
 * @param {string} url - URL to validate
 * @returns {boolean}
 */
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return url.startsWith('mailto:') || url.startsWith('tel:');
    }
}

// ==========================================================================
// Link Card Component
// ==========================================================================

/**
 * Creates a link card element from link data
 * @param {Object} link - Link configuration object
 * @param {number} index - Index for animation delay
 * @returns {HTMLAnchorElement}
 */
function createLinkCard(link, index) {
    const { id, name, handle, url, icon, color } = link;

    if (!isValidUrl(url)) {
        console.warn(`Invalid URL for ${id}: ${url}`);
        return null;
    }

    const cardHtml = `
        <a href="${escapeHtml(url)}"
           class="link-card"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="${escapeHtml(name)}"
           data-link-id="${escapeHtml(id)}"
           style="--link-accent: ${escapeHtml(color)};">
            <div class="icon-wrapper" aria-hidden="true" style="border-color: ${escapeHtml(color)}40;">
                ${ICONS[icon] || ICONS.github}
            </div>
            <div class="link-info">
                <div class="link-name">${escapeHtml(name)}</div>
                <div class="link-handle">${escapeHtml(handle)}</div>
            </div>
            ${ICONS.arrow}
        </a>
    `;

    const card = createElement(cardHtml);

    // Add hover effect for brand color
    card.addEventListener('mouseenter', () => {
        const iconWrapper = card.querySelector('.icon-wrapper');
        const iconSvg = card.querySelector('.icon-wrapper svg');
        if (iconWrapper && iconSvg) {
            iconWrapper.style.background = `${color}15`;
            iconWrapper.style.borderColor = color;
            iconSvg.style.stroke = color;
        }
    });

    card.addEventListener('mouseleave', () => {
        const iconWrapper = card.querySelector('.icon-wrapper');
        const iconSvg = card.querySelector('.icon-wrapper svg');
        if (iconWrapper && iconSvg) {
            iconWrapper.style.background = '';
            iconWrapper.style.borderColor = '';
            iconSvg.style.stroke = '';
        }
    });

    // Track clicks for analytics (optional)
    card.addEventListener('click', (e) => {
        // Allow default navigation
        console.debug(`Navigating to ${name}: ${url}`);

        // Dispatch custom event for potential analytics
        document.dispatchEvent(new CustomEvent('link:click', {
            detail: { id, name, url, timestamp: Date.now() }
        }));
    });

    return card;
}

// ==========================================================================
// Avatar Initial Generator
// ==========================================================================

/**
 * Generates initial from name
 * @param {string} name - Full name
 * @returns {string} - Uppercase initial
 */
function getInitial(name) {
    return name.trim().charAt(0).toUpperCase();
}

// ==========================================================================
// Main Application
// ==========================================================================

class SocialLinksApp {
    constructor() {
        this.linksContainer = null;
        this.profileName = null;
        this.avatarInitial = null;
        this.isInitialized = false;
    }

    /**
     * Initialize the application
     */
    init() {
        if (this.isInitialized) return;

        this.cacheElements();
        this.renderProfile();
        this.renderLinks();
        this.bindEvents();
        this.isInitialized = true;

        // Announce ready for potential integrations
        document.dispatchEvent(new CustomEvent('app:ready'));
        console.log('Social Links App initialized');
    }

    /**
     * Cache DOM elements
     */
    cacheElements() {
        this.linksContainer = document.querySelector('.links');
        this.profileName = document.querySelector('.name');
        this.avatarInitial = document.querySelector('.avatar-initial');
    }

    /**
     * Render profile information
     */
    renderProfile() {
        const name = 'Sergio'; // Could be made configurable
        if (this.profileName) {
            this.profileName.textContent = name;
        }
        if (this.avatarInitial) {
            this.avatarInitial.textContent = getInitial(name);
        }
    }

    /**
     * Render all link cards
     */
    renderLinks() {
        if (!this.linksContainer) return;

        // Clear container
        this.linksContainer.innerHTML = '';

        // Create document fragment for performance
        const fragment = document.createDocumentFragment();

        SOCIAL_LINKS.forEach((link, index) => {
            const card = createLinkCard(link, index);
            if (card) {
                fragment.appendChild(card);
            }
        });

        this.linksContainer.appendChild(fragment);
    }

    /**
     * Bind global event listeners
     */
    bindEvents() {
        // Keyboard navigation enhancement
        document.addEventListener('keydown', (e) => {
            // Enter/Space on focused link card
            if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('link-card')) {
                e.target.click();
            }
        });

        // Handle visibility change for animations
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                this.refreshAnimations();
            }
        });

        // Error handling for images/resources
        window.addEventListener('error', (e) => {
            if (e.target.tagName === 'IMG' || e.target.tagName === 'LINK') {
                console.warn('Resource failed to load:', e.target.src || e.target.href);
            }
        }, true);
    }

    /**
     * Refresh animations when page becomes visible
     */
    refreshAnimations() {
        const cards = this.linksContainer?.querySelectorAll('.link-card');
        cards?.forEach((card, index) => {
            card.style.animation = 'none';
            card.offsetHeight; // Trigger reflow
            card.style.animation = `fadeUp var(--transition-slow) ease-out ${80 + index * 40}ms forwards`;
        });
    }

    /**
     * Update links dynamically (for future extensibility)
     * @param {Array} newLinks - New links configuration
     */
    updateLinks(newLinks) {
        SOCIAL_LINKS.length = 0;
        SOCIAL_LINKS.push(...newLinks);
        this.renderLinks();
    }
}

// ==========================================================================
// Initialize on DOM Ready
// ==========================================================================

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const app = new SocialLinksApp();
        app.init();

        // Expose for debugging
        window.SocialLinksApp = app;
    });
} else {
    const app = new SocialLinksApp();
    app.init();
    window.SocialLinksApp = app;
}

// ==========================================================================
// Service Worker Registration (Optional - for offline support)
// ==========================================================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('SW registered:', reg.scope))
        //     .catch(err => console.log('SW registration failed:', err));
    });
}

// ==========================================================================
// Export for module usage (if needed)
// ==========================================================================
export { SocialLinksApp, SOCIAL_LINKS, ICONS, createLinkCard };