//Utilizamos module.export para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
// usamos el sequelize.defina para "definir" el nombre de la entity en la BD, en este caso "cliente"
// Usamos type.Sequelize para definir el tipo de datos de cada atributo de la entidad 
    const Netflix = sequelize.define("netflix", {
        nombrePelicula: {
            type: Sequelize.STRING
        },
        sinopsis: {
            type: Sequelize.STRING
        },
        actores: {
            type: Sequelize.STRING
        },
        duracion: {
            type: Sequelize.INTEGER,
            comment: "Duración en minutos"
        },
       tipo: {
            type: Sequelize.STRING,
       },
        categoria: {
            type: Sequelize.STRING
        },
        anioEstreno:{
            type: Sequelize.INTEGER, 
            validate: {
                min: 1900,
                max: new Date().getFullYear()
            }
        }
        });
    return Netflix;
};