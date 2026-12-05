const app = require('./app');
const pool = require('./db');
const fs = require('fs');
const path = require('path');
pool.query(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'))
  .then(() => app.listen(3000, () => console.log('Server running on port 3000')))
  .catch(error => { console.error(error); pool.end(); process.exitCode = 1; });
