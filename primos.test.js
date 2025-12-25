const { esPrimo } = require("./primos"); 

test("2 es primo", () => {
  expect(esPrimo(2)).toBe(true);
});

test("3 es primo", () => {
  expect(esPrimo(3)).toBe(true);
});

test("5 es primo", () => {
  expect(esPrimo(5)).toBe(true);
});

test("11 es primo", () => {
  expect(esPrimo(11)).toBe(true);
});

test("1 no es primo", () => {
  expect(esPrimo(1)).toBe(false);
});

test("4 no es primo", () => {
  expect(esPrimo(4)).toBe(false);
});

test("9 no es primo", () => {
  expect(esPrimo(9)).toBe(false);
});
