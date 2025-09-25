// Configuración de la base de datos           
const Sequelize = require('sequelize');

// Reemplaza con tus datos de conexión a MySQL
const sequelize = new Sequelize('inventario_db', 'root', '54321', {
  host: 'localhost',      // Usualmente localhost
  dialect: 'mysql',       // El dialecto de la base de datos (en este caso MySQL)    
  logging: false,         // Opcional: para deshabilitar los logs de las consultas SQL
});

sequelize.authenticate()
  .then(() => {
    console.log('Conexión con la base de datos establecida correctamente');
  })
  .catch((err) => {
    console.error('No se pudo conectar a la base de datos:', err);
  });

module.exports = sequelize;
