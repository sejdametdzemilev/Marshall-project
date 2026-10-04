var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Marshall Amplification' });
});

/* Страница усилителя JCM800 */
router.get('/jcm800', function(req, res, next) {
  res.send('<h1>Страница усилителя Marshall JCM800</h1>');
});

/* Страница акустики Stanmore III */
router.get('/stanmore', function(req, res, next) {
  res.send('<h1>Страница акустики Marshall Stanmore III</h1>');
});

/* Страница наушников Major IV */
router.get('/major', function(req, res, next) {
  res.send('<h1>Страница наушников Marshall Major IV</h1>');
});

/* Страница истории Джима Маршалла */
router.get('/history', function(req, res, next) {
  res.send('<h1>Страница истории бренда Marshall</h1>');
});

module.exports = router;
