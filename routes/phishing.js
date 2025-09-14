const express = require('express');
const router = express.Router();
const phishingData = require('../data/phishing.json');

router.get('/', (req, res) => {
  res.json({ domains: phishingData });
});

module.exports = router;
