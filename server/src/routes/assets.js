const express = require('express');
const { upload } = require('../middleware/upload');
const {
  uploadAsset,
  listAssets,
  getAsset,
  deleteAsset,
} = require('../controllers/assetController');

const router = express.Router();

router.post('/', upload.single('file'), uploadAsset);
router.get('/', listAssets);
router.get('/:id', getAsset);
router.delete('/:id', deleteAsset);

module.exports = router;
