var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Marshall Amplification' });
});

/* Страница усилителя JCM800 */
router.get('/jcm800', function(req, res, next) {
  res.render('item', {
    title: 'Усилитель JCM800',
    picture: '/images/jcm800.jpg',
    desc: 'Легендарный 100-ваттный ламповый гитарный усилитель Marshall JCM800 2203, выпущенный в 1981 году и ставший эталоном звучания хард-рока и хеви-метала.'
  });
});

/* Страница акустики Stanmore III */
router.get('/stanmore', function(req, res, next) {
  res.render('item', {
    title: 'Акустика Stanmore III',
    picture: '/images/stanmore.jpg',
    desc: 'Флагманская домашняя беспроводная акустическая система Marshall с культовым винтажным корпусом, латунными регуляторами тембра и широкой звуковой сценой.'
  });
});

/* Страница наушников Major IV */
router.get('/major', function(req, res, next) {
  res.render('item', {
    title: 'Наушники Major IV',
    picture: '/images/major.jpg',
    desc: 'Знаковые беспроводные накладные наушники Marshall с фирменным динамичным звуком, складной конструкцией, беспроводной зарядкой и автономностью более 80 часов.'
  });
});

/* Страница истории Джима Маршалла */
router.get('/history', function(req, res, next) {
  res.render('item', {
    title: 'Джим Маршалл и история бренда',
    picture: '/images/history.jpg',
    desc: 'В 1962 году барабанщик и преподаватель Джим Маршалл открыл небольшой музыкальный магазин в Лондоне и создал первые усилители, подарившие рок-музыке её фирменный перегруженный звук.'
  });
});

module.exports = router;
