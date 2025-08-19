/**
 * Profit/Loss Calculator Application
 * Handles profit and loss calculations with real-time results and visual feedback
 */

class ProfitLossCalculator {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupThemeToggle();
        this.initializeTheme();
        this.setupRealTimeCalculation();
    }

    setupEventListeners() {
        // Calculate button
        document.getElementById('pl-calculate-btn').addEventListener('click', () => {
            this.calculate();
        });

        // Clear button
        document.getElementById('pl-clear-btn').addEventListener('click', () => {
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
        const inputs = document.querySelectorAll('.pl-input');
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
        
        input.classList.remove('error');
        input.classList.add('success');
        return true;
    }

    clearInputValidation() {
        document.querySelectorAll('.pl-input').forEach(input => {
            input.classList.remove('error', 'success');
        });
    }

    calculateRealTime() {
        const costPrice = document.getElementById('cost-price').value.trim();
        const sellingPrice = document.getElementById('selling-price').value.trim();
        
        if (costPrice && sellingPrice) {
            this.calculate();
        } else {
            this.hideResults();
        }
    }

    calculate() {
        this.hideResults();
        
        const costPrice = parseFloat(document.getElementById('cost-price').value);
        const sellingPrice = parseFloat(document.getElementById('selling-price').value);
        
        try {
            this.validateInputs(costPrice, sellingPrice);
            
            const result = this.calculateProfitLoss(costPrice, sellingPrice);
            this.showResult(result);
        } catch (error) {
            this.showError(error.message);
        }
    }

    calculateProfitLoss(costPrice, sellingPrice) {
        let status, amount, percentage, steps, resultType;
        
        if (sellingPrice > costPrice) {
            // Profit scenario
            amount = sellingPrice - costPrice;
            percentage = (amount / costPrice) * 100;
            status = 'Profit';
            resultType = 'profit';
            
            steps = [
                `Cost Price (CP): ₹${this.formatNumber(costPrice)}`,
                `Selling Price (SP): ₹${this.formatNumber(sellingPrice)}`,
                `Since SP > CP, there is a profit`,
                `Profit = SP - CP = ₹${this.formatNumber(sellingPrice)} - ₹${this.formatNumber(costPrice)} = ₹${this.formatNumber(amount)}`,
                `Profit % = (Profit / CP) × 100 = (₹${this.formatNumber(amount)} / ₹${this.formatNumber(costPrice)}) × 100 = ${this.formatNumber(percentage)}%`
            ];
            
        } else if (sellingPrice < costPrice) {
            // Loss scenario
            amount = costPrice - sellingPrice;
            percentage = (amount / costPrice) * 100;
            status = 'Loss';
            resultType = 'loss';
            
            steps = [
                `Cost Price (CP): ₹${this.formatNumber(costPrice)}`,
                `Selling Price (SP): ₹${this.formatNumber(sellingPrice)}`,
                `Since CP > SP, there is a loss`,
                `Loss = CP - SP = ₹${this.formatNumber(costPrice)} - ₹${this.formatNumber(sellingPrice)} = ₹${this.formatNumber(amount)}`,
                `Loss % = (Loss / CP) × 100 = (₹${this.formatNumber(amount)} / ₹${this.formatNumber(costPrice)}) × 100 = ${this.formatNumber(percentage)}%`
            ];
            
        } else {
            // Break-even scenario
            amount = 0;
            percentage = 0;
            status = 'No Profit, No Loss';
            resultType = 'breakeven';
            
            steps = [
                `Cost Price (CP): ₹${this.formatNumber(costPrice)}`,
                `Selling Price (SP): ₹${this.formatNumber(sellingPrice)}`,
                `Since CP = SP, there is no profit and no loss`,
                `This is a break-even situation (0% gain or loss)`
            ];
        }
        
        return { status, amount, percentage, steps, resultType };
    }

    validateInputs(costPrice, sellingPrice) {
        if (isNaN(costPrice) || costPrice < 0) {
            throw new Error('Cost price must be a valid positive number');
        }
        
        if (isNaN(sellingPrice) || sellingPrice < 0) {
            throw new Error('Selling price must be a valid positive number');
        }
        
        if (costPrice === 0) {
            throw new Error('Cost price cannot be zero');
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

    showResult({ status, amount, percentage, steps, resultType }) {
        const resultContainer = document.getElementById('pl-result-container');
        const resultCard = document.getElementById('result-card');
        const statusEl = document.getElementById('result-status');
        const amountEl = document.getElementById('result-amount');
        const percentageEl = document.getElementById('result-percentage');
        const calculationSteps = document.getElementById('pl-calculation-steps');
        
        // Update content
        statusEl.textContent = status;
        
        if (resultType === 'profit') {
            amountEl.textContent = `₹${this.formatNumber(amount)}`;
            percentageEl.textContent = `(${this.formatNumber(percentage)}%)`;
            
            // Style for profit (green)
            resultCard.className = 'border rounded-lg p-6 mb-4 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
            statusEl.className = 'text-2xl font-bold mb-2 text-green-600 dark:text-green-400';
            amountEl.className = 'text-3xl font-bold mb-2 text-green-700 dark:text-green-300';
            percentageEl.className = 'text-xl text-green-600 dark:text-green-400';
            
        } else if (resultType === 'loss') {
            amountEl.textContent = `₹${this.formatNumber(amount)}`;
            percentageEl.textContent = `(${this.formatNumber(percentage)}%)`;
            
            // Style for loss (red)
            resultCard.className = 'border rounded-lg p-6 mb-4 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
            statusEl.className = 'text-2xl font-bold mb-2 text-red-600 dark:text-red-400';
            amountEl.className = 'text-3xl font-bold mb-2 text-red-700 dark:text-red-300';
            percentageEl.className = 'text-xl text-red-600 dark:text-red-400';
            
        } else {
            amountEl.textContent = '₹0.00';
            percentageEl.textContent = '(0%)';
            
            // Style for break-even (gray)
            resultCard.className = 'border rounded-lg p-6 mb-4 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
            statusEl.className = 'text-2xl font-bold mb-2 text-gray-600 dark:text-gray-400';
            amountEl.className = 'text-3xl font-bold mb-2 text-gray-700 dark:text-gray-300';
            percentageEl.className = 'text-xl text-gray-600 dark:text-gray-400';
        }
        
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
        const errorContainer = document.getElementById('pl-error-container');
        const errorMessage = document.getElementById('pl-error-message');
        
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
        document.getElementById('pl-result-container').classList.add('hidden');
        document.getElementById('pl-error-container').classList.add('hidden');
    }

    clearAll() {
        // Clear all inputs
        document.querySelectorAll('.pl-input').forEach(input => {
            input.value = '';
            input.classList.remove('error', 'success');
        });
        
        // Hide results
        this.hideResults();
        
        // Focus first input
        document.getElementById('cost-price').focus();
    }
}

// Initialize the calculator when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    new ProfitLossCalculator();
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
    
    // Focus cost price with Alt+C
    if (e.altKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        document.getElementById('cost-price').focus();
    }
    
    // Focus selling price with Alt+S
    if (e.altKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        document.getElementById('selling-price').focus();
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
        console.log('PWA support available for Profit/Loss Calculator');
    });
}

// Export for testing (if running in Node.js environment)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ProfitLossCalculator;
}