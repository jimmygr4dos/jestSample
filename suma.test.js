import {suma} from "./suma.js";

test('Suma 3 + 2 debe ser igual a 4', () => {
  expect(suma(3, 2)).toBe(4);
});

test('Suma 7 + 3 debe ser igual a 7', () => {
  expect(suma(7, 3)).toBe(7);
});
