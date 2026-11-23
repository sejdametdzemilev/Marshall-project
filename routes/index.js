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

/* GET login/registration page. */
router.get('/logreg', function(req, res, next) {
  res.render('logreg', { title: 'Вход', error: null });
});

/* POST login/registration page. */
router.post('/logreg', function(req, res, next) {
  var username = req.body.username;
  var password = req.body.password;
  console.log(username);
  console.log(password);
  res.redirect('/logreg');
});

module.exports = router;
