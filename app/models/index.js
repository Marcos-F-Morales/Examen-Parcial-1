// usamos la función require para cargar el módulo db.config.js para traer los parámetros preconfigurados de la BD
const dbConfig = require("../config/db.config.js");

// cargamos el módulo sequelize "ORM" para el manejo de las entidades como objetos
const Sequelize = require("sequelize");

// creamos una variable sequelize y la inicializamos como un Objeto Sequelize con la información de la BD
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false // necesario para conexiones externas como Neon
    }
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

// creamos un objeto db
const db = {};

// la variable db.Sequelize = módulo importado Sequelize que está declarado previamente
db.Sequelize = Sequelize;

// se define una variable con la configuración de sequelize
db.sequelize = sequelize;

// se crea una variable netflix que importa el modelo que está dentro de la carpeta models/netflix.model.js
db.netflix = require("./netflix.model.js")(sequelize, Sequelize);



// puedes seguir agregando más modelos e importarlos de la siguiente manera
// db.tutorials = require("./tutorial.model.js")(sequelize, Sequelize);

// se utiliza el export para que el objeto db pueda ser accedido a través de otras clases
module.exports = db;
