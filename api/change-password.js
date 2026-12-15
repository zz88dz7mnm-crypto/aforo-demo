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
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed" });
  const auth = await requireSession(req);
  if (!auth) return sendJson(res, 401, { error: "Not signed in" });

  let body;
  try {
    body = await readJsonBody(req);
  } catch (error) {
    return sendJson(res, 400, { error: "Invalid request" });
  }

  const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";

  if (!verifyPassword(currentPassword, auth.user.salt, auth.user.password_hash)) {
    return sendJson(res, 401, { error: "Your current password is incorrect" });
  }
  if (newPassword.length < 10) {
    return sendJson(res, 422, { error: "The new password must be at least 10 characters" });
  }

  const { salt, hash } = hashPassword(newPassword);
  try {
    await store.updateUser(auth.user.id, { password_hash: hash, salt, must_change_password: false });
  } catch (error) {
    return sendJson(res, 500, { error: "Could not save the new password" });
  }

  await destroyOtherSessions(auth.user.id, auth.session.token);
  return sendJson(res, 200, { ok: true });
};
