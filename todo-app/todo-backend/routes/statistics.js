const redis = require('../redis')
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  const addKey = redis.keys.addKey
  const addKeyValue = +((await redis.get(addKey)) || 0)
  

  res.send({
    [addKey]: addKeyValue
  });
});

module.exports = router;
