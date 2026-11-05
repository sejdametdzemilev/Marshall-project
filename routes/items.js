var express = require('express');
var router = express.Router();
var Item = require('../models/item').Item;

/* GET items listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор для адресов, начинающихся с /items');
});

/* Страница модели Marshall из базы данных */
router.get('/:nick', async function(req, res, next) {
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
