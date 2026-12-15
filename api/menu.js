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
      return sendJson(res, 500, { error: "Could not read the menu" });
    }
  }

  if (req.method === "PUT") {
    const auth = await requireSession(req);
    if (!auth) return sendJson(res, 401, { error: "Not signed in" });

    let body;
    try {
      body = await readJsonBody(req);
    } catch (error) {
      return sendJson(res, error.code === "PAYLOAD_TOO_LARGE" ? 413 : 400, { error: "Invalid request" });
    }
    if (!isPlausibleMenuDoc(body)) {
      return sendJson(res, 422, { error: "Invalid menu format" });
    }

    const updatedAt = new Date().toISOString();
    const next = { ...body, updatedAt };
    try {
      await store.saveMenu(next, updatedAt);
    } catch (error) {
      return sendJson(res, 500, { error: "Could not save the menu" });
    }
    return sendJson(res, 200, { ok: true, updatedAt });
  }

  sendJson(res, 405, { error: "Method not allowed" });
};
