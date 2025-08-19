/**
 * Percentage Calculator Application
 * Handles multiple calculation modes with real-time results
 */

class PercentageCalculator {
    constructor() {
        this.currentMode = 'basic';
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
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchMode(e.target.dataset.mode);
            });
        });

        // Calculate button
        document.getElementById('calculate-btn').addEventListener('click', () => {
            this.calculate();
        });

        // Clear button
        document.getElementById('clear-btn').addEventListener('click', () => {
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
        // Real-time calculation for all input fields
        const inputs = document.querySelectorAll('.calculator-input');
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
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
        
        // Show/hide appropriate mode
        document.querySelectorAll('.calculator-mode').forEach(modeEl => {
            modeEl.classList.add('hidden');
        });
        document.getElementById(`${mode}-mode`).classList.remove('hidden');
        
        // Clear previous results
        this.hideResults();
        this.clearInputValidation();
    }

    validateInput(input) {
        const value = parseFloat(input.value);
        const isEmpty = input.value.trim() === '';
        
        if (isEmpty) {
            input.classList.remove('error', 'success');
            return true;
        }
        
        if (isNaN(value)) {
            input.classList.add('error');
            input.classList.remove('success');
            return false;
        }
        
        // Special validation for denominators (can't be zero)
        if ((input.id === 'wp-whole' || input.id === 'xwp-total') && value === 0) {
            input.classList.add('error');
            input.classList.remove('success');
            return false;
        }
        
        input.classList.remove('error');
        input.classList.add('success');
        return true;
    }

    clearInputValidation() {
        document.querySelectorAll('.calculator-input').forEach(input => {
            input.classList.remove('error', 'success');
        });
    }

    calculateRealTime() {
        // Only calculate if all required fields have values
        const inputs = this.getCurrentModeInputs();
        const allFilled = inputs.every(input => input.value.trim() !== '');
        
        if (allFilled) {
            this.calculate();
        } else {
            this.hideResults();
        }
    }

    getCurrentModeInputs() {
        switch (this.currentMode) {
            case 'basic':
                return [
                    document.getElementById('basic-percentage'),
                    document.getElementById('basic-value')
                ];
            case 'what-percent':
                return [
                    document.getElementById('wp-part'),
                    document.getElementById('wp-whole')
                ];
            case 'x-is-what-percent':
                return [
                    document.getElementById('xwp-value'),
                    document.getElementById('xwp-total')
                ];
            default:
                return [];
        }
    }

    calculate() {
        this.hideResults();
        
        let result, explanation, formula;
        
        try {
            switch (this.currentMode) {
                case 'basic':
                    ({ result, explanation, formula } = this.calculateBasic());
                    break;
                case 'what-percent':
                    ({ result, explanation, formula } = this.calculateWhatPercent());
                    break;
                case 'x-is-what-percent':
                    ({ result, explanation, formula } = this.calculateXIsWhatPercent());
                    break;
                default:
                    throw new Error('Invalid calculation mode');
            }
            
            this.showResult(result, explanation, formula);
        } catch (error) {
            this.showError(error.message);
        }
    }

    calculateBasic() {
        const percentage = parseFloat(document.getElementById('basic-percentage').value);
        const value = parseFloat(document.getElementById('basic-value').value);
        
        this.validateInputs([
            { value: percentage, name: 'Percentage', min: 0 },
            { value: value, name: 'Value' }
        ]);
        
        const result = (percentage / 100) * value;
        const formula = `(${percentage} / 100) × ${value} = ${result}`;
        const explanation = `To calculate ${percentage}% of ${value}:\n` +
                          `1. Convert percentage to decimal: ${percentage} ÷ 100 = ${percentage / 100}\n` +
                          `2. Multiply by the value: ${percentage / 100} × ${value} = ${result}`;
        
        return {
            result: `${percentage}% of ${value} = ${this.formatNumber(result)}`,
            explanation,
            formula
        };
    }

    calculateWhatPercent() {
        const part = parseFloat(document.getElementById('wp-part').value);
        const whole = parseFloat(document.getElementById('wp-whole').value);
        
        this.validateInputs([
            { value: part, name: 'Part' },
            { value: whole, name: 'Whole', min: 0.01 }
        ]);
        
        const result = (part / whole) * 100;
        const formula = `(${part} / ${whole}) × 100 = ${result}`;
        const explanation = `To find what percent ${part} is of ${whole}:\n` +
                          `1. Divide the part by the whole: ${part} ÷ ${whole} = ${this.formatNumber(part / whole, 4)}\n` +
                          `2. Multiply by 100: ${this.formatNumber(part / whole, 4)} × 100 = ${this.formatNumber(result)}%`;
        
        return {
            result: `${this.formatNumber(result)}% of ${whole} is ${part}`,
            explanation,
            formula
        };
    }

    calculateXIsWhatPercent() {
        const value = parseFloat(document.getElementById('xwp-value').value);
        const total = parseFloat(document.getElementById('xwp-total').value);
        
        this.validateInputs([
            { value: value, name: 'Value' },
            { value: total, name: 'Total', min: 0.01 }
        ]);
        
        const result = (value / total) * 100;
        const formula = `(${value} / ${total}) × 100 = ${result}`;
        const explanation = `To find what percent ${value} is of ${total}:\n` +
                          `1. Divide the value by the total: ${value} ÷ ${total} = ${this.formatNumber(value / total, 4)}\n` +
                          `2. Multiply by 100: ${this.formatNumber(value / total, 4)} × 100 = ${this.formatNumber(result)}%`;
        
        return {
            result: `${value} is ${this.formatNumber(result)}% of ${total}`,
            explanation,
            formula
        };
    }

    validateInputs(inputs) {
        for (const input of inputs) {
            if (isNaN(input.value)) {
                throw new Error(`${input.name} must be a valid number`);
            }
            
            if (input.min !== undefined && input.value < input.min) {
                if (input.min === 0) {
                    throw new Error(`${input.name} cannot be negative`);
                } else if (input.min === 0.01) {
                    throw new Error(`${input.name} must be greater than zero`);
                } else {
                    throw new Error(`${input.name} must be at least ${input.min}`);
                }
            }
        }
    }

    formatNumber(num, decimals = 2) {
        if (Math.abs(num) < 0.01 && num !== 0) {
            return num.toExponential(2);
        }
        
        const formatted = Number(num.toFixed(decimals));
        return formatted.toLocaleString();
    }

    showResult(result, explanation, formula) {
        const resultContainer = document.getElementById('result-container');
        const resultDisplay = document.getElementById('result-display');
        const calculationSteps = document.getElementById('calculation-steps');
        
        resultDisplay.textContent = result;
        calculationSteps.innerHTML = explanation.split('\n').map(line => 
            `<div class="mb-1">${line}</div>`
        ).join('');
        
        resultContainer.classList.remove('hidden');
        
        // Scroll to result
        resultContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'nearest' 
        });
    }

    showError(message) {
        const errorContainer = document.getElementById('error-container');
        const errorMessage = document.getElementById('error-message');
        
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
        document.getElementById('result-container').classList.add('hidden');
        document.getElementById('error-container').classList.add('hidden');
    }

    clearAll() {
        // Clear all inputs
        document.querySelectorAll('.calculator-input').forEach(input => {
            input.value = '';
            input.classList.remove('error', 'success');
        });
        
        // Hide results
        this.hideResults();
        
        // Focus first input of current mode
        const firstInput = this.getCurrentModeInputs()[0];
        if (firstInput) {
            firstInput.focus();
        }
    }
}

// Initialize the calculator when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    new PercentageCalculator();
});

// PWA support - Service worker registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Note: Service worker would be implemented in production
        console.log('PWA support available');
    });
}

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
});

// Handle browser back/forward buttons
window.addEventListener('popstate', (e) => {
    // Would handle URL-based mode switching in a more complex app
    console.log('Navigation state changed');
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

// Export for testing (if running in Node.js environment)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PercentageCalculator;
}
