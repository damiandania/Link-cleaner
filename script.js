// DOM Elements
const safelinkInput = document.getElementById('safelink');
const customDomainInput = document.getElementById('customDomain');
const toggleDomainBtn = document.getElementById('toggleDomain');
const cleanBtn = document.getElementById('cleanBtn');
const redirectBtn = document.getElementById('redirectBtn');
const resultDiv = document.getElementById('result');
const cleanedUrlDiv = document.getElementById('cleanedUrl');
const errorDiv = document.getElementById('error');
const copyBtn = document.getElementById('copyBtn');

let isDomainReplaceActive = true;
let currentCleanedUrl = '';

// Toggle domain replacement
toggleDomainBtn.addEventListener('click', () => {
    isDomainReplaceActive = !isDomainReplaceActive;
    toggleDomainBtn.classList.toggle('active', isDomainReplaceActive);
    customDomainInput.disabled = !isDomainReplaceActive;
    customDomainInput.style.opacity = isDomainReplaceActive ? '1' : '0.5';
});

// Clean SafeLink URL and Google redirect URLs
function cleanSafeLink(safelink) {
    try {
        const trimmedLink = safelink.trim();

        // Check if it's a Google redirect URL
        if (trimmedLink.includes('google.com/url')) {
            const url = new URL(trimmedLink);
            let originalUrl = url.searchParams.get('q');

            if (!originalUrl) {
                throw new Error('Original URL not found in Google redirect link');
            }

            // Decode the URL (it's URL-encoded)
            originalUrl = decodeURIComponent(originalUrl);
            return originalUrl;
        }

        // Check if it's a SafeLinks URL
        if (trimmedLink.includes('safelinks.protection.outlook.com')) {
            const url = new URL(trimmedLink);

            // Get the 'url' parameter which contains the original URL
            let originalUrl = url.searchParams.get('url');

            if (!originalUrl) {
                throw new Error('Original URL not found in SafeLinks link');
            }

            // Decode the URL (it's URL-encoded)
            originalUrl = decodeURIComponent(originalUrl);
            return originalUrl;
        }

        // If not a redirect URL, just return it as-is
        return trimmedLink;
    } catch (error) {
        throw new Error('Error processing link: ' + error.message);
    }
}

// Replace domain in URL
function replaceDomain(url, newDomain) {
    if (!newDomain || !isDomainReplaceActive) {
        return url;
    }

    try {
        const urlObj = new URL(url);

        // Check if new domain includes protocol
        if (newDomain.startsWith('http://') || newDomain.startsWith('https://')) {
            const newDomainUrl = new URL(newDomain);
            urlObj.protocol = newDomainUrl.protocol;
            urlObj.host = newDomainUrl.host;
        } else {
            // Default to http for localhost, https for others
            if (newDomain.includes('localhost') || newDomain.startsWith('127.')) {
                urlObj.protocol = 'http:';
            }
            urlObj.host = newDomain;
        }

        return urlObj.toString();
    } catch (error) {
        throw new Error('Error replacing domain: ' + error.message);
    }
}

// Show error
function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
    resultDiv.classList.add('hidden');
}

// Hide error
function hideError() {
    errorDiv.classList.add('hidden');
}

// Show result
function showResult(url) {
    currentCleanedUrl = url;
    cleanedUrlDiv.textContent = url;
    resultDiv.classList.remove('hidden');
    hideError();
}

// Show toast notification
function showToast(message, type = 'success') {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// Process and clean the URL
function processUrl() {
    const safelink = safelinkInput.value.trim();

    if (!safelink) {
        showError('Please enter a SafeLinks or Google redirect URL');
        return null;
    }

    try {
        // Clean the SafeLink
        let cleanedUrl = cleanSafeLink(safelink);

        // Replace domain if enabled
        const customDomain = customDomainInput.value.trim();
        cleanedUrl = replaceDomain(cleanedUrl, customDomain);

        return cleanedUrl;
    } catch (error) {
        showError(error.message);
        return null;
    }
}

// Clean button click
cleanBtn.addEventListener('click', () => {
    const url = processUrl();
    if (url) {
        showResult(url);
    }
});

// Redirect button click
redirectBtn.addEventListener('click', () => {
    const url = processUrl();
    if (url) {
        window.location.href = url;
    }
});

// Copy button click
copyBtn.addEventListener('click', () => {
    if (currentCleanedUrl) {
        navigator.clipboard.writeText(currentCleanedUrl)
            .then(() => {
                showToast('✓ URL copied to clipboard');
            })
            .catch(() => {
                showToast('Error copying to clipboard', 'error');
            });
    }
});

// Allow Enter key to trigger clean action in textarea
safelinkInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        e.preventDefault();
        cleanBtn.click();
    }
});

// Auto-focus on the safelink input
safelinkInput.focus();

// Check URL parameters for auto-processing
(function checkUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const urlToClean = params.get('url');
    const domain = params.get('domain');
    const autoRedirect = params.get('redirect') === 'true';

    if (urlToClean) {
        safelinkInput.value = urlToClean;

        if (domain) {
            customDomainInput.value = domain;
        }

        if (autoRedirect) {
            const cleanedUrl = processUrl();
            if (cleanedUrl) {
                window.location.href = cleanedUrl;
            }
        }
    }
})();
