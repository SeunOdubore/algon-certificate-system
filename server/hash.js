// server/hash.js
const bcrypt = require('bcrypt');
const password = 'SecureMasterPass123!'; // ← CHANGE THIS
bcrypt.hash(password, 10).then(hash => console.log(hash));