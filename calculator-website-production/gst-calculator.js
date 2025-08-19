/**
 * GST Calculator Application
 * Handles GST inclusive and exclusive calculations with real-time results
 */

class GSTCalculator {
    constructor() {
        this.currentMode = 'add-gst';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupThemeToggle();
        this.initializeTheme();
        this.setupRealTimeCalculation();
    }

    setupEventListeners() {
        // Mode switching
        document.querySelectorAll('.gst-mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchMode(e.target.dataset.mode);
            });
        });

        // Calculate button
        document.getElementById('gst-calculate-btn').addEventListener('click', () => {
            this.calculate();
        });

        // Clear button
        document.getElementById('gst-clear-btn').addEventListener('click', () => {
            this.clearAll();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.calculate();
            } else if (e.key === 'Escape') {
                this.clearAll();
            }
        });
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        const lightIcon = document.getElementById('theme-toggle-light-icon');
        const darkIcon = document.getElementById('theme-toggle-dark-icon');

        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.classList.contains('dark');
            
            if (isDark) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
                lightIcon.classList.remove('hidden');
                darkIcon.classList.add('hidden');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
                lightIcon.classList.add('hidden');
                darkIcon.classList.remove('hidden');
            }
        });
    }

    initializeTheme() {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const lightIcon = document.getElementById('theme-toggle-light-icon');
        const darkIcon = document.getElementById('theme-toggle-dark-icon');

        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            document.documentElement.classList.add('dark');
            lightIcon.classList.add('hidden');
            darkIcon.classList.remove('hidden');
        } else {
            document.documentElement.classList.remove('dark');
            lightIcon.classList.remove('hidden');
            darkIcon.classList.add('hidden');
        }
    }

    setupRealTimeCalculation() {
        const inputs = document.querySelectorAll('.gst-input');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.debounce(() => {
                    this.calculateRealTime();
                }, 300)();
            });

            // Input validation styling
            input.addEventListener('blur', () => {
                this.validateInput(input);
            });

            input.addEventListener('focus', () => {
                input.classList.remove('error', 'success');
            });
        });
    }

    debounce(func, wait) {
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

    switchMode(mode) {
        this.currentMode = mode;
        
        // Update active button
        document.querySelectorAll('.gst-mode-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
        
        // Show/hide appropriate description
        document.querySelectorAll('.mode-description').forEach(desc => {
            desc.classList.add('hidden');
        });
        document.getElementById(`${mode}-description`).classList.remove('hidden');
        
        // Clear previous results
        this.hideResults();
        this.clearInputValidation();
        
        // Recalculate if inputs are filled
        this.calculateRealTime();
    }

    validateInput(input) {
        const value = parseFloat(input.value);
        const isEmpty = input.value.trim() === '';
        
        if (isEmpty) {
            input.classList.remove('error', 'success');
            return true;
        }
        
        if (isNaN(value) || value < 0) {
            input.classList.add('error');
            input.classList.remove('success');
            return false;
        }
        
        // Special validation for GST rate
        if (input.id === 'gst-rate' && value > 100) {
            input.classList.add('error');
            input.classList.remove('success');
            return false;
        }
        
        input.classList.remove('error');
        input.classList.add('success');
        return true;
    }

    clearInputValidation() {
        document.querySelectorAll('.gst-input').forEach(input => {
            input.classList.remove('error', 'success');
        });
    }

    calculateRealTime() {
        const originalAmount = document.getElementById('original-amount').value.trim();
        const gstRate = document.getElementById('gst-rate').value.trim();
        
        if (originalAmount && gstRate) {
            this.calculate();
        } else {
            this.hideResults();
        }
    }

    calculate() {
        this.hideResults();
        
        const originalAmount = parseFloat(document.getElementById('original-amount').value);
        const gstRate = parseFloat(document.getElementById('gst-rate').value);
        
        try {
            this.validateInputs(originalAmount, gstRate);
            
            let netAmount, gstAmount, grossAmount, steps;
            
            if (this.currentMode === 'add-gst') {
                ({ netAmount, gstAmount, grossAmount, steps } = this.calculateAddGST(originalAmount, gstRate));
            } else {
                ({ netAmount, gstAmount, grossAmount, steps } = this.calculateRemoveGST(originalAmount, gstRate));
            }
            
            this.showResult(netAmount, gstAmount, grossAmount, steps);
        } catch (error) {
            this.showError(error.message);
        }
    }

    calculateAddGST(originalAmount, gstRate) {
        const netAmount = originalAmount;
        const gstAmount = (originalAmount * gstRate) / 100;
        const grossAmount = originalAmount + gstAmount;
        
        const steps = [
            `Original Amount: ₹${this.formatNumber(originalAmount)}`,
            `GST Rate: ${gstRate}%`,
            `GST Amount = ₹${this.formatNumber(originalAmount)} × ${gstRate}% = ₹${this.formatNumber(gstAmount)}`,
            `Total Amount = ₹${this.formatNumber(originalAmount)} + ₹${this.formatNumber(gstAmount)} = ₹${this.formatNumber(grossAmount)}`
        ];
        
        return { netAmount, gstAmount, grossAmount, steps };
    }

    calculateRemoveGST(originalAmount, gstRate) {
        const grossAmount = originalAmount;
        const netAmount = originalAmount / (1 + gstRate / 100);
        const gstAmount = grossAmount - netAmount;
        
        const gstMultiplier = 1 + gstRate / 100;
        
        const steps = [
            `Gross Amount (GST Inclusive): ₹${this.formatNumber(originalAmount)}`,
            `GST Rate: ${gstRate}%`,
            `GST Multiplier = 1 + (${gstRate}/100) = ${this.formatNumber(gstMultiplier, 4)}`,
            `Net Amount = ₹${this.formatNumber(originalAmount)} ÷ ${this.formatNumber(gstMultiplier, 4)} = ₹${this.formatNumber(netAmount)}`,
            `GST Amount = ₹${this.formatNumber(grossAmount)} - ₹${this.formatNumber(netAmount)} = ₹${this.formatNumber(gstAmount)}`
        ];
        
        return { netAmount, gstAmount, grossAmount, steps };
    }

    validateInputs(originalAmount, gstRate) {
        if (isNaN(originalAmount) || originalAmount < 0) {
            throw new Error('Original amount must be a valid positive number');
        }
        
        if (isNaN(gstRate) || gstRate < 0) {
            throw new Error('GST rate must be a valid positive number');
        }
        
        if (gstRate > 100) {
            throw new Error('GST rate cannot exceed 100%');
        }
        
        if (originalAmount === 0) {
            throw new Error('Original amount cannot be zero');
        }
    }

    formatNumber(num, decimals = 2) {
        if (Math.abs(num) < 0.01 && num !== 0) {
            return num.toExponential(2);
        }
        
        const formatted = Number(num.toFixed(decimals));
        return formatted.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    showResult(netAmount, gstAmount, grossAmount, steps) {
        const resultContainer = document.getElementById('gst-result-container');
        const netAmountEl = document.getElementById('net-amount');
        const gstAmountEl = document.getElementById('gst-amount');
        const grossAmountEl = document.getElementById('gross-amount');
        const calculationSteps = document.getElementById('gst-calculation-steps');
        
        netAmountEl.textContent = `₹${this.formatNumber(netAmount)}`;
        gstAmountEl.textContent = `₹${this.formatNumber(gstAmount)}`;
        grossAmountEl.textContent = `₹${this.formatNumber(grossAmount)}`;
        
        calculationSteps.innerHTML = steps.map(step => 
            `<div class="mb-1">${step}</div>`
        ).join('');
        
        resultContainer.classList.remove('hidden');
        
        // Scroll to result
        resultContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'nearest' 
        });
    }

    showError(message) {
        const errorContainer = document.getElementById('gst-error-container');
        const errorMessage = document.getElementById('gst-error-message');
        
        errorMessage.textContent = message;
        errorContainer.classList.remove('hidden');
        
        // Scroll to error
        errorContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'nearest' 
        });
        
        // Auto-hide error after 5 seconds
        setTimeout(() => {
            this.hideResults();
        }, 5000);
    }

    hideResults() {
        document.getElementById('gst-result-container').classList.add('hidden');
        document.getElementById('gst-error-container').classList.add('hidden');
    }

    clearAll() {
        // Clear all inputs
        document.querySelectorAll('.gst-input').forEach(input => {
            input.value = '';
            input.classList.remove('error', 'success');
        });
        
        // Hide results
        this.hideResults();
        
        // Focus first input
        document.getElementById('original-amount').focus();
    }
}

