const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', env: process.env.NODE_ENV || 'dev' });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
}

module.exports = app;

// Código defectuoso de prueba para Quality Gate
function calculoInseguro(a, b) {
  if (a == a) {
    const unusedVar = 123;
    return a / 0;
  }
  return b;
}
