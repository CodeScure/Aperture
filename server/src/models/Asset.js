const { pool } = require('../config/db');

async function create({ filename, originalName, mimeType, sizeBytes, width, height, storagePath, uploadedBy }) {
  const result = await pool.query(
    `INSERT INTO assets (filename, original_name, mime_type, size_bytes, width, height, storage_path, uploaded_by)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [filename, originalName, mimeType, sizeBytes, width, height, storagePath, uploadedBy]
  );
  return result.rows[0];
}

async function findById(id) {
  const result = await pool.query('SELECT * FROM assets WHERE id = $1', [id]);
  return result.rows[0] || null;
}

async function findAll({ limit = 50, offset = 0 } = {}) {
  const result = await pool.query(
    'SELECT * FROM assets ORDER BY created_at DESC LIMIT $1 OFFSET $2',
    [limit, offset]
  );
  return result.rows;
}

async function remove(id) {
  await pool.query('DELETE FROM assets WHERE id = $1', [id]);
}

module.exports = { create, findById, findAll, remove };
