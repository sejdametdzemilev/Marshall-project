var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  req.session.greeting = 'Добро пожаловать в Marshall!';
  res.cookie('greeting', 'Marshall1962');
  res.render('index', {
    title: 'Marshall Amplification',
    counter: req.session.counter
  });
});

module.exports = router;
