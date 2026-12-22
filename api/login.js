"use strict";

const {
  readJsonBody,
  sendJson,
  findUser,
  verifyPassword,
  getDummyHash,
  createSession,
  setSessionCookie,
  isRateLimited,
  registerFailedAttempt,
  clearAttempts,
  clientIp,
  SESSION_TTL_SECONDS,
} = require("./_lib/helpers");

module.exports = async (req, res) => {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Método no permitido" });

  const ip = clientIp(req);
  if (isRateLimited(ip)) {
    return sendJson(res, 429, { error: "Demasiados intentos. Probá de nuevo en unos minutos." });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (error) {
    return sendJson(res, 400, { error: "Solicitud inválida" });
  }

  const username = typeof body.username === "string" ? body.username.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const user = username ? await findUser(username) : null;
  const dummy = getDummyHash();

  // Always run scrypt, whether or not the user exists, so the response time
  // does not reveal which usernames exist.
  const valid = verifyPassword(
    password,
    user ? user.salt : dummy.salt,
    user ? user.password_hash : dummy.hash,
  );

  if (!user || !valid) {
    registerFailedAttempt(ip);
    return sendJson(res, 401, { error: "Usuario o contraseña incorrectos" });
  }

  clearAttempts(ip);
  const token = await createSession(user.id);
  setSessionCookie(req, res, token, SESSION_TTL_SECONDS);
  return sendJson(res, 200, { ok: true, mustChangePassword: Boolean(user.must_change_password) });
};
