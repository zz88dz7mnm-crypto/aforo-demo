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
  const newUsername = normalizeUsername(body.newUsername);

  if (!verifyPassword(currentPassword, auth.user.salt, auth.user.password_hash)) {
    return sendJson(res, 401, { error: "Your current password is incorrect" });
  }
  if (newUsername.length < 3 || newUsername.length > 40) {
    return sendJson(res, 422, { error: "The username must be 3 to 40 characters" });
  }
  if (!/^[a-z0-9._-]+$/.test(newUsername)) {
    return sendJson(res, 422, {
      error: "The username can only contain letters, numbers, dots, hyphens and underscores",
    });
  }

  const existing = await findUser(newUsername);
  if (existing && existing.id !== auth.user.id) {
    return sendJson(res, 409, { error: "That username is already taken" });
  }

  try {
    await store.updateUser(auth.user.id, { username: newUsername });
  } catch (error) {
    return sendJson(res, 500, { error: "Could not save the new username" });
  }
  return sendJson(res, 200, { ok: true, username: newUsername });
};
