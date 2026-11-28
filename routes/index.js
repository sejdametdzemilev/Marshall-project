var express = require('express');
var router = express.Router();
var User = require('../models/user').User;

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
router.post('/logreg', async function(req, res, next) {
  var username = (req.body.username || '').trim();
  var password = req.body.password || '';

  if (!username || !password) {
    return res.render('logreg', {
      title: 'Вход',
      error: 'Введите имя пользователя и пароль'
    });
  }

  try {
    var users = await User.find({ username: username });
    if (!users.length) {
      var user = new User({ username: username, password: password });
      await user.save();
      req.session.user_id = user._id;
      return res.redirect('/');
    } else {
      var foundUser = users[0];
      if (foundUser.checkPassword(password)) {
        req.session.user_id = foundUser._id;
        return res.redirect('/');
      } else {
        return res.render('logreg', {
          title: 'Вход',
          error: 'Пароль не верный'
        });
      }
    }
  } catch (err) {
    next(err);
  }
});

/* POST logout. */
router.post('/logout', function(req, res, next) {
  req.session.destroy(function(err) {
    if (err) {
      return next(err);
    }
    res.locals.user = null;
    res.redirect('/');
  });
});

module.exports = router;
