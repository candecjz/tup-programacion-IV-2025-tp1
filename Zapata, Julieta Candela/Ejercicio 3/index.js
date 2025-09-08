import express from "express";
const app = express();
const port = 3000;

app.use(express.json());

let tareas = [];

// Agregar una tarea 
app.post("/tareas", (req, res) => {
  let nombre = req.body.nombre;
  let completada = req.body.completada;

  // Verificar que no exista la misma tarea
  let existe = tareas.find(t => t.nombre === nombre);
  if (existe) {
    return res.status(400).send("La tarea ya existe");
  }

  tareas.push({
    nombre: nombre,
    completada: completada
  });

  res.send("Tarea agregada");
});

// Lista de todas las tareas 
app.get("/tareas", (req, res) => {
  res.json(tareas);
});

// Filtrar las tareas completadas o no completadas 
app.get("/tareas/filtrar", (req, res) => {
  let estado = req.query.completada; 

  if (estado === "true") {
    let completadas = tareas.filter(t => t.completada === true);
    return res.json(completadas);
  } else if (estado === "false") {
    let incompletas = tareas.filter(t => t.completada === false);
    return res.json(incompletas);
  } else {
    return res.status(400).send("Usa ?completada=true o ?completada=false");
  }
});

app.listen(port, () => {
  console.log("Servidor corriendo en http://localhost:" + port);
});
