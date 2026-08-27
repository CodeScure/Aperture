const Asset = require('../models/Asset');
const Tag = require('../models/Tag');
const { deriveTags } = require('../utils/smartTag');

async function uploadAsset(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file was uploaded.' });
    }

    const { tags: autoTags, width, height } = await deriveTags(req.file.path, req.file.mimetype);

    const asset = await Asset.create({
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      sizeBytes: req.file.size,
      width,
      height,
      storagePath: req.file.path,
      uploadedBy: req.body.uploadedBy || null,
    });

    for (const tagName of autoTags) {
      const tag = await Tag.findOrCreate(tagName, true);
      await Tag.attachToAsset(asset.id, tag.id);
    }

    if (req.body.tags) {
      const manualTags = req.body.tags.split(',').map((t) => t.trim()).filter(Boolean);
      for (const tagName of manualTags) {
        const tag = await Tag.findOrCreate(tagName, false);
        await Tag.attachToAsset(asset.id, tag.id);
      }
    }

    const allTags = await Tag.findByAsset(asset.id);
    res.status(201).json({ ...asset, tags: allTags });
  } catch (err) {
    next(err);
  }
}

async function listAssets(req, res, next) {
  try {
    const limit = Number(req.query.limit) || 50;
    const offset = Number(req.query.offset) || 0;
    const assets = await Asset.findAll({ limit, offset });
    res.json(assets);
  } catch (err) {
    next(err);
  }
}

async function getAsset(req, res, next) {
  try {
    const asset = await Asset.findById(req.params.id);
    if (!asset) return res.status(404).json({ error: 'Asset not found.' });

    const tags = await Tag.findByAsset(asset.id);
    res.json({ ...asset, tags });
  } catch (err) {
    next(err);
  }
}

async function deleteAsset(req, res, next) {
  try {
    const asset = await Asset.findById(req.params.id);
    if (!asset) return res.status(404).json({ error: 'Asset not found.' });

    await Asset.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { uploadAsset, listAssets, getAsset, deleteAsset };
