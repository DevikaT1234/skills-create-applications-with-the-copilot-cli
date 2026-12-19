#!/usr/bin/env node

// Supported operations: addition (+), subtraction (-), multiplication (*),
// and division (/). The corresponding calculator symbols are accepted too.
const operations = {
  '+': (left, right) => left + right,
  '-': (left, right) => left - right,
  '−': (left, right) => left - right,
  '*': (left, right) => left * right,
  '×': (left, right) => left * right,
  '/': (left, right) => left / right,
  '÷': (left, right) => left / right,
};

function calculate(left, operator, right) {
  if (!Object.hasOwn(operations, operator)) {
    throw new Error(`Unsupported operation "${operator}". Use +, -, *, or /.`);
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
  if (args.length !== 3) {
    throw new Error('Usage: node src/calculator.js <number> <operation> <number>');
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

module.exports = { calculate };
