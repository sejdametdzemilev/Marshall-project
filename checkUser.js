var mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/marshall2024');
var User = require('./models/user.js').User;

var firstUser = new User({
  username: 'marshall_fan',
  password: 'qwerty'
});

firstUser
  .save()
  .then(() => {
    console.log('Тестовый пользователь сохранен');
    return mongoose.disconnect();
  })
  .catch((err) => {
    console.error(err);
    return mongoose.disconnect();
  });
