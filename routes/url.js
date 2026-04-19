const express = require('express');
const {createUrl}= require('../controllers/url');
const router = express.Router();
router.post('/', createUrl);
module.exports = router;