// Initialize the GST calculator when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    new GSTCalculator();
});

// Accessibility improvements
document.addEventListener('keydown', (e) => {
    // Skip to main content with Alt+1
    if (e.altKey && e.key === '1') {
        e.preventDefault();
        document.querySelector('main').focus();
    }
    
    // Toggle theme with Alt+T
    if (e.altKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        document.getElementById('theme-toggle').click();
    }
    
    // Switch to Add GST mode with Alt+A
    if (e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        document.querySelector('[data-mode="add-gst"]').click();
    }
    
    // Switch to Remove GST mode with Alt+R
    if (e.altKey && e.key.toLowerCase() === 'r') {
        e.preventDefault();
        document.querySelector('[data-mode="remove-gst"]').click();
    }
});

// Performance monitoring
const perfObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
        if (entry.entryType === 'measure') {
            console.log(`${entry.name}: ${entry.duration.toFixed(2)}ms`);
        }
    }
});

// Monitor paint events
if ('PerformanceObserver' in window) {
    perfObserver.observe({ entryTypes: ['measure', 'paint'] });
}

// PWA support - Service worker registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Note: Service worker would be implemented in production
        console.log('PWA support available for GST Calculator');
    });
}

// Export for testing (if running in Node.js environment)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GSTCalculator;
}