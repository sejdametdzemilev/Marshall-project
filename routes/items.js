var express = require('express');
var router = express.Router();

/* GET items listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор для адресов, начинающихся с /items');
});

/* Параметр nick */
router.get('/:nick', function(req, res, next) {
  res.send(req.params.nick);
});

module.exports = router;
