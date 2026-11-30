var express = require('express');
var router = express.Router();
var Item = require('../models/item').Item;
var checkAuth = require('../middlewares/checkAuth.js');

/* Страница модели Marshall (только для авторизованных пользователей) */
router.get('/:nick', checkAuth, async function(req, res, next) {
  try {
    var items = await Item.find({ nick: req.params.nick });
    if (!items.length) {
      return next(new Error('Раздел "' + req.params.nick + '" не найден в каталоге Marshall'));
    }
    var item = items[0];
    res.render('item', {
      title: item.title,
      picture: item.avatar,
      desc: item.desc
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
