const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const test = require('node:test');
const { calculate, modulo, power, squareRoot } = require('../calculator.js');

const imageExamples = [
  { left: 2, operator: '+', right: 3, expected: 5 },
  { left: 10, operator: '-', right: 4, expected: 6 },
  { left: 45, operator: '*', right: 2, expected: 90 },
  { left: 20, operator: '/', right: 5, expected: 4 },
];

test('calculates the examples shown in the image', () => {
  for (const { left, operator, right, expected } of imageExamples) {
    assert.equal(calculate(left, operator, right), expected);
  }
});

test('accepts the calculator symbols for subtraction, multiplication, and division', () => {
  assert.equal(calculate(10, '−', 4), 6);
  assert.equal(calculate(45, '×', 2), 90);
  assert.equal(calculate(20, '÷', 5), 4);
});

test('supports negative and decimal operands', () => {
  assert.equal(calculate(-2.5, '+', 1), -1.5);
  assert.equal(calculate(-3, '*', -4), 12);
  assert.equal(calculate(7.5, '/', 2.5), 3);
});

test('calculates modulo, powers, and square roots', () => {
  assert.equal(modulo(17, 5), 2);
  assert.equal(calculate(-17, '%', 5), -2);
  assert.equal(power(2, 3), 8);
  assert.equal(calculate(2, '**', 3), 8);
  assert.equal(squareRoot(81), 9);
  assert.equal(squareRoot(0), 0);
});

test('rejects modulo by zero and square roots of negative numbers', () => {
  assert.throws(() => modulo(1, 0), {
    message: 'Cannot calculate modulo by zero.'
  });
  assert.throws(() => calculate(1, '%', 0), {
    message: 'Cannot calculate modulo by zero.'
  });
  assert.throws(() => squareRoot(-1), {
    message: 'Cannot calculate the square root of a negative number.'
  });
});

test('rejects unsupported operations', () => {
  assert.throws(() => calculate(1, '^', 2), {
    message: 'Unsupported operation "^". Use +, -, *, /, %, or **.'
  });
});

test('rejects non-finite operands', () => {
  assert.throws(() => calculate(Number.NaN, '+', 2), {
    message: 'Both operands must be finite numbers.'
  });
  assert.throws(() => calculate(2, '+', Number.POSITIVE_INFINITY), {
    message: 'Both operands must be finite numbers.'
  });
});

test('rejects division by zero for both division symbols', () => {
  assert.throws(() => calculate(1, '/', 0), { message: 'Cannot divide by zero.' });
  assert.throws(() => calculate(1, '÷', 0), { message: 'Cannot divide by zero.' });
});

test('prints the result when run as a CLI for each image example', () => {
  for (const { left, operator, right, expected } of imageExamples) {
    const result = spawnSync(
      process.execPath,
      [require.resolve('../calculator.js'), String(left), operator, String(right)],
      { encoding: 'utf8' }
    );

    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), String(expected));
    assert.equal(result.stderr, '');
  }
});

test('reports invalid CLI arguments', () => {
  const result = spawnSync(process.execPath, [require.resolve('../calculator.js'), '2', '+'], {
    encoding: 'utf8'
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Usage:/);
});

test('reports non-numeric CLI operands', () => {
  const result = spawnSync(
    process.execPath,
    [require.resolve('../calculator.js'), 'not-a-number', '+', '2'],
    { encoding: 'utf8' }
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Both operands must be finite numbers/);
});

test('rejects empty CLI operands instead of treating them as zero', () => {
  const result = spawnSync(
    process.execPath,
    [require.resolve('../calculator.js'), '', '+', '2'],
    { encoding: 'utf8' }
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Both operands must be finite numbers/);
});

test('reports division by zero from the CLI', () => {
  const result = spawnSync(
    process.execPath,
    [require.resolve('../calculator.js'), '20', '/', '0'],
    { encoding: 'utf8' }
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Cannot divide by zero/);
});

test('supports the new operations from the CLI', () => {
  for (const [args, expected] of [
    [['17', '%', '5'], '2'],
    [['2', '**', '3'], '8'],
    [['sqrt', '81'], '9'],
  ]) {
    const result = spawnSync(process.execPath, [require.resolve('../calculator.js'), ...args], {
      encoding: 'utf8'
    });

    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), expected);
    assert.equal(result.stderr, '');
  }
});

test('reports invalid square roots and modulo by zero from the CLI', () => {
  const negativeSquareRoot = spawnSync(
    process.execPath,
    [require.resolve('../calculator.js'), 'sqrt', '-1'],
    { encoding: 'utf8' }
  );
  assert.equal(negativeSquareRoot.status, 1);
  assert.match(negativeSquareRoot.stderr, /square root of a negative number/);

  const moduloByZero = spawnSync(
    process.execPath,
    [require.resolve('../calculator.js'), '1', '%', '0'],
    { encoding: 'utf8' }
  );
  assert.equal(moduloByZero.status, 1);
  assert.match(moduloByZero.stderr, /modulo by zero/);
});
