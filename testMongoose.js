const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

var schema = mongoose.Schema({ name: String });

schema.methods.sound = function() {
  console.log(this.name + ' звучит мощно!');
};

const Item = mongoose.model('Item', schema);

const amp = new Item({ name: 'Marshall JCM800' });
amp
  .save()
  .then(() => {
    amp.sound();
    return mongoose.disconnect();
  })
  .catch((err) => {
    console.error(err);
    return mongoose.disconnect();
  });
