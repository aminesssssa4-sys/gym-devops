const { calculateWaitHours } = require('../../src/business');

describe('calculateWaitHours', () => {
  test('базовый → 72', () => expect(calculateWaitHours('базовый')).toBe(72));
  test('плюс → 24', () => expect(calculateWaitHours('плюс')).toBe(24));
  test('неизвестный тариф → ошибка', () => expect(() => calculateWaitHours('xxx')).toThrow());
});
