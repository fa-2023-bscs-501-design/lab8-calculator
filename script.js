// Grab DOM elements
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const result = document.getElementById('result');

// Buttons
const addBtn = document.getElementById('addBtn');
const subtractBtn = document.getElementById('subtractBtn');
const multiplyBtn = document.getElementById('multiplyBtn');
const divideBtn = document.getElementById('divideBtn');
const clearBtn = document.getElementById('clearBtn');

// Helper function to get inputs safely
function getInputs() {
  const a = parseFloat(num1.value);
  const b = parseFloat(num2.value);
  if (isNaN(a) || isNaN(b)) {
    alert('Please enter valid numbers!');
    console.warn('Invalid input detected:', num1.value, num2.value);
    return null;
  }
  return { a, b };
}

// Event listeners for calculator operations
addBtn.addEventListener('click', () => {
  const inputs = getInputs();
  if (inputs) {
    const { a, b } = inputs;
    const sum = a + b;
    console.log(`Adding ${a} + ${b} = ${sum}`);
    result.textContent = `Result: ${sum}`;
  }
});

subtractBtn.addEventListener('click', () => {
  const inputs = getInputs();
  if (inputs) {
    const { a, b } = inputs;
    const difference = a - b;
    console.log(`Subtracting ${a} - ${b} = ${difference}`);
    result.textContent = `Result: ${difference}`;
  }
});

multiplyBtn.addEventListener('click', () => {
  const inputs = getInputs();
  if (inputs) {
    const { a, b } = inputs;
    const product = a * b;
    console.log(`Multiplying ${a} × ${b} = ${product}`);
    result.textContent = `Result: ${product}`;
  }
});

divideBtn.addEventListener('click', () => {
  const inputs = getInputs();
  if (inputs) {
    const { a, b } = inputs;
    if (b === 0) {
      alert('Cannot divide by zero!');
      console.error('Attempted division by zero');
      return;
    }
    const quotient = a / b;
    console.log(`Dividing ${a} ÷ ${b} = ${quotient}`);
    result.textContent = `Result: ${quotient}`;
  }
});

// Clear function
clearBtn.addEventListener('click', () => {
  num1.value = '';
  num2.value = '';
  result.textContent = 'Result: ';
  console.log('Calculator cleared');
});
