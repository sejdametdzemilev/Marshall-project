const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

var Item = require('./models/item.js').Item;

var item = new Item({
  title: 'Усилитель JCM800',
  nick: 'jcm800',
  avatar: '/images/jcm800.jpg',
  desc: 'Тестовая модель Marshall JCM800'
});

item
  .save()
  .then(() => {
    console.log('Модель Item успешно сохранена');
    return mongoose.disconnect();
  })
  .catch((err) => {
    console.error(err);
    return mongoose.disconnect();
  });
