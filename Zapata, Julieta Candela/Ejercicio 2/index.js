import express from "express";
const app = express();
const port = 3000;

app.use(express.json());

let alumnos = [];

// Agregar un alumno 
app.post("/alumnos", (req, res) => {
  let nombre = req.body.nombre;
  let notas = req.body.notas; 

  // Verificar que no exista el mismo nombre
  let existe = alumnos.find(a => a.nombre === nombre);
  if (existe) {
    return res.status(400).send("El alumno ya existe");
  }

  // Guardar alumno
  alumnos.push({
    nombre: nombre,
    notas: notas
  });

  res.send("Alumno agregado");
});

// Modificar alumno 
app.put("/alumnos/:nombre", (req, res) => {
  let nombre = req.params.nombre;
  let notas = req.body.notas;

  let alumno = alumnos.find(a => a.nombre === nombre);
  if (!alumno) {
    return res.status(404).send("Alumno no encontrado");
  }

  alumno.notas = notas;
  res.send("Alumno modificado");
});

// Lista de todos los alumnos 
app.get("/alumnos", (req, res) => {
  res.json(alumnos);
});

// Consultar un alumno 
app.get("/alumnos/:nombre", (req, res) => {
  let nombre = req.params.nombre;
  let alumno = alumnos.find(a => a.nombre === nombre);

  if (!alumno) {
    return res.status(404).send("Alumno no encontrado");
  }

  let promedio =
    (alumno.notas[0] + alumno.notas[1] + alumno.notas[2]) / 3;

  let estado = "";
  if (promedio < 6) {
    estado = "Reprobado";
  } else if (promedio === 6 || promedio === 7) {
    estado = "Aprobado";
  } else {
    estado = "Promocionado";
  }

  res.json({
    nombre: alumno.nombre,
    notas: alumno.notas,
    promedio: promedio,
    estado: estado
  });
});

app.listen(port, () => {
  console.log("Servidor corriendo en http://localhost:" + port);
});
