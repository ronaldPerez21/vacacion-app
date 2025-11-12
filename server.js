const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  }
);

app.get("/", (req, res) => {
  res.json({ message: "Hola." });
});

require("./app/routes/administrador.routes")(app);
require("./app/routes/politica-vacacion.routes")(app);
require("./app/routes/trabajador.routes")(app);
require("./app/routes/vacacion.routes")(app);

// set port, listen for requests
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
