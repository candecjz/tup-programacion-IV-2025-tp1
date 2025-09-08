import express from "express";
const app = express();
const port = 3000;

app.use(express.json());

const calculos = [];

// Calcular perímetro y superficie
app.post("/calcular", (req, res) => {
  const base = req.body.base;
  const altura = req.body.altura;

  // Calculos
  const perimetro = 2 * (base + altura);
  const superficie = base * altura;

  calculos.push({
    base: base,
    altura: altura,
    perimetro: perimetro,
    superficie: superficie
  });

  res.send("Cálculo guardado!");
});

app.get("/calculos", (req, res) => {
  const resultado = calculos.map(c => {
    const tipo = c.base === c.altura ? "Cuadrado" : "Rectángulo";
    return {
      base: c.base,
      altura: c.altura,
      perimetro: c.perimetro,
      superficie: c.superficie,
      tipo: tipo
    };
  });

  res.json(resultado);
});

app.listen(port, () => {
  console.log("Servidor corriendo en http://localhost:" + port);
});
