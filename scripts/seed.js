"use strict";

/**
 * Initial Supabase seed.
 *
 * Run it ONCE, locally, before (or after) deploying:
 *
 *   npm run seed
 *
 * Needs a .env file in the project root with SUPABASE_URL and
 * SUPABASE_SERVICE_KEY (see .env.example). Does nothing if the menu or the
 * admin user already exist, so it is safe to run more than once.
 */

try {
  process.loadEnvFile(require("node:path").join(__dirname, "..", ".env"));
} catch (error) {
  // No local .env: assume the variables are already in the environment.
}

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { createClient } = require("@supabase/supabase-js");

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) {
  console.error("Missing SUPABASE_URL / SUPABASE_SERVICE_KEY. Create a .env file (see .env.example).");
  process.exit(1);
}

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false },
});

function hashPassword(password, saltHex) {
  const salt = saltHex || crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password.toLowerCase(), salt, 64).toString("hex");
  return { salt, hash };
}

async function main() {
  const { data: menuRow, error: menuError } = await supabase
    .from("menu_state")
    .select("id")
    .eq("id", 1)
    .maybeSingle();

  if (menuError) {
    throw new Error(
      `Could not read menu_state (did you run supabase-setup.sql in the Supabase SQL Editor?): ${menuError.message}`,
    );
  }

  if (!menuRow) {
    let raw = fs.readFileSync(path.join(__dirname, "..", "assets", "menu-data.js"), "utf8").trim();
    raw = raw.replace(/^window\.DEFAULT_MENU_DATA\s*=\s*/, "").replace(/;\s*$/, "");
    const seed = JSON.parse(raw);
    seed.updatedAt = new Date().toISOString();
    const { error } = await supabase
      .from("menu_state")
      .insert({ id: 1, data: seed, updated_at: seed.updatedAt });
    if (error) throw new Error(`Could not seed menu_state: ${error.message}`);
    console.log("[seed] menu loaded from assets/menu-data.js");
  } else {
    console.log("[seed] menu_state already had data, left as is.");
  }

  const { data: userRow, error: userError } = await supabase
    .from("admin_users")
    .select("id")
    .limit(1)
    .maybeSingle();

  if (userError) throw new Error(`Could not read admin_users: ${userError.message}`);

  if (!userRow) {
    const username = "aforo";
    const password = "admin";
    const { salt, hash } = hashPassword(password);
    const { error } = await supabase.from("admin_users").insert({
      username,
      password_hash: hash,
      salt,
      must_change_password: false,
      created_at: new Date().toISOString(),
    });
    if (error) throw new Error(`Could not create the initial admin user: ${error.message}`);

    console.log("");
    console.log("============================================================");
    console.log(" Admin user created:");
    console.log(`   username: ${username}`);
    console.log(`   password: ${password}`);
    console.log(" Change it as soon as you can in /admin.html -> Settings,");
    console.log(" especially once the site is public.");
    console.log("============================================================");
    console.log("");
  } else {
    console.log("[seed] admin_users already had a user, left as is.");
  }
}

main()
  .then(() => {
    console.log("Done.");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Seed failed:", error.message);
    process.exit(1);
  });
