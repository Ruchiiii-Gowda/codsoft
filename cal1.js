// Get elements
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

// Variables to store values
let currentInput = '';
let operator = '';
let previousInput = '';

// Add event listeners to buttons
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');

        if (value === 'C') {
            // Clear everything
            currentInput = '';
            operator = '';
            previousInput = '';
            display.value = '';

        } else if (value === '=') {
            // Perform calculation
            if (previousInput && operator && currentInput) {
                const result = calculate(
                    parseFloat(previousInput),
                    parseFloat(currentInput),
                    operator
                );

                display.value = result;
                currentInput = result.toString();
                operator = '';
                previousInput = '';
            }

        } else if (['+', '-', '*', '/', '%'].includes(value)) {
            if (currentInput) {
                if (previousInput && operator) {
                    // Calculate first if chaining
                    const result = calculate(
                        parseFloat(previousInput),
                        parseFloat(currentInput),
                        operator
                    );
                    previousInput = result.toString();
                } else {
                    previousInput = currentInput;
                }

                operator = value;
                currentInput = '';

                // ✅ Show operator in display
                display.value = previousInput + ' ' + operator + ' ';
            }

        } else {
            // Append number or decimal
            currentInput += value;

            // ✅ Show full expression in display
            if (operator) {
                display.value = previousInput + ' ' + operator + ' ' + currentInput;
            } else {
                display.value = currentInput;
            }
        }
    });
});


// Calculation function
// Calculation function
function calculate(a, b, op) {
    switch (op) {
        case '+':
            return a + b;

        case '-':
            return a - b;

        case '*':
            return a * b;

        case '/':
            return b !== 0 ? a / b : 'Error'; // Avoid division by zero

        case '%':
            return b !== 0 ? a % b : 'Error'; // Modulus (remainder)

        default:
            return 0;
    }
}
