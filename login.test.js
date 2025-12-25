const { login } = require("./login");

test("login correcto con admin/1234", () => {
  const res = login("admin", "1234");
  expect(res.ok).toBe(true);
  expect(res.user.username).toBe("admin");
});

test("login correcto con frank/pass123", () => {
  const res = login("frank", "pass123");
  expect(res.ok).toBe(true);
});

test("falla si password es incorrecta", () => {
  const res = login("admin", "0000");
  expect(res.ok).toBe(false);
  expect(res.message).toBe("Credenciales incorrectas");
});

test("falla si usuario no existe", () => {
  const res = login("noexiste", "1234");
  expect(res.ok).toBe(false);
});

test("falla si username está vacío", () => {
  const res = login("", "1234");
  expect(res.ok).toBe(false);
  expect(res.message).toBe("Campos vacíos");
});

test("falla si password está vacío", () => {
  const res = login("admin", "");
  expect(res.ok).toBe(false);
  expect(res.message).toBe("Campos vacíos");
});

test("falla si envían valores no string", () => {
  const res = login(123, true);
  expect(res.ok).toBe(false);
  expect(res.message).toBe("Datos inválidos");
});
