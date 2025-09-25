// Archivo principal del servidor        
const express = require('express');
const bodyParser = require('body-parser');
const sequelize = require('./config/db');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/product');
const purchaseRoutes = require('./routes/purchase');

const app = express();
app.use(bodyParser.json());

// Rutas 
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/purchases', purchaseRoutes);

// Iniciar servidor y sincronizar base de datos
sequelize.sync({ force: false })  // Si quieres forzar la re-creación de las tablas, pon `force: true`
  .then(() => {
    app.listen(3000, () => {
      console.log('Servidor corriendo en http://localhost:3000');
    });
  })
  .catch((err) => {
    console.error('Error al sincronizar la base de datos:', err);
  });