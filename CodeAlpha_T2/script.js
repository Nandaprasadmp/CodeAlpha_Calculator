document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const keys = document.querySelector('.calculator-keys');
    
    // State variables to manage the calculation process
    let firstValue = null;
    let operator = null;
    let waitingForSecondValue = false; // Flag to indicate if we are starting a new number

    /**
     * Updates the display with the clicked number or decimal.
     * @param {string} digit - The number (0-9) or decimal point (.).
     */
    function inputDigit(digit) {
        if (waitingForSecondValue === true) {
            // Start a new number (second operand)
            display.value = digit;
            waitingForSecondValue = false;
        } else {
            // Append to the current number
            // Prevents multiple decimals
            if (digit === '.' && display.value.includes('.')) {
                return;
            }
            // Overwrite '0' if it's the only thing there, otherwise append
            display.value = (display.value === '0' && digit !== '.') ? digit : display.value + digit;
        }
    }

    /**
     * Handles the arithmetic operations (+, -, *, /).
     * @param {string} nextOperator - The operator symbol (e.g., '+', '-').
     */
    function handleOperator(nextOperator) {
        const inputValue = parseFloat(display.value);

        if (operator && waitingForSecondValue) {
            // If the user presses an operator multiple times, just update the operator
            operator = nextOperator;
            return;
        }

        if (firstValue === null) {
            // Set the first operand
            firstValue = inputValue;
        } else if (operator) {
            // Calculate the result if both operands and an operator are present
            const result = calculate(firstValue, inputValue, operator);
            display.value = String(result);
            firstValue = result; // The result becomes the new first operand
        }

        // Prepare for the next value and set the current operator
        waitingForSecondValue = true;
        operator = nextOperator;
    }

    /**
     * Performs the actual arithmetic calculation.
     * @param {number} num1 - The first operand.
     * @param {number} num2 - The second operand.
     * @param {string} op - The operator.
     * @returns {number} The result of the calculation.
     */
    function calculate(num1, num2, op) {
        if (op === '+') return num1 + num2;
        if (op === '-') return num1 - num2;
        if (op === '×' || op === '*') return num1 * num2;
        if (op === '÷' || op === '/') {
            if (num2 === 0) {
                alert("Cannot divide by zero!");
                clearAll();
                return 0; 
            }
            return num1 / num2;
        }
        return num2; // Should not happen
    }

    /**
     * Clears all state and resets the display to '0'.
     */
    function clearAll() {
        firstValue = null;
        operator = null;
        waitingForSecondValue = false;
        display.value = '0';
    }

    /**
     * Toggles the sign of the current display value.
     */
    function toggleSign() {
        const currentValue = parseFloat(display.value);
        display.value = String(currentValue * -1);
    }
    
    /**
     * Converts the current display value to a percentage.
     */
    function calculatePercentage() {
        const currentValue = parseFloat(display.value);
        display.value = String(currentValue / 100);
    }

    // --- Event Listeners ---
    
    // 1. Button Click Listener
    keys.addEventListener('click', (event) => {
        const { target } = event;
        const button = target.textContent;
        const action = target.dataset.action;

        if (!target.matches('button')) {
            return;
        }
        
        // Handle Number and Decimal Keys
        if (target.classList.contains('key-number') || action === 'decimal') {
            inputDigit(button);
            return;
        }
        
        // Handle Operator Keys
        if (target.classList.contains('key-operator')) {
            const operatorSymbol = (action === 'multiply') ? '×' : (action === 'divide' ? '÷' : button);
            handleOperator(operatorSymbol);
            return;
        }

        // Handle Equal Key
        if (action === 'calculate') {
            handleOperator(operator); // Re-run calculation with the stored operator
            operator = null; // Reset operator after final calculation
            return;
        }

        // Handle Clear Key
        if (action === 'clear') {
            clearAll();
            return;
        }
        
        // Handle Sign Toggle
        if (action === 'sign') {
            toggleSign();
            return;
        }
        
        // Handle Percentage
        if (action === 'percent') {
            calculatePercentage();
            return;
        }
    });

    // 2. Keyboard Support Listener (Bonus)
    document.addEventListener('keydown', (event) => {
        const key = event.key;

        // Prevent browser shortcuts for '/' (quick find) and '=' (zoom)
        if (key === '/' || key === '=') {
            event.preventDefault();
        }

        // Number keys
        if (/[0-9]/.test(key)) {
            inputDigit(key);
        } 
        // Operator keys
        else if (key === '+' || key === '-' || key === '*' || key === '/') {
            // Use standard symbols for keyboard input
            const operatorSymbol = (key === '*') ? '×' : (key === '/') ? '÷' : key;
            handleOperator(operatorSymbol);
        }
        // Enter or Equal keys
        else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            handleOperator(operator);
            operator = null; 
        } 
        // Decimal key
        else if (key === '.') {
            inputDigit('.');
        }
        // Backspace or Delete (use for clearing all)
        else if (key === 'Backspace' || key === 'Delete') {
            clearAll();
        }
    });
});