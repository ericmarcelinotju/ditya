import { DecimalTransformer } from './decimal.transformer';

export const currencyOptions = {
  precision: 10,
  scale: 2,
  default: 0.0,
  transformer: new DecimalTransformer(),
};
