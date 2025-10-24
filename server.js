const express = require("express");

const app = express();
const port = 5000;
const dir = { root: __dirname };
const file = { root: __filename };

app.get("/", (req, res) => {
  res.sendFile("/views/home.html", dir);
});

app.listen(port, () => {
  console.log(`http://localhost:${port}/`);
});
