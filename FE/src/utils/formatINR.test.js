import formatINR from './formatINR';

test('formats a price with the INR prefix and two decimal places', () => {
  expect(formatINR(123.4)).toBe('INR 123.40');
});

test('preserves the existing output for an undefined price', () => {
  expect(formatINR(undefined)).toBe('INR undefined');
});
