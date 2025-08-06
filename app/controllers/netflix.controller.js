const db = require("../models");
const Netflix = db.netflix;
const Op = db.Sequelize.Op;

// Crear y guardar nuevo registro
exports.create = (req, res) => {
  if (!req.body.nombrePelicula) {
    res.status(400).send({
      message: "El nombre de la película no puede estar vacío!"
    });
    return;
  }

  const newNetflix = {
    nombrePelicula: req.body.nombrePelicula,
    sinopsis: req.body.sinopsis,
    actores: req.body.actores,
    duracion: req.body.duracion,
    tipo: req.body.tipo,
    categoria: req.body.categoria,
    añoEstreno: req.body.añoEstreno
  };

  Netflix.create(newNetflix)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Ocurrió un error al crear el registro."
      });
    });
};

// Buscar todos o filtrar por nombre
exports.findAll = (req, res) => {
  const nombrePelicula = req.query.nombrePelicula;
  const condition = nombrePelicula ? { nombrePelicula: { [Op.iLike]: `%${nombrePelicula}%` } } : null;

  Netflix.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error al obtener los registros."
      });
    });
};

// Buscar por ID
exports.findOne = (req, res) => {
  const id = req.params.id;

  Netflix.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `No se encontró el registro con id=${id}.` });
    })
    .catch(err => {
      res.status(500).send({
        message: "Error al buscar el registro con id=" + id
      });
    });
};

// Actualizar por ID
exports.update = (req, res) => {
  const id = req.params.id;

  Netflix.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "El registro fue actualizado correctamente." });
      } else {
        res.send({
          message: `No se pudo actualizar el registro con id=${id}. Verifica si existe o si enviaste datos.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error al actualizar el registro con id=" + id
      });
    });
};

// Eliminar por ID
exports.delete = (req, res) => {
  const id = req.params.id;

  Netflix.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "El registro fue eliminado correctamente!" });
      } else {
        res.send({
          message: `No se pudo eliminar el registro con id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "No se pudo eliminar el registro con id=" + id
      });
    });
};

// Eliminar todos
exports.deleteAll = (req, res) => {
  Netflix.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} registros fueron eliminados correctamente.` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error al eliminar todos los registros."
      });
    });
};




