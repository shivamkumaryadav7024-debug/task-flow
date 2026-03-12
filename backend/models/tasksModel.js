import pool from "../db.js";

export async function getTasks({ userId, status, q, limit, offset }) {
  const params = [userId];
  let where = "WHERE user_id = $1";

  if (status) {
    params.push(status);
    where += ` AND status = $${params.length}`;
  }
  if (q) {
    params.push(`%${q}%`);
    where += ` AND title ILIKE $${params.length}`;
  }

  const countResult = await pool.query(
    `SELECT COUNT(*) FROM "Tasks" ${where}`,
    params,
  );
  const total = parseInt(countResult.rows[0].count, 10);

  params.push(limit);
  params.push(offset);
  const dataResult = await pool.query(
    `SELECT * FROM "Tasks" ${where} ORDER BY created_at DESC LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  );

  return { rows: dataResult.rows, total };
}

export async function createTask(userId, title, description) {
  const { rows } = await pool.query(
    `INSERT INTO "Tasks" (user_id, title, description, status, created_at)
     VALUES ($1, $2, $3, 'OPEN', NOW()) RETURNING *`,
    [userId, title, description ?? null],
  );
  return rows[0];
}

export async function getTaskById(id, userId) {
  const { rows } = await pool.query(
    `SELECT * FROM "Tasks" WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );
  return rows[0] ?? null;
}

export async function updateTaskStatus(id, userId, status) {
  const { rows } = await pool.query(
    `UPDATE "Tasks" SET status = $1 WHERE id = $2 AND user_id = $3 RETURNING *`,
    [status, id, userId],
  );
  return rows[0] ?? null;
}
