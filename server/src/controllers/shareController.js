const { nanoid } = require('nanoid');
const { pool } = require('../config/db');
const Asset = require('../models/Asset');

async function createShareLink(req, res, next) {
  try {
    const { assetId } = req.body;
    const asset = await Asset.findById(assetId);
    if (!asset) return res.status(404).json({ error: 'Asset not found.' });

    const token = nanoid(10);
    const result = await pool.query(
      `INSERT INTO share_links (token, asset_id) VALUES ($1, $2) RETURNING *`,
      [token, assetId]
    );

    const baseUrl = process.env.SHARE_LINK_BASE_URL || 'http://localhost:3000/share';
    res.status(201).json({ ...result.rows[0], url: `${baseUrl}/${token}` });
  } catch (err) {
    next(err);
  }
}

async function resolveShareLink(req, res, next) {
  try {
    const { token } = req.params;
    const linkResult = await pool.query('SELECT * FROM share_links WHERE token = $1', [token]);
    const link = linkResult.rows[0];

    if (!link) return res.status(404).json({ error: 'This link is invalid or has expired.' });
    if (link.expires_at && new Date(link.expires_at) < new Date()) {
      return res.status(410).json({ error: 'This link has expired.' });
    }

    const asset = await Asset.findById(link.asset_id);
    res.json(asset);
  } catch (err) {
    next(err);
  }
}

module.exports = { createShareLink, resolveShareLink };
