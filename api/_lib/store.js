"use strict";

/**
 * Storage for the menu, admin users and sessions.
 *
 * - With SUPABASE_URL and SUPABASE_SERVICE_KEY set (Vercel, or a local .env),
 *   everything lives in Supabase (see supabase-setup.sql).
 * - Without them, when running locally with `node server.js`, everything lives
 *   in a JSON file (.local-data/db.json) that is created on first use, with the
 *   menu from assets/menu-data.js and the user "aforo" / password "admin".
 *
 * On Vercel the Supabase variables are required (its filesystem is read-only).
 */

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const ROOT = path.join(__dirname, "..", "..");
const useSupabase = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY);

if (!useSupabase && process.env.VERCEL) {
  throw new Error(
    "Faltan SUPABASE_URL / SUPABASE_SERVICE_KEY. Agregalas en Vercel: Project Settings -> Environment Variables.",
  );
}

function loadDefaultMenu() {
  let raw = fs.readFileSync(path.join(ROOT, "assets", "menu-data.js"), "utf8").trim();
  raw = raw.replace(/^window\.DEFAULT_MENU_DATA\s*=\s*/, "").replace(/;\s*$/, "");
  return JSON.parse(raw);
}

// ---------------------------------------------------------------------------
// Supabase
// ---------------------------------------------------------------------------

function supabaseStore() {
  const { createClient } = require("@supabase/supabase-js");
  const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY, {
    auth: { persistSession: false },
  });

  function check(error, what) {
    if (error) throw new Error(`${what}: ${error.message}`);
  }

  return {
    kind: "supabase",
    async findUserByName(username) {
      const { data, error } = await db.from("admin_users").select("*").eq("username", username).maybeSingle();
      check(error, "No se pudo buscar el usuario");
      return data;
    },
    async findUserById(id) {
      const { data, error } = await db.from("admin_users").select("*").eq("id", id).maybeSingle();
      check(error, "No se pudo leer el usuario");
      return data;
    },
    async updateUser(id, patch) {
      const { error } = await db.from("admin_users").update(patch).eq("id", id);
      check(error, "No se pudo actualizar el usuario");
    },
    async insertSession(row) {
      const { error } = await db.from("sessions").insert(row);
      check(error, "No se pudo crear la sesión");
    },
    async findSession(token) {
      const { data, error } = await db.from("sessions").select("*").eq("token", token).maybeSingle();
      check(error, "No se pudo leer la sesión");
      return data;
    },
    async deleteSession(token) {
      await db.from("sessions").delete().eq("token", token);
    },
    async deleteOtherSessions(userId, keepToken) {
      await db.from("sessions").delete().eq("user_id", userId).neq("token", keepToken);
    },
    async getMenu() {
      const { data, error } = await db.from("menu_state").select("data").eq("id", 1).single();
      check(error, "No se pudo leer la carta");
      return data.data;
    },
    async saveMenu(doc, updatedAt) {
      const { error } = await db.from("menu_state").update({ data: doc, updated_at: updatedAt }).eq("id", 1);
      check(error, "No se pudo guardar la carta");
    },
  };
}

// ---------------------------------------------------------------------------
// Local JSON file (for `node server.js` on your own computer)
// ---------------------------------------------------------------------------

function fileStore() {
  const dir = path.join(ROOT, ".local-data");
  const file = path.join(dir, "db.json");

  function read() {
    if (!fs.existsSync(file)) {
      const salt = crypto.randomBytes(16).toString("hex");
      const hash = crypto.scryptSync("admin", salt, 64).toString("hex");
      const initial = {
        menu: { ...loadDefaultMenu(), updatedAt: new Date().toISOString() },
        users: [
          {
            id: 1,
            username: "aforo",
            password_hash: hash,
            salt,
            must_change_password: false,
            created_at: new Date().toISOString(),
          },
        ],
        sessions: [],
      };
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(file, JSON.stringify(initial, null, 2));
      return initial;
    }
    return JSON.parse(fs.readFileSync(file, "utf8"));
  }

  function write(db) {
    fs.writeFileSync(file, JSON.stringify(db, null, 2));
  }

  return {
    kind: "file",
    async findUserByName(username) {
      return read().users.find((u) => u.username === username) || null;
    },
    async findUserById(id) {
      return read().users.find((u) => u.id === id) || null;
    },
    async updateUser(id, patch) {
      const db = read();
      const user = db.users.find((u) => u.id === id);
      if (user) Object.assign(user, patch);
      write(db);
    },
    async insertSession(row) {
      const db = read();
      db.sessions.push(row);
      write(db);
    },
    async findSession(token) {
      return read().sessions.find((s) => s.token === token) || null;
    },
    async deleteSession(token) {
      const db = read();
      db.sessions = db.sessions.filter((s) => s.token !== token);
      write(db);
    },
    async deleteOtherSessions(userId, keepToken) {
      const db = read();
      db.sessions = db.sessions.filter((s) => s.user_id !== userId || s.token === keepToken);
      write(db);
    },
    async getMenu() {
      return read().menu;
    },
    async saveMenu(doc) {
      const db = read();
      db.menu = doc;
      write(db);
    },
  };
}

module.exports = { store: useSupabase ? supabaseStore() : fileStore(), loadDefaultMenu };
