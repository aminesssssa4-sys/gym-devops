const { app } = require('./app');
const { initDb } = require('./db');
const config = require('./config');

(async () => {
  await initDb();
  app.listen(config.port, () => console.log(JSON.stringify({ msg: 'server started', port: config.port })));
})();
