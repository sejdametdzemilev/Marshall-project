const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

const Item = mongoose.model('Item', { name: String });

const amp = new Item({ name: 'Marshall JCM800' });
amp
  .save()
  .then(() => {
    console.log('Сохранено');
    return mongoose.disconnect();
  })
  .catch((err) => {
    console.error(err);
    return mongoose.disconnect();
  });
