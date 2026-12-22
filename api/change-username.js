"use strict";

const { store } = require("./_lib/store");
const {
  readJsonBody,
  sendJson,
  requireSession,
  verifyPassword,
  normalizeUsername,
  findUser,
} = require("./_lib/helpers");

module.exports = async (req, res) => {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Método no permitido" });
  const auth = await requireSession(req);
  if (!auth) return sendJson(res, 401, { error: "No iniciaste sesión" });

  let body;
  try {
    body = await readJsonBody(req);
  } catch (error) {
    return sendJson(res, 400, { error: "Solicitud inválida" });
  }

  const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const newUsername = normalizeUsername(body.newUsername);

  if (!verifyPassword(currentPassword, auth.user.salt, auth.user.password_hash)) {
    return sendJson(res, 401, { error: "Tu contraseña actual es incorrecta" });
  }
  if (newUsername.length < 3 || newUsername.length > 40) {
    return sendJson(res, 422, { error: "El usuario debe tener entre 3 y 40 caracteres" });
  }
  if (!/^[a-z0-9._-]+$/.test(newUsername)) {
    return sendJson(res, 422, {
      error: "El usuario solo puede tener letras, números, puntos, guiones y guiones bajos",
    });
  }

  const existing = await findUser(newUsername);
  if (existing && existing.id !== auth.user.id) {
    return sendJson(res, 409, { error: "Ese usuario ya está en uso" });
  }

  try {
    await store.updateUser(auth.user.id, { username: newUsername });
  } catch (error) {
    return sendJson(res, 500, { error: "No se pudo guardar el usuario nuevo" });
  }
  return sendJson(res, 200, { ok: true, username: newUsername });
};
