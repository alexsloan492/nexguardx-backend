const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const log = req.body;
  console.log('Log received:', log);
  res.status(200).send({ status: 'ok' });
});

module.exports = router;