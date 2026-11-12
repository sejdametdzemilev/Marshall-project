var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.cookie('greeting', 'Marshall1962').render('index', {
    title: 'Marshall Amplification'
  });
});

module.exports = router;
