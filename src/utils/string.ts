import Decimal from 'decimal.js';

export const snakeCase = (string) => {
  return string
    .replace(/\W+/g, ' ')
    .split(/ |\B(?=[A-Z])/)
    .map((word) => word.toLowerCase())
    .join('_');
};

export const formatCurrency = (value: number | Decimal) => {
  let val = 0;
  if (typeof value === 'number') {
    val = value;
  } else {
    val = value.toNumber();
  }
  return new Intl.NumberFormat('id', {
    style: 'currency',
    currency: 'IDR',
  }).format(val);
};

export const generateRandomIntegerInRange = (
  min: number,
  max: number,
): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};
