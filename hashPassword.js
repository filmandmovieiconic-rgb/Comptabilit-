const bcrypt = require('bcryptjs');

const password = 'president123';
const saltRounds = 10;

const hash = bcrypt.hashSync(password, saltRounds);
console.log('Hash généré :', hash);