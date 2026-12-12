const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
app.post("/calculate-bmi", (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  if (!req.body.weight || !req.body.height ||
      !Number.isFinite(weight) || !Number.isFinite(height) ||
      weight <= 0 || height <= 0) {
    return res.status(400).send(`
      <link rel="stylesheet" href="/style.css">
      <div class="card">
        <h1>Error</h1>
        <p class="result error">Weight and height must be positive numbers.</p>
        <a href="/">Back</a>
      </div>`);
  }

  const bmi = weight / (height * height);

  let category, color;
  if (bmi < 18.5)    { category = "Underweight";   color = "underweight"; }
  else if (bmi < 25) { category = "Normal weight"; color = "normal"; }
  else if (bmi < 30) { category = "Overweight";    color = "overweight"; }
  else               { category = "Obese";         color = "obese"; }

  res.send(`
    <link rel="stylesheet" href="/style.css">
    <div class="card">
      <h1>Your result</h1>
      <div class="result ${color}">
        <h2>${bmi.toFixed(1)}</h2>
        <p>${category}</p>
      </div>
      <a href="/">Calculate again</a>
    </div>`);
});
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});