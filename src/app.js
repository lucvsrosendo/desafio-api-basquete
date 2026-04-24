const express = require("express");
const basketballRoutes = require("./routes/basketballRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api", basketballRoutes);

app.get("/", (req, res) => {
  res.json({
    name: "Basketball Management API",
    version: "1.0.0",
    docs: "See README.md for available endpoints.",
  });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not Found", message: `No route for ${req.method} ${req.path}` });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

module.exports = app;
