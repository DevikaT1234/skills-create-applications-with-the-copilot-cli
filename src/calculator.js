#!/usr/bin/env node

// Supported operations: addition (+), subtraction (-), multiplication (*),
// division (/), modulo (%), and exponentiation (**). Calculator symbols are
// accepted for the basic arithmetic operations too.
const operations = {
  '+': (left, right) => left + right,
  '-': (left, right) => left - right,
  '−': (left, right) => left - right,
  '*': (left, right) => left * right,
  '×': (left, right) => left * right,
  '/': (left, right) => left / right,
  '÷': (left, right) => left / right,
  '%': modulo,
  '**': power,
};

// Returns the remainder after dividing a by b.
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Cannot calculate modulo by zero.');
  }

  return a % b;
}

// Returns base raised to the exponent.
function power(base, exponent) {
  return base ** exponent;
}

// Returns the square root of n, rejecting values outside the real numbers.
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Cannot calculate the square root of a negative number.');
  }

  return Math.sqrt(n);
}

function calculate(left, operator, right) {
  if (!Object.hasOwn(operations, operator)) {
    throw new Error(`Unsupported operation "${operator}". Use +, -, *, /, %, or **.`);
  }

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error('Both operands must be finite numbers.');
  }

  if (operator === '/' || operator === '÷') {
    if (right === 0) {
      throw new Error('Cannot divide by zero.');
    }
  }

  return operations[operator](left, right);
}

function main(args) {
  if (args.length === 2 && args[0] === 'sqrt') {
    const operand = args[1];
    if (operand.trim() === '' || !Number.isFinite(Number(operand))) {
      throw new Error('The operand must be a finite number.');
    }

    console.log(squareRoot(Number(operand)));
    return;
  }

  if (args.length !== 3) {
    throw new Error(
      'Usage: node src/calculator.js <number> <operation> <number> | node src/calculator.js sqrt <number>'
    );
  }

  const [leftInput, operator, rightInput] = args;
  if (leftInput.trim() === '' || rightInput.trim() === '') {
    throw new Error('Both operands must be finite numbers.');
  }

  const left = Number(leftInput);
  const right = Number(rightInput);

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error('Both operands must be finite numbers.');
  }

  console.log(calculate(left, operator, right));
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { calculate, modulo, power, squareRoot };
