var express = require('express');
var router = express.Router();
var PRODUCTS = require('../mockData')

/* GET home page. */
router.get('/', function (req, res, next) {
  console.log("hit")
  res.status(200).send({ error: false, data: PRODUCTS })
});

router.post('/:id/reviews', function (req, res, next) {
  res.status(200).send({ error: false, data: PRODUCTS })
});

module.exports = router;
