const bcrypt = require('bcrypt');

async function generateHash() {
  const password = 'Thd0550!';
  const hash = await bcrypt.hash(password, 12);
  console.log('Password:', password);
  console.log('Hash:', hash);
}

generateHash();
