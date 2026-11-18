var Item = require('../models/item').Item;

module.exports = async function(req, res, next) {
  res.locals.nav = [];
  try {
    var menu = await Item.find(null, { _id: 0, title: 1, nick: 1 });
    if (menu && menu.length !== 0) {
      res.locals.nav = menu;
    }
    next();
  } catch (err) {
    next(err);
  }
};
