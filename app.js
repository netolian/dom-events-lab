/*-------------------------------- Constants --------------------------------*/
const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');

/*-------------------------------- Variables --------------------------------*/
let currentInput = ''; 
let firstNumber = null;
let operator = null;
/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector('.display');

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    // This log is for testing purposes to verify we're getting the correct value
    const value = event.target.innerText;
    // Future logic to capture the button's value would go here...
    if (event.target.classList.contains('number')) {
        numberClick(value);
    }
    if (event.target.classList.contains('operator')) {
        operatorClick(value);
    }
    if (event.target.classList.contains('equals')) {
        equalsClick();
    }
  });
});


/*-------------------------------- Functions --------------------------------*/
function numberClick(value) {
    currentInput += value;
    display.innerText = currentInput;
}

function operatorClick(value) {
    if (value === 'C') {
        clearCalculator();
        return;
    }

    if (firstNumber !== null && operator && currentInput !== '') {
        const secondNumber = parseFloat(currentInput);
        const result = performCalcutation(firstNumber, secondNumber, operator);
        firstNumber = typeof result === 'number' ? result : 0;
        display.innerText = result;
    } else {
        firstNumber = parseFloat(currentInput);
    }

    operator = value;
    currentInput = '';
}

function equalsClick() {
    const secondNumber = parseFloat(currentInput);

    if (operator && !isNaN(firstNumber) && !isNaN(secondNumber)) {
        const result = performCalcutation(firstNumber, secondNumber, operator);
        display.innerText = result;
        currentInput = result.toString();
        firstNumber = null;
        operator = null;
    }
}

function performCalcutation(num1, num2, op) {
    switch (op) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            return num2 !== 0 ? num1 / num2 : 'Error';
    default:
        return 0;
    }
}

function clearCalculator() {
    currentInput = '';
    firstNumber = null;
    operator = null;
    display.innerText = '';
}

