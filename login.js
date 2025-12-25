const USERS = [
  { username: "admin", password: "1234" },
  { username: "frank", password: "pass123" },
];

function login(username, password) {
  if (typeof username !== "string" || typeof password !== "string") {
    return { ok: false, message: "Datos inválidos" };
  }

  const u = username.trim();
  const p = password.trim();

  if (!u || !p) return { ok: false, message: "Campos vacíos" };

  const user = USERS.find((x) => x.username === u && x.password === p);

  if (!user) return { ok: false, message: "Credenciales incorrectas" };

  return { ok: true, message: "Login correcto", user: { username: user.username } };
}

module.exports = { login };
