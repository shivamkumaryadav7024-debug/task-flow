import pool from "../db.js";

export async function createUser(email, full_name, hashedPassword) {
  const { rows } = await pool.query(
    'INSERT INTO "Users" (email, full_name, password) VALUES ($1, $2, $3) RETURNING *',
    [email, full_name, hashedPassword],
  );
  return rows[0];
}

export async function findByEmail(email) {
  const { rows } = await pool.query('SELECT * FROM "Users" WHERE email = $1', [
    email,
  ]);
  return rows[0] ?? null;
}

export async function findById(id) {
  const { rows } = await pool.query(
    'SELECT "ID", email, full_name FROM "Users" WHERE "ID" = $1',
    [id],
  );
  return rows[0] ?? null;
}
