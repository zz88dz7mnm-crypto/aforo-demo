"use strict";

const { store } = require("./_lib/store");
const { readJsonBody, sendJson, requireSession } = require("./_lib/helpers");

function isPlausibleMenuDoc(doc) {
  return (
    doc &&
    typeof doc === "object" &&
    Array.isArray(doc.cards) &&
    Array.isArray(doc.beverageCards) &&
    doc.pages &&
    typeof doc.pages === "object"
  );
}

module.exports = async (req, res) => {
  if (req.method === "GET") {
    try {
      return sendJson(res, 200, await store.getMenu());
    } catch (error) {
      return sendJson(res, 500, { error: "No se pudo leer la carta" });
    }
  }

  if (req.method === "PUT") {
    const auth = await requireSession(req);
    if (!auth) return sendJson(res, 401, { error: "No iniciaste sesión" });

    let body;
    try {
      body = await readJsonBody(req);
    } catch (error) {
      return sendJson(res, error.code === "PAYLOAD_TOO_LARGE" ? 413 : 400, { error: "Solicitud inválida" });
    }
    if (!isPlausibleMenuDoc(body)) {
      return sendJson(res, 422, { error: "Formato de carta inválido" });
    }

    const updatedAt = new Date().toISOString();
    const next = { ...body, updatedAt };
    try {
      await store.saveMenu(next, updatedAt);
    } catch (error) {
      return sendJson(res, 500, { error: "No se pudo guardar la carta" });
    }
    return sendJson(res, 200, { ok: true, updatedAt });
  }

  sendJson(res, 405, { error: "Método no permitido" });
};
