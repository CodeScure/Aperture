const express = require('express');
const { createShareLink, resolveShareLink } = require('../controllers/shareController');

const router = express.Router();

router.post('/', createShareLink);
router.get('/:token', resolveShareLink);

module.exports = router;
