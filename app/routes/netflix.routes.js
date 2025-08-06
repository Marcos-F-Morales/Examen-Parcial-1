module.exports = app => {
  const netflix = require("../controllers/netflix.controller.js");
  const router = require("express").Router();

  // Crear un nuevo registro
  router.post("/", netflix.create); // POST /api/netflix

  // Obtener todos o por nombre
  router.get("/", netflix.findAll); // GET /api/netflix?nombrePelicula=...


  // Obtener un solo registro por ID
  router.get("/:id", netflix.findOne); // GET /api/netflix/5

  // Actualizar por ID
  router.put("/:id", netflix.update); // PUT /api/netflix/5

  // Eliminar por ID
  router.delete("/:id", netflix.delete); // DELETE /api/netflix/5

  // Eliminar todos
  router.delete("/", netflix.deleteAll); // DELETE /api/netflix

  // Usamos /api/netflix como endpoint raíz
  app.use("/api/netflix", router);
};
