"use strict";

const { store } = require("./_lib/store");
const {
  readJsonBody,
  sendJson,
  requireSession,
  verifyPassword,
  hashPassword,
  destroyOtherSessions,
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
  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";

  if (!verifyPassword(currentPassword, auth.user.salt, auth.user.password_hash)) {
    return sendJson(res, 401, { error: "Tu contraseña actual es incorrecta" });
  }
  if (newPassword.length < 10) {
    return sendJson(res, 422, { error: "La contraseña nueva debe tener al menos 10 caracteres" });
  }

  const { salt, hash } = hashPassword(newPassword);
  try {
    await store.updateUser(auth.user.id, { password_hash: hash, salt, must_change_password: false });
  } catch (error) {
    return sendJson(res, 500, { error: "No se pudo guardar la contraseña nueva" });
  }

  await destroyOtherSessions(auth.user.id, auth.session.token);
  return sendJson(res, 200, { ok: true });
};